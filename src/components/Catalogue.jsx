import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaWhatsapp } from 'react-icons/fa';

// ============================================
// CATALOGUE – website par hi kitaab ki tarah page palat kar dekhein
// Files: public/catalogue/  (PDF + pages/page-01.jpg ... page-33.jpg)
// Naya catalogue aaye to sirf ye 3 cheezein badlein: PDF, TOTAL aur sections
// ============================================
const PDF = '/catalogue/al-hijaz-catalogue-2026.pdf';
const TOTAL = 33; // kitne pages hain
const pageSrc = (n) => `/catalogue/pages/page-${String(n).padStart(2, '0')}.jpg`;

// Seedha kisi section par jaane ke liye (page number catalogue ke "Contents" se)
const sections = [
  { label: 'About Us', page: 2 },
  { label: 'Our Brands', page: 4 },
  { label: 'Custom Printing', page: 5 },
  { label: 'Warehouse & Dispatch', page: 6 },
  { label: 'Foam Packaging', page: 10 },
  { label: 'Foam Diamond', page: 12 },
  { label: 'Disposable Cutlery', page: 14 },
  { label: 'Food Containers & Cups', page: 16 },
  { label: 'Clear Packaging (PET)', page: 19 },
  { label: 'PET Glasses & Dome Lid Cups', page: 20 },
  { label: 'HIPS Plates & Lids', page: 24 },
  { label: 'PP Glasses & Bowls', page: 25 },
  { label: 'Paper Cups & Bowls', page: 26 },
  { label: 'Cling Film', page: 28 },
  { label: 'Hygiene & General', page: 29 },
  { label: 'Other Items', page: 31 },
];

function Arrow({ dir }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === 'left' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
    </svg>
  );
}

export default function Catalogue() {
  const whatsapp = useSelector((s) => s.site.settings.whatsapp);
  const [page, setPage] = useState(1);
  const thumbs = useRef(null);
  const touchX = useRef(null);

  const go = useCallback((n) => setPage(Math.min(TOTAL, Math.max(1, n))), []);

  // Keyboard ke ← → se bhi page palto
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'ArrowRight') go(page + 1);
      if (e.key === 'ArrowLeft') go(page - 1);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [page, go]);

  // Neeche wali chhoti tasveeron mein khula page beech mein rakho
  useEffect(() => {
    thumbs.current?.querySelector(`[data-page="${page}"]`)?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [page]);

  // Mobile: ungli se swipe
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) go(page + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };

  const shareText = encodeURIComponent(`Al Hijaz Packages – Product Catalogue 2026\n${window.location.origin}/catalogue`);

  return (
    <>
      {/* ===== Banner ===== */}
      <section className="bg-brand bg-pattern text-white">
        <div className="container-site flex flex-wrap items-center gap-8 py-8 sm:py-12">
          <div className="flex-[1_1_420px]">
            <p className="mb-2 text-xs text-mint sm:text-sm">
              <Link to="/" className="hover:text-gold-light">Home</Link> / <span className="text-gold-light">Catalogue</span>
            </p>
            <h1 className="text-[26px] font-bold sm:text-4xl md:text-5xl">Product Catalogue 2026</h1>
            <p className="mt-2 max-w-xl text-[14px] text-mint sm:mt-3 sm:text-lg">
              All our products in one place: foam packaging, clear PET &amp; PP, cutlery, paper cups, foil, cling film and hygiene supplies.
            </p>

            {/* Chhote numbers */}
            <div className="mt-5 flex flex-wrap gap-6 sm:gap-10">
              {[['209', 'Products'], ['12', 'Categories'], [TOTAL, 'Pages']].map(([n, l]) => (
                <div key={l}>
                  <b className="block font-head text-2xl text-gold-light sm:text-3xl">{n}</b>
                  <span className="text-xs text-mint sm:text-sm">{l}</span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={PDF} download="Al-Hijaz-Packages-Catalogue-2026.pdf" className="btn btn-gold">
                <DownloadIcon /> Download PDF
              </a>
              <a href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noreferrer"
                className="btn bg-[#25D366] text-white hover:bg-[#1DA851]">
                <FaWhatsapp size={20} /> Share
              </a>
              <a href={PDF} target="_blank" rel="noreferrer" className="btn btn-outline-light">Open full PDF</a>
            </div>
            <p className="mt-3 text-xs text-mint/80">PDF size: about 8 MB</p>
          </div>

          {/* Cover */}
          <button type="button" onClick={() => document.getElementById('viewer')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative mx-auto hidden w-[220px] shrink-0 sm:block md:w-[260px]" aria-label="Open catalogue">
            <span className="absolute inset-0 translate-x-3 translate-y-3 rounded-xl bg-gold" />
            <img src={pageSrc(1)} alt="Catalogue cover" className="relative w-full rounded-xl border-4 border-white shadow-2xl transition-transform group-hover:-translate-y-1" />
          </button>
        </div>
      </section>

      {/* ===== Viewer ===== */}
      <section id="viewer" className="bg-cream bg-pattern-light py-6 sm:py-12">
        <div className="container-site">
          {/* Section ke chips: click kar ke seedha us page par */}
          <div className="-mx-6 mb-4 flex gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:mb-6 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
            {sections.map((s, i) => {
              const next = sections[i + 1]?.page ?? TOTAL + 1;
              const active = page >= s.page && page < next;
              return (
                <button key={s.label} type="button" onClick={() => go(s.page)}
                  className={`shrink-0 rounded-full border-[1.5px] px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition sm:text-sm ${
                    active ? 'border-brand bg-brand text-white' : 'border-line-strong bg-white text-brand-dark hover:border-brand'
                  }`}>
                  {s.label}
                </button>
              );
            })}
          </div>

          {/* Bada page + teer */}
          <div className="relative mx-auto max-w-[680px]">
            <div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
              className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_18px_40px_rgba(19,74,49,0.15)]">
              <img key={page} src={pageSrc(page)} alt={`Catalogue page ${page}`} className="aspect-[909/1287] w-full animate-[fadein_.25s_ease]" />
            </div>

            <button type="button" onClick={() => go(page - 1)} disabled={page === 1} aria-label="Previous page"
              className="absolute top-1/2 left-1 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-lg hover:bg-brand-dark disabled:opacity-30 sm:-left-16 sm:h-12 sm:w-12">
              <Arrow dir="left" />
            </button>
            <button type="button" onClick={() => go(page + 1)} disabled={page === TOTAL} aria-label="Next page"
              className="absolute top-1/2 right-1 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-lg hover:bg-brand-dark disabled:opacity-30 sm:-right-16 sm:h-12 sm:w-12">
              <Arrow dir="right" />
            </button>
          </div>

          {/* Page number */}
          <p className="mt-4 text-center text-sm font-semibold text-brand-dark">
            Page <span className="text-gold-dark">{page}</span> of {TOTAL}
            <span className="ml-2 hidden font-normal text-muted sm:inline">· use ← → keys</span>
          </p>

          {/* Saare pages ki chhoti tasveerein */}
          <div ref={thumbs} className="mt-4 flex gap-2 overflow-x-auto pb-3 sm:gap-3">
            {Array.from({ length: TOTAL }, (_, i) => i + 1).map((n) => (
              <button key={n} type="button" data-page={n} onClick={() => go(n)} aria-label={`Page ${n}`}
                className={`relative w-14 shrink-0 overflow-hidden rounded-md border-2 transition sm:w-20 ${
                  n === page ? 'border-gold shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                }`}>
                <img src={pageSrc(n)} alt="" loading="lazy" className="aspect-[909/1287] w-full bg-white object-cover" />
                <span className="absolute right-0 bottom-0 left-0 bg-brand-dark/80 text-[10px] text-white">{n}</span>
              </button>
            ))}
          </div>

          {/* Neeche: order karne ki dawat */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-dark bg-pattern-dark p-5 text-white sm:p-7">
            <div>
              <h2 className="text-lg font-bold text-gold-light sm:text-xl">Found what you need?</h2>
              <p className="text-sm text-mint">Send us the item code and quantity. We will confirm rates and delivery.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent('Assalam o Alaikum, I saw your catalogue. I want to order: ')}`}
                target="_blank" rel="noreferrer" className="btn bg-[#25D366] text-white hover:bg-[#1DA851]">
                <FaWhatsapp size={20} /> Order on WhatsApp
              </a>
              <Link to="/quote" className="btn btn-gold">Get a Quote</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}