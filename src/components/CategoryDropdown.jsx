import { useEffect, useRef, useState } from 'react';

// Apna dropdown: hamesha neeche khulta hai, website ke rangon mein
// categories = [{ slug, name, image, items }], value = chuni hui slug, onChange(slug)
export default function CategoryDropdown({ categories, value, onChange }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const selected = categories.find((c) => c.slug === value);

  // Bahar click ho ya Esc dabe to band karo
  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  function choose(slug) {
    onChange(slug);
    setOpen(false);
  }

  return (
    <div ref={box} className="relative">
      {/* Band dabba */}
      <button type="button" onClick={() => setOpen(!open)} aria-haspopup="listbox" aria-expanded={open}
        className={`flex h-[52px] w-full items-center gap-3 rounded-xl border-[1.5px] bg-white px-4 text-left transition ${
          open ? 'border-brand ring-4 ring-brand/10' : 'border-line-strong hover:border-brand'
        }`}>
        {selected?.image && <img src={selected.image} alt="" className="h-8 w-10 rounded-md object-cover" />}
        <span className={`flex-1 truncate ${selected ? 'font-semibold text-ink' : 'text-muted'}`}>
          {selected ? selected.name : 'Select a category'}
        </span>
        {selected && (
          <span className="rounded-full bg-cream px-2 py-0.5 text-xs font-semibold text-gold-dark">{selected.items.length}</span>
        )}
        {/* Teer: khulne par ulta ho jata hai */}
        <span className={`flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>

      {/* Options ki list: hamesha neeche (top-full) */}
      {open && (
        <ul role="listbox"
          className="absolute top-full left-0 z-30 mt-2 max-h-80 w-full min-w-[280px] overflow-y-auto rounded-2xl border-[1.5px] border-gold-dark bg-white p-1.5 shadow-[0_18px_40px_rgba(19,74,49,0.18)]">
          {categories.map((c) => {
            const active = c.slug === value;
            return (
              <li key={c.slug} role="option" aria-selected={active}>
                <button type="button" onClick={() => choose(c.slug)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors ${
                    active ? 'bg-brand text-white' : 'text-ink hover:bg-cream'
                  }`}>
                  <span className="h-9 w-11 shrink-0 overflow-hidden rounded-lg bg-cream">
                    {c.image && <img src={c.image} alt="" className="h-full w-full object-cover" />}
                  </span>
                  <span className="flex-1 font-semibold">{c.name}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${active ? 'bg-white/20 text-white' : 'bg-cream text-gold-dark'}`}>
                    {c.items.length}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}