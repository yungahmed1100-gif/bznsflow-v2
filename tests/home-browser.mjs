// Browser checks for the public home page: the Block Valley hero, the day/night theme
// for the whole page, colour meanings, accessibility and overflow, in English and Arabic.
// Usage: node tests/home-browser.mjs http://127.0.0.1:5199
// All non-local requests are aborted; the API is never called.
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';

const base = process.argv[2] || 'http://127.0.0.1:5199';
const browser = await chromium.launch();
let count = 0;

async function open(path, width, reducedMotion = 'no-preference') {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', route =>
    new URL(route.request().url()).origin === new URL(base).origin ? route.continue() : route.abort(),
  );
  await page.goto(base + path);
  await page.locator('.lp-hero-title').waitFor();
  return { page, context, errors };
}
const PAGE_GROUND = { dark: 'rgb(23, 22, 20)', light: 'rgb(246, 239, 223)' };
// Reads after the next frames: the site's reduced-motion rule gives every element a 0.01ms
// transition, so a read in the same frame as the change still sees the old colour.
const pageGround = page =>
  page.evaluate(
    () =>
      new Promise(done =>
        requestAnimationFrame(() => requestAnimationFrame(() => done(getComputedStyle(document.body).backgroundColor))),
      ),
  );
const themeSwitch = page => page.getByRole('switch');
const serious = async page =>
  (await new AxeBuilder({ page }).analyze()).violations
    .filter(v => ['serious', 'critical'].includes(v.impact))
    .map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(', ')}`);

async function checkApexDisclosure(page, lang, width) {
  const apex = page.locator('[data-tier="apex"]');
  const toggle = apex.getByRole('button', {
    name: lang === 'ar' ? 'عرض الأمثلة والعائد' : 'Show examples and ROI',
    exact: true,
  });
  const details = apex.locator('.tier-capability-details, .tier-return');
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
  count++;
  assert.equal(await details.count(), 5);
  count++;
  assert.equal(
    await details.evaluateAll(nodes => nodes.every(n => n.hidden && getComputedStyle(n).display === 'none')),
    true,
  );
  count++;
  assert.equal(
    await toggle.evaluate(button =>
      button
        .getAttribute('aria-controls')
        .split(' ')
        .every(id => document.getElementById(id)?.hidden),
    ),
    true,
  );
  count++;
  await apex.scrollIntoViewIfNeeded();
  const portraits = apex.locator('.tier-capability-portrait');
  for (const portrait of await portraits.all()) {
    await portrait.scrollIntoViewIfNeeded();
    await page.waitForFunction(image => image.complete && image.naturalWidth > 0, await portrait.elementHandle());
  }
  const sources = await portraits.evaluateAll(images => images.map(image => image.currentSrc));
  const otherSources = await page.locator('.tier-agent-portrait').evaluateAll(images => images.map(image => image.src));
  assert.equal(new Set(sources).size, 4);
  count++;
  assert.ok(sources.every(src => !otherSources.includes(src)));
  count++;
  assert.equal(
    await page
      .locator('.tier-agent-portrait, .tier-capability-portrait')
      .evaluateAll(images => new Set(images.map(i => i.getBoundingClientRect().width)).size),
    1,
  );
  count++;
  for (const [action, expected] of [
    ['click', true],
    ['Enter', false],
    ['Space', true],
    ['click', false],
  ]) {
    if (action === 'click') await apex.locator('.tier-details-toggle').click();
    else await apex.locator('.tier-details-toggle').press(action);
    const expanded = (await apex.locator('.tier-details-toggle').getAttribute('aria-expanded')) === 'true';
    assert.equal(expanded, expected);
    count++;
    assert.equal(await details.evaluateAll((nodes, open) => nodes.every(n => n.hidden === !open), expanded), true);
    count++;
    assert.equal(await apex.locator('.tier-capability-outcome:visible').count(), 4);
    count++;
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true,
      `${lang} ${width}: disclosure does not overflow`,
    );
    count++;
    if (width > 1024) {
      const heights = await page
        .locator('.pricing-card')
        .evaluateAll(cards => cards.map(c => c.getBoundingClientRect().height));
      assert.ok(Math.max(...heights) - Math.min(...heights) < 1, `${lang}: equal card heights`);
      count++;
    }
  }
  assert.equal(await apex.locator('.tier-details-toggle').getAttribute('aria-expanded'), 'false');
  count++;
  if (width === 375 || width === 1280) await apex.screenshot({ path: `work/home-browser/apex-${lang}-${width}.png` });
}

try {
  for (const [lang, path, headline, switchName] of [
    ['en', '/en', 'Qualified inquiries.', 'Dark theme'],
    ['ar', '/', 'استفسارات مؤهلة', 'الوضع الداكن'],
  ]) {
    const { page, context, errors } = await open(path, 1440);
    assert.match(await page.locator('h1.lp-hero-title').textContent(), new RegExp(headline));
    count++;
    // Every "book the audit" link opens our own booking page, in the same tab (2026-10-24).
    const audit = lang === 'en' ? '/en/audit' : '/audit';
    const booking = await page
      .locator('a[href$="/audit"], a[href*="calendar.app.google"]')
      .evaluateAll(links => links.map(a => [a.getAttribute('href'), a.getAttribute('target')]));
    assert.ok(booking.length >= 3, `${lang}: hero, about and footer offer the audit`);
    count++;
    assert.deepEqual([...new Set(booking.map(([href, target]) => `${href}|${target}`))], [`${audit}|null`]);
    count++;
    // Dark is the default and covers the whole page; the switch turns all of it to paper,
    // and the choice survives a reload (2026-12-04).
    const toggle = themeSwitch(page);
    assert.equal(await toggle.getAttribute('aria-label'), switchName);
    count++;
    assert.equal(await toggle.getAttribute('aria-checked'), 'true', `${lang}: dark by default`);
    count++;
    assert.equal(await pageGround(page), PAGE_GROUND.dark, `${lang}: the whole page is dark`);
    count++;
    assert.deepEqual(await serious(page), [], `${lang} 1440 accessibility, dark`);
    count++;
    await toggle.click();
    await page.waitForFunction(() => !document.documentElement.classList.contains('is-theme-revealing'));
    assert.equal(await toggle.getAttribute('aria-checked'), 'false');
    count++;
    assert.equal(await pageGround(page), PAGE_GROUND.light, `${lang}: the whole page turns light`);
    count++;
    await page.reload();
    await page.locator('.lp-hero-title').waitFor();
    assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'light', `${lang}: choice kept`);
    count++;
    assert.equal(await themeSwitch(page).getAttribute('aria-checked'), 'false');
    count++;
    // Each section underlines in its own colour, and plans show their status in colour.
    const markColour = id =>
      page
        .locator(`#${id} .mark`)
        .first()
        .evaluate(el => getComputedStyle(el).textDecorationColor);
    assert.equal(await markColour('tiers'), 'rgb(81, 164, 123)');
    count++;
    assert.equal(await markColour('about'), 'rgb(92, 149, 198)');
    count++;
    assert.equal(await page.locator('.tier-status.is-available').count(), 2, 'Catalyst and Ascend are available');
    count++;
    // Meta, not BznsFlow, bills WhatsApp broadcast messages: said on each available plan.
    for (const tier of ['catalyst', 'ascend'])
      assert.match(
        await page.locator(`[data-tier="${tier}"] .tier-meta-fees`).textContent(),
        lang === 'ar' ? /BznsFlow لا تتقاضى أي رسوم على الرسائل/ : /BznsFlow doesn't charge for messages/,
      );
    count++;
    assert.equal(await page.locator('[data-tier="apex"] .tier-meta-fees').count(), 0);
    count++;
    assert.notEqual(
      await page.locator('[data-tier="catalyst"] .tier-status').evaluate(el => getComputedStyle(el).backgroundColor),
      await page.locator('[data-tier="apex"] .tier-status').evaluate(el => getComputedStyle(el).backgroundColor),
    );
    count++;
    // Apex (2026-10-27): custom enterprise by request — a blue status, the four agent functions, Request Apex, then WhatsApp.
    const apex = page.locator('[data-tier="apex"]');
    assert.equal(
      await apex.locator('.tier-status.is-request').textContent(),
      lang === 'ar' ? 'حسب الطلب' : 'By request',
    );
    count++;
    assert.equal(await apex.locator('.tier-capability').count(), 4, `${lang}: four agent functions`);
    count++;
    assert.equal(await apex.locator('.pricing-btn').first().getAttribute('href'), lang === 'ar' ? '/apex' : '/en/apex');
    count++;
    assert.match(
      await apex.locator('.tier-whatsapp').getAttribute('href'),
      /^https:\/\/wa\.me\//,
      `${lang}: the WhatsApp button stays under Request Apex`,
    );
    count++;
    assert.equal(
      await apex.locator('.tier-whatsapp').evaluate(el => el.previousElementSibling?.classList.contains('pricing-btn')),
      true,
    );
    count++;
    await checkApexDisclosure(page, lang, 1440);
    const teamImage = page.locator('.about-art img');
    await teamImage.scrollIntoViewIfNeeded();
    await teamImage.waitFor({ state: 'visible' });
    assert.equal(
      await teamImage.evaluate(
        img => img.complete && img.naturalWidth > 0 && new URL(img.currentSrc).origin === location.origin,
      ),
      true,
      `${lang}: responsive team image loads locally`,
    );
    count++;
    // The served format (AVIF first) must keep its transparency: a lost alpha
    // channel renders the background black with colour noise.
    assert.equal(
      await teamImage.evaluate(img => {
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const x = c.getContext('2d');
        x.drawImage(img, 0, 0);
        return x.getImageData(2, 2, 1, 1).data[3];
      }),
      0,
      `${lang}: team image background is transparent`,
    );
    count++;
    const expectedFont = lang === 'ar' ? 'IBM Plex Sans Arabic' : 'Poppins';
    assert.equal(
      await page.evaluate(font => document.fonts.check(`16px "${font}"`), expectedFont),
      true,
      `${lang}: local font is available`,
    );
    count++;
    assert.deepEqual(await serious(page), [], `${lang} 1440 accessibility, light`);
    count++;
    assert.deepEqual(errors, []);
    count++;
    await context.close();

    // Reduced motion: no WebGL valley, no entrance animation, and the theme changes at once.
    const still = await open(path, 375, 'reduce');
    await still.page.waitForTimeout(2500);
    assert.equal(await still.page.locator('.lp-valley.is-ready').count(), 0, `${lang}: no valley under reduced motion`);
    count++;
    assert.equal(await still.page.locator('.lp-hero-title').evaluate(el => el.getAnimations().length), 0);
    count++;
    await themeSwitch(still.page).click();
    assert.equal(await pageGround(still.page), PAGE_GROUND.light, `${lang}: the theme changes at once`);
    count++;
    await themeSwitch(still.page).click();
    for (const width of [320, 375, 768, 1024, 1280]) {
      await still.page.setViewportSize({ width, height: 900 });
      assert.equal(
        await still.page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        true,
        `${lang} ${width}: no horizontal overflow`,
      );
      count++;
      if ([375, 768, 1280].includes(width)) await checkApexDisclosure(still.page, lang, width);
    }
    await still.page.setViewportSize({ width: 375, height: 900 });
    assert.deepEqual(await serious(still.page), [], `${lang} 375 accessibility`);
    count++;
    await still.context.close();
  }
  // Signed in, the name opens a menu: who is signed in, Settings, and Sign out, which clears
  // the session with the CSRF token and comes back signed out. Desktop dropdown, mobile panel.
  for (const [lang, path] of [
    ['en', '/en'],
    ['ar', '/'],
  ]) {
    for (const width of [1440, 375]) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await context.newPage();
      let signedIn = true;
      const deletes = [];
      await page.route('**/*', route => {
        const url = new URL(route.request().url());
        if (url.origin !== new URL(base).origin) return route.abort();
        if (url.pathname !== '/api/auth-session') return route.continue();
        if (route.request().method() === 'DELETE') {
          deletes.push(route.request().headers()['x-csrf-token']);
          signedIn = false;
          return route.fulfill({ json: { ok: true } });
        }
        return route.fulfill({
          json: {
            ok: true,
            csrfToken: 'c'.repeat(64),
            account: signedIn
              ? { id: 'a1', email: 'sara@example.com', name: 'Sara Al Balushi', profileComplete: true }
              : null,
          },
        });
      });
      await page.goto(base + path);
      const ar = lang === 'ar',
        t = (en, arabic) => (ar ? arabic : en);
      if (width < 769) await page.locator('.hamburger').click();
      const toggle = page.getByRole('button', { name: t('Your account: Sara', 'حسابك: Sara') });
      await toggle.waitFor();
      await toggle.click();
      assert.equal(await toggle.getAttribute('aria-expanded'), 'true', `${lang} ${width}: the name opens the menu`);
      count++;
      const settings = page.getByRole('menuitem', { name: t('Settings', 'الإعدادات') });
      await settings.waitFor({ state: 'visible' });
      assert.equal(await settings.getAttribute('href'), `${ar ? '' : '/en'}/layla/dashboard?tab=settings`);
      count++;
      assert.equal(await page.locator('.account-menu-email').textContent(), 'sara@example.com');
      count++;
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        true,
        `${lang} ${width}: no horizontal overflow with the menu open`,
      );
      count++;
      assert.deepEqual(await serious(page), [], `${lang} ${width}: account menu accessibility`);
      count++;
      if (width > 768) {
        await page.keyboard.press('Escape');
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false', `${lang}: Escape closes the menu`);
        count++;
        await toggle.click();
      }
      await page.getByRole('menuitem', { name: t('Sign out', 'تسجيل الخروج') }).click();
      await page
        .getByRole('link', { name: t('Sign in', 'تسجيل الدخول'), exact: true })
        .first()
        .waitFor();
      assert.deepEqual(deletes, ['c'.repeat(64)], `${lang} ${width}: one sign-out with the CSRF token`);
      count++;
      assert.equal(new URL(page.url()).pathname, ar ? '/' : '/en', `${lang}: back on the home page, signed out`);
      count++;
      await context.close();
    }
  }
  // Payments open: each available plan card offers monthly or yearly with the Paymob badge and the
  // cards the live checkout takes. While Paymob opens, the pressed button says so and both wait.
  for (const [lang, path] of [
    ['en', '/en'],
    ['ar', '/'],
  ]) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const checkouts = [];
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== new URL(base).origin) return route.abort();
      if (url.pathname === '/api/paymob-checkout') {
        checkouts.push(route.request().postDataJSON());
        return undefined;
      } // left pending: Paymob is "opening"
      if (url.pathname !== '/api/auth-session') return route.continue();
      return route.fulfill({
        json: {
          ok: true,
          csrfToken: 'c'.repeat(64),
          account: { id: 'a1', email: 'sara@example.com', name: 'Sara', profileComplete: true, paymentsOpen: true },
        },
      });
    });
    await page.goto(base + path);
    const ar = lang === 'ar';
    for (const tier of ['catalyst', 'ascend']) {
      const badge = page.locator(`[data-tier="${tier}"] .paymob-badge`);
      await badge.waitFor();
      assert.match(
        await badge.locator('.paymob-badge-line').textContent(),
        ar ? /دفع آمن ومحمي عبر/ : /Safe and secured by/,
      );
      count++;
      assert.deepEqual(await badge.locator('img').evaluateAll(imgs => imgs.map(img => img.alt)), [
        'Paymob',
        'Visa',
        'Mastercard',
        'American Express',
      ]);
      count++;
      await badge.scrollIntoViewIfNeeded();
      await page.waitForFunction(
        el => [...el.querySelectorAll('img')].every(img => img.complete && img.naturalWidth > 0),
        await badge.elementHandle(),
      );
      count++;
    }
    assert.doesNotMatch(
      await page.locator('#tiers').textContent(),
      /OmanNet/,
      `${lang}: no payment method the live checkout doesn't offer`,
    );
    count++;
    const monthly = page.locator('[data-tier="catalyst"] .tier-pay-choices button').first();
    await monthly.click();
    await page.waitForFunction(() =>
      document.querySelector('[data-tier="catalyst"] .tier-pay-choices button[aria-busy="true"]'),
    );
    assert.equal(await monthly.textContent(), ar ? 'جارٍ فتح Paymob…' : 'Opening Paymob…');
    count++;
    assert.deepEqual(
      await page.locator('[data-tier="catalyst"] .tier-pay-choices button').evaluateAll(b => b.map(x => x.disabled)),
      [true, true],
    );
    count++;
    await page.waitForFunction(n => n > 0, checkouts.length).catch(() => {});
    assert.deepEqual(
      checkouts.map(c => [c.plan, c.interval]),
      [['catalyst', 'monthly']],
    );
    count++;
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        true,
        `${lang} ${width}: pay block fits`,
      );
      count++;
      if (width === 375 || width === 1440) {
        // A breakpoint change fades the account menu between layouts; measure once it has settled.
        await page.evaluate(() =>
          Promise.allSettled(
            document
              .getAnimations()
              .filter(a => a.effect?.getTiming().iterations !== Infinity)
              .map(a => a.finished),
          ),
        );
        const pay = page.locator('[data-tier="catalyst"] .tier-pay');
        await pay.evaluate(el => el.scrollIntoView({ block: 'center' }));
        await pay.screenshot({ path: `work/home-browser/pay-${lang}-${width}.png` });
        assert.deepEqual(await serious(page), [], `${lang} ${width}: pay block accessibility`);
        count++;
      }
    }
    await context.close();
  }
  // A visitor sees the same prices; picking one signs them in and brings them back to the plans, where the
  // plan they picked (with Ascend's industry) opens on Paymob without asking again.
  for (const [lang, path] of [
    ['en', '/en'],
    ['ar', '/'],
  ]) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    let signedIn = false;
    const checkouts = [];
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== new URL(base).origin) return route.abort();
      if (url.pathname === '/api/paymob-checkout') {
        checkouts.push(route.request().postDataJSON());
        return undefined;
      }
      if (url.pathname !== '/api/auth-session') return route.continue();
      return route.fulfill({
        json: {
          ok: true,
          csrfToken: 'c'.repeat(64),
          account: signedIn
            ? { id: 'v1', email: 'new@example.com', name: 'Huda', profileComplete: true, paymentsOpen: true }
            : null,
        },
      });
    });
    await page.goto(base + path);
    const ar = lang === 'ar';
    for (const tier of ['catalyst', 'ascend']) {
      await page.locator(`[data-tier="${tier}"] .tier-pay-choices button`).first().waitFor();
      assert.equal(
        await page.locator(`[data-tier="${tier}"] .tier-pay-choices button`).count(),
        2,
        `${lang}: a visitor sees monthly and yearly on ${tier}`,
      );
      count++;
      assert.match(
        await page.locator(`[data-tier="${tier}"] .tier-pay`).textContent(),
        ar ? /ستسجّل الدخول أو تنشئ حسابك أولًا/ : /sign in or create your account first/,
      );
      count++;
    }
    assert.equal(await page.locator('[data-tier="apex"] .tier-pay').count(), 0, `${lang}: Apex is not on sale`);
    count++;
    // Ascend still needs an industry before anything happens.
    await page.locator('[data-tier="ascend"] .tier-pay-choices button').first().click();
    await page.locator('[data-tier="ascend"] .tier-pay-error').waitFor();
    count++;
    await page.locator('[data-tier="ascend"] select').selectOption('retail');
    await page.locator('[data-tier="ascend"] .tier-pay-choices button').first().click();
    await page.waitForURL(url => url.pathname.endsWith('/signin'));
    assert.equal(
      new URL(page.url()).searchParams.get('next'),
      ar ? '/' : '/en',
      `${lang}: sign-in returns to the plans`,
    );
    count++;
    assert.deepEqual(
      await page.evaluate(() => {
        const c = JSON.parse(sessionStorage.getItem('bf_checkout'));
        delete c.at;
        return c;
      }),
      { plan: 'ascend', interval: 'monthly', packId: 'retail' },
    );
    count++;
    assert.equal(checkouts.length, 0, `${lang}: nothing is charged before sign-in`);
    count++;
    // Signed in and back on the plans: the picked plan opens on Paymob, once.
    signedIn = true;
    // Wait on the request and the navigation together: a navigation error must surface here,
    // not as an unhandled rejection of the request wait, which hid the real failure.
    await Promise.all([
      page.waitForRequest(r => new URL(r.url()).pathname === '/api/paymob-checkout'),
      page.goto(base + path),
    ]);
    assert.equal(
      await page.evaluate(() => sessionStorage.getItem('bf_checkout')),
      null,
      `${lang}: the choice is used once`,
    );
    count++;
    assert.deepEqual(
      checkouts.map(c => [c.plan, c.interval, c.packId]),
      [['ascend', 'monthly', 'retail']],
      `${lang}: the picked plan opens without asking again`,
    );
    count++;
    await context.close();
  }
  // An existing Apex holder keeps the workspace action, with no subscription checkout.
  for (const [lang, path] of [
    ['en', '/en'],
    ['ar', '/'],
  ]) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== new URL(base).origin) return route.abort();
      if (url.pathname === '/api/auth-session')
        return route.fulfill({
          json: {
            ok: true,
            account: {
              id: 'apex-holder',
              email: 'apex@example.com',
              name: 'Apex holder',
              accessPlan: 'apex',
              profileComplete: true,
            },
          },
        });
      return route.continue();
    });
    await page.goto(base + path);
    const workspace = page.getByRole('link', {
      name: lang === 'ar' ? 'افتح مساحة عملي' : 'Open my workspace',
      exact: true,
    });
    await workspace.waitFor();
    assert.equal(await workspace.getAttribute('href'), `${lang === 'ar' ? '' : '/en'}/layla/dashboard`);
    count++;
    assert.equal(await page.locator('[data-tier="apex"] .tier-pay').count(), 0);
    count++;
    assert.equal(await page.locator('[data-tier="apex"] .tier-whatsapp').count(), 1);
    count++;
    await context.close();
  }
  console.log(
    `${count} home page checks passed (hero, day/night theme, pricing, Apex disclosure and holder, visitor checkout, EN/AR, 320–1440).`,
  );
} finally {
  await browser.close();
}
