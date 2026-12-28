import { useEffect, useRef, useState } from 'react';

// Text typed and not saved, kept while the owner looks at another page. Memory only: a reload asks first.
let kept = null;

/**
 * The one way a document is edited: text the owner typed is never dropped by a refresh, a tab or another page.
 * The server's text is adopted when it changes, unless there are unsaved edits.
 *
 * @param {string} saved the text the server holds
 * @param {string} owner whose document it is, so one account never sees another's words
 * @returns {[string, (next: string) => void, boolean]} the text, its setter, and whether it differs from `saved`
 */
export function useUnsavedText(saved, owner = '') {
  const [text, setText] = useState(() => (kept && kept.owner === owner && kept.base === saved ? kept.text : saved));
  const lastSaved = useRef(saved);
  useEffect(() => {
    const before = lastSaved.current;
    lastSaved.current = saved;
    setText(current => (current === before ? saved : current));
  }, [saved]);
  const dirty = text !== saved;
  useEffect(() => {
    kept = dirty ? { owner, base: saved, text } : null;
    if (!dirty) return;
    const ask = event => event.preventDefault();
    window.addEventListener('beforeunload', ask);
    return () => window.removeEventListener('beforeunload', ask);
  }, [dirty, owner, saved, text]);
  return [text, setText, dirty];
}
