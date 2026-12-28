/**
 * Runs inside the page: blocks with no room between them, and words pressed against the edge of their own box.
 *
 * @returns {string[]} one line per fault, empty when everything has room
 */
export function crampedSpacing() {
  const MIN_GAP = 4; // px between a box and the block above or below it
  const MIN_INSET = 4; // px between words and the border of the box that holds them
  const root = document.querySelector('.ld-main') || document.querySelector('main') || document.body;
  const name = el => `${el.tagName.toLowerCase()}.${String(el.getAttribute('class') || '').split(' ')[0]}`;
  const shown = el => {
    const r = el.getBoundingClientRect();
    return (
      r.width > 8 &&
      r.height > 8 &&
      !['absolute', 'fixed', 'sticky'].includes(getComputedStyle(el).position) &&
      !el.closest('.ld-visually-hidden, [aria-hidden="true"]') &&
      el.checkVisibility({ opacityProperty: true, visibilityProperty: true })
    );
  };
  const line = (s, side) => parseFloat(s[`border${side}Width`]) > 0 && !/, 0\)$/.test(s[`border${side}Color`]);
  const px = (el, prop) => parseFloat(getComputedStyle(el)[prop]) || 0;
  const boxed = el => {
    const s = getComputedStyle(el);
    return ['Top', 'Bottom', 'Left', 'Right'].every(side => line(s, side));
  };
  // The box seen at an element's top or bottom edge: its own, or that of the first or last thing in a bare wrapper.
  const edge = (el, end) => {
    for (let e = el; e; e = [...e.children].filter(shown).at(end)) {
      if (boxed(e)) return e;
      if (e.matches(joined)) return null;
    }
    return null;
  };
  // Parts of one control or table share an edge on purpose.
  const joined =
    '.ld-segmented, .brain-tabs, .ld-table, table, [role="tablist"], [role="radiogroup"], .hb-trend, svg, select';
  const found = new Set();

  for (const parent of [root, ...root.querySelectorAll('*')]) {
    if (parent.closest(joined)) continue;
    const kids = [...parent.children].filter(shown);
    for (let i = 1; i < kids.length; i++) {
      const [a, b] = [kids[i - 1], kids[i]];
      if (a.className && a.className === b.className) continue; // rows of one list
      if (a.matches(joined) || b.matches(joined) || (!edge(a, -1) && !edge(b, 0))) continue;
      const [ra, rb] = [(edge(a, -1) || a).getBoundingClientRect(), (edge(b, 0) || b).getBoundingClientRect()];
      if (rb.left >= ra.right || ra.left >= rb.right) continue; // side by side
      // Room inside an unbordered neighbour is room all the same.
      const inner = (edge(a, -1) ? 0 : px(a, 'paddingBottom')) + (edge(b, 0) ? 0 : px(b, 'paddingTop'));
      const gap = rb.top - ra.bottom + inner;
      if (gap > -1 && gap < MIN_GAP) found.add(`${name(a)} touches ${name(b)} (${Math.round(gap)}px)`);
    }
  }

  for (const chip of root.querySelectorAll('.ld-chip')) {
    const before = chip.previousSibling;
    if (!before || !shown(chip) || !before.textContent.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(before);
    const [t, c] = [[...range.getClientRects()].at(-1), chip.getBoundingClientRect()];
    if (!t || t.bottom < c.top || t.top > c.bottom) continue;
    const gap = Math.max(c.left - t.right, t.left - c.right);
    if (gap > -1 && gap < 3) found.add(`a label touches "${before.textContent.trim().slice(0, 30)}"`);
  }

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    if (!walker.currentNode.data.trim() || el.closest('svg, select, script, style, code, pre') || !shown(el)) continue;
    const box = (function up(e) {
      return !e || e === root ? null : boxed(e) ? e : up(e.parentElement);
    })(el);
    // A table that scrolls sideways is cut at its edge on purpose.
    if (!box || getComputedStyle(box).overflowX === 'hidden' || box.scrollWidth > box.clientWidth + 1) continue;
    const range = document.createRange();
    range.selectNodeContents(walker.currentNode);
    const [t, r] = [range.getBoundingClientRect(), box.getBoundingClientRect()];
    if (t.width < 1 || r.width < 60 || t.left < r.left - 1 || t.right > r.right + 1) continue;
    if (Math.min(t.left - r.left, r.right - t.right) < MIN_INSET)
      found.add(`"${walker.currentNode.data.trim().slice(0, 30)}" is against the edge of ${name(box)}`);
  }
  return [...found];
}
