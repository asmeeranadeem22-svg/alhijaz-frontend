import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Icon from './Icon';
import { rs } from '../utils/format';

// Daraz jaisa search: likhte hi neeche products ki list
// onDone = search band karne ka function (Header se aata hai)
export default function SearchBox({ onDone }) {
  const categories = useSelector((s) => s.site.categories);
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0); // keyboard se kaunsi line chuni hai
  const box = useRef(null);

  // Saare products ek list mein (har product ke saath uski category)
  const q = query.trim().toLowerCase();
  const results = [];
  if (q) {
    for (const c of categories) {
      for (const it of c.items) {
        const text = [it.name, it.code, it.size, it.material].filter(Boolean).join(' ').toLowerCase();
        if (q.split(/\s+/).every((word) => text.includes(word))) results.push({ ...it, cat: c });
        if (results.length >= 8) break;
      }
      if (results.length >= 8) break;
    }
  }
  const matchedCats = q ? categories.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 3) : [];

  useEffect(() => setActive(0), [query]);

  // Product khol do: us ki category, aur search mein product ka naam
  function openItem(it) {
    navigate(`/category/${it.cat.slug}?q=${encodeURIComponent(it.name)}`);
    onDone?.();
  }

  function onKey(e) {
    if (!results.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
  }

  function submit(e) {
    e.preventDefault();
    if (results[active]) openItem(results[active]);
  }

  // Shabd ko bold karo jo customer ne likha
  function highlight(name) {
    if (!q) return name;
    const i = name.toLowerCase().indexOf(q);
    if (i < 0) return name;
    return (<>{name.slice(0, i)}<b className="text-brand">{name.slice(i, i + q.length)}</b>{name.slice(i + q.length)}</>);
  }

  return (
    <form ref={box} onSubmit={submit} className="relative flex gap-2 sm:gap-3">
      <label htmlFor="site-search" className="sr-only">Search products</label>
      <div className="relative flex-1">
        <span className="absolute top-1/2 left-4 -translate-y-1/2 text-gold-dark"><Icon name="search" size={20} /></span>
        <input id="site-search" type="search" autoFocus autoComplete="off"
          value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={onKey}
          placeholder="Search products: cups, plates, containers..."
          className="h-11 w-full rounded-full border-2 border-gold bg-white pr-4 pl-12 text-[15px] outline-none focus:border-brand sm:h-12" />

        {/* ===== Suggestions ki list ===== */}
        {q && (
          <div className="absolute top-full right-0 left-0 z-50 mt-2 max-h-[70vh] overflow-y-auto rounded-2xl border-[1.5px] border-gold-dark bg-white shadow-[0_18px_40px_rgba(19,74,49,0.2)]">
            {/* Categories jo match huin */}
            {matchedCats.length > 0 && (
              <div className="flex flex-wrap gap-2 border-b border-line p-3">
                {matchedCats.map((c) => (
                  <button key={c.slug} type="button" onClick={() => { navigate(`/category/${c.slug}`); onDone?.(); }}
                    className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-gold-dark hover:bg-gold hover:text-on-gold">
                    {c.name} ({c.items.length})
                  </button>
                ))}
              </div>
            )}

            {results.length === 0 ? (
              <p className="p-5 text-center text-sm text-muted">“{query}” no products found</p>
            ) : (
              <ul role="listbox">
                {results.map((it, i) => (
                  <li key={it.cat.slug + it.id} role="option" aria-selected={i === active}>
                    <button type="button" onClick={() => openItem(it)} onMouseEnter={() => setActive(i)}
                      className={`flex w-full items-center gap-3 border-b border-line px-3 py-2 text-left last:border-b-0 ${i === active ? 'bg-cream' : ''}`}>
                      <span className="h-11 w-14 shrink-0 overflow-hidden rounded-lg bg-cream">
                        {it.image && <img src={it.image} alt="" className="h-full w-full object-cover" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="line-clamp-2 text-sm leading-snug text-ink sm:line-clamp-1">{highlight(it.name)}</span>
                        <span className="block text-xs text-gold-dark">{it.cat.name}</span>
                      </span>
                      <span className="shrink-0 text-sm font-bold text-brand">
                        {it.price != null ? rs(it.price) : 'Call'}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
      <button type="submit" className="btn btn-green min-h-11 rounded-full px-4 sm:min-h-12 sm:px-6">
        <span className="hidden sm:inline">Search</span>
        <span className="sm:hidden"><Icon name="search" size={18} /></span>
      </button>
    </form>
  );
}