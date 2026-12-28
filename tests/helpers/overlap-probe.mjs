/**
 * Runs inside the page: every pair of visible texts and controls that are drawn over each other.
 * A layout that lets one block spill onto the next passes overflow and accessibility checks; this is what catches it.
 *
 * @returns {string[]} one line per overlapping pair, empty when nothing overlaps
 */
export function overlaps() {
  const MIN = 3; // px in both directions: touching edges and glyph overhang are not an overlap
  const root = document.querySelector('.ld') || document.body;
  const clipOf = el => {
    let box = { left: 0, top: -1e6, right: innerWidth, bottom: 1e6 };
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (s.overflowX === 'visible' && s.overflowY === 'visible') continue;
      const r = e.getBoundingClientRect();
      box = {
        left: Math.max(box.left, r.left),
        right: Math.min(box.right, r.right),
        top: Math.max(box.top, r.top),
        bottom: Math.min(box.bottom, r.bottom),
      };
    }
    return box;
  };
  const hidden = el =>
    !!el.closest('.ld-visually-hidden, [aria-hidden="true"], [hidden]') ||
    !el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  // Pinned bars and open layers sit above the page on purpose.
  const pinned = el => {
    for (let e = el; e && e !== root; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (s.position === 'fixed' || (s.position === 'sticky' && e.offsetHeight < innerHeight / 2)) return true;
      if (e.matches('dialog, [role="dialog"], .ld-visually-hidden')) return true;
    }
    return false;
  };
  const items = [];
  const add = (el, rect, name, control) => {
    const c = clipOf(control ? el.parentElement : el);
    const r = {
      left: Math.max(rect.left, c.left),
      right: Math.min(rect.right, c.right),
      top: Math.max(rect.top, c.top),
      bottom: Math.min(rect.bottom, c.bottom),
    };
    if (r.right - r.left > MIN && r.bottom - r.top > MIN) items.push({ el, name, control, ...r });
  };
  const seen = new Map();
  const usable = el => {
    if (!seen.has(el)) seen.set(el, !hidden(el) && !pinned(el));
    return seen.get(el);
  };
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode,
      el = node.parentElement;
    if (!node.data.trim() || el.closest('select, textarea, script, style, svg') || !usable(el)) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    for (const r of range.getClientRects()) {
      const trim = r.height * 0.15; // the line box is taller than the letters
      add(
        el,
        { left: r.left, right: r.right, top: r.top + trim, bottom: r.bottom - trim },
        node.data.trim().slice(0, 40),
      );
    }
  }
  for (const el of root.querySelectorAll('button, a, input, select, textarea, summary, img')) {
    if (!usable(el) || getComputedStyle(el).display === 'inline') continue;
    add(
      el,
      el.getBoundingClientRect(),
      `<${el.tagName.toLowerCase()}> ${(el.ariaLabel || el.innerText || el.name || '').trim().slice(0, 30)}`,
      true,
    );
  }
  const found = new Set();
  for (let i = 0; i < items.length; i++)
    for (let j = i + 1; j < items.length; j++) {
      const [a, b] = [items[i], items[j]];
      if (a.el === b.el || (a.control && a.el.contains(b.el)) || (b.control && b.el.contains(a.el))) continue;
      const w = Math.min(a.right, b.right) - Math.max(a.left, b.left),
        h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (w > MIN && h > MIN) found.add(`"${a.name}" over "${b.name}" (${Math.round(w)}×${Math.round(h)}px)`);
    }
  return [...found];
}
