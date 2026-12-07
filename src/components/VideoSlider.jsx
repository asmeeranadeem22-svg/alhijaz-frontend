import { useEffect, useRef, useState } from 'react';
import { workVideos } from '../data/content';
import SectionHead from './SectionHead';


function Arrow({ dir }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === 'left' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} />
    </svg>
  );
}

function PlayIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 001.5.86l10.5-6.5a1 1 0 000-1.72L9.5 4.64A1 1 0 008 5.5z" />
    </svg>
  );
}

// Ek video card (front aur popup dono mein yahi)
function VideoCard({ v, n, onPlay, small = false }) {
  return (
    <button type="button" onClick={() => onPlay(v)}
      className="group relative block w-full overflow-hidden rounded-xl bg-brand-dark text-left shadow-[0_10px_24px_rgba(19,74,49,0.16)] sm:rounded-2xl">
      <div className="relative aspect-[4/3]">
        {v.poster && <img src={v.poster} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/25 to-transparent" />
        <span className="absolute top-2 left-2 rounded-full bg-gold px-2 py-0.5 font-head text-[10px] font-bold text-on-gold sm:text-xs">0{n}</span>
        <span className={`absolute top-[40%] left-1/2 flex -translate-x-1/2 -translate-y-1/2 sm:top-1/2 items-center justify-center rounded-full bg-white/90 pl-0.5 text-brand shadow-lg ring-4 ring-white/25 transition group-hover:scale-110 group-hover:bg-gold ${small ? 'h-10 w-10' : 'h-12 w-12 sm:h-14 sm:w-14'}`}>
          <PlayIcon size={small ? 18 : 20} />
        </span>
        <div className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-4">
          <h3 className={`font-bold leading-tight ${small ? 'text-sm' : 'text-base sm:text-lg'}`}>{v.title}</h3>
          <p className={`mt-1 text-mint ${small ? 'hidden text-xs sm:line-clamp-2' : 'line-clamp-2 text-xs sm:text-sm'}`}>{v.text}</p>
        </div>
      </div>
    </button>
  );
}

export default function VideoSlider() {
  const [showAll, setShowAll] = useState(false); // saari videos wala popup
  const [playing, setPlaying] = useState(null);   // jo video chal raha hai
  const track = useRef(null);                       // slider ki line

  // Teer dabane par ek card aage / peeche
  function slide(dir) {
    const el = track.current;
    const card = el.querySelector('[data-card]');
    const step = card ? card.offsetWidth + 16 : 300;
    el.scrollBy({ left: dir === 'left' ? -step : step, behavior: 'smooth' });
  }

  // Popup khula ho to peeche page scroll na ho, aur Esc se band ho
  const anyOpen = showAll || playing;
  useEffect(() => {
    if (!anyOpen) return;
    const esc = (e) => {
      if (e.key !== 'Escape') return;
      if (playing) setPlaying(null); else setShowAll(false);
    };
    document.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', esc); document.body.style.overflow = ''; };
  }, [anyOpen, playing]);

  return (
    <section id="work" className="bg-cream bg-pattern-light py-12 sm:py-16 lg:py-20">
      <div className="container-site">
        <SectionHead
          eyebrow="How We Work"
          title="Packed with care, delivered on time"
          text="See how every order is prepared, packed, dispatched and delivered by our team."
        />

        {/* Slider: mobile par ungli se swipe, badi screen par teer se */}
        <div ref={track}
          className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
          {workVideos.map((v, i) => (
            <div key={v.title} data-card className="w-[72%] shrink-0 snap-start sm:w-[calc((100%-32px)/3)]">
              <VideoCard v={v} n={i + 1} onPlay={setPlaying} />
            </div>
          ))}
        </div>

        {/* Neeche: ‹  View All Videos  › */}
        <div className="mt-6 flex items-center justify-center gap-3 sm:mt-8">
          <button type="button" onClick={() => slide('left')} aria-label="Previous"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-gold-dark bg-white text-brand hover:bg-brand hover:text-white">
            <Arrow dir="left" />
          </button>
          <button type="button" onClick={() => setShowAll(true)} className="btn btn-green rounded-full px-6">
            <PlayIcon size={16} /> View All Videos ({workVideos.length})
          </button>
          <button type="button" onClick={() => slide('right')} aria-label="Next"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-gold-dark bg-white text-brand hover:bg-brand hover:text-white">
            <Arrow dir="right" />
          </button>
        </div>
      </div>

      {/* ===== Popup: saari videos ===== */}
      {showAll && (
        <div role="dialog" aria-modal="true" aria-label="All videos" onClick={() => setShowAll(false)}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 sm:items-center sm:p-6">
          <div onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl bg-cream sm:rounded-3xl">
            {/* Upar: title + band */}
            <div className="flex items-center justify-between gap-3 bg-brand px-5 py-4 text-white">
              <div>
                <p className="text-[11px] font-semibold tracking-[2px] text-gold-light uppercase">How We Work</p>
                <h2 className="text-lg font-bold sm:text-xl">All Videos ({workVideos.length})</h2>
              </div>
              <button type="button" onClick={() => setShowAll(false)} aria-label="Close"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-2xl leading-none hover:bg-white/25">×</button>
            </div>
            {/* Saari videos: scroll */}
            <div className="grid grid-cols-2 gap-3 overflow-y-auto p-4 sm:grid-cols-3 sm:gap-5 sm:p-6">
              {workVideos.map((v, i) => (
                <VideoCard key={v.title} v={v} n={i + 1} onPlay={setPlaying} small />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===== Popup: ek video chalao ===== */}
      {playing && (
        <div role="dialog" aria-modal="true" aria-label={playing.title} onClick={() => setPlaying(null)}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4">
          <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-black">
            <button type="button" onClick={() => setPlaying(null)} aria-label="Close video"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-2xl leading-none text-brand hover:bg-gold">×</button>
            {playing.src ? (
              <video src={playing.src} poster={playing.poster} controls autoPlay playsInline className="aspect-video w-full bg-black" />
            ) : (
              <div className="relative flex aspect-video w-full flex-col items-center justify-center gap-2 text-center text-white">
                {playing.poster && <img src={playing.poster} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />}
                <p className="relative font-head text-xl font-bold sm:text-2xl">{playing.title}</p>
                <p className="relative text-sm text-mint">Video coming soon</p>
              </div>
            )}
            <div className="bg-brand-dark px-5 py-3 text-sm text-mint">{playing.text}</div>
          </div>
        </div>
      )}
    </section>
  );
}