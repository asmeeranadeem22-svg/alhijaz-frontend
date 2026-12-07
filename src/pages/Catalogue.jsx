import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaWhatsapp } from 'react-icons/fa';

// ============================================
// CATALOGUE – sirf View aur Download
// Files: public/catalogue/al-hijaz-catalogue-2026.pdf  aur  public/catalogue/cover.jpg
// Naya catalogue aaye to sirf PDF file badal dein (naam wahi rakhein)
// ============================================
const PDF = '/catalogue/al-hijaz-catalogue-2026.pdf';
const COVER = '/catalogue/cover.jpg';

export default function Catalogue() {
  const whatsapp = useSelector((s) => s.site.settings.whatsapp);

  return (
    <>
      <section className="bg-brand bg-pattern text-white">
        <div className="container-site flex flex-wrap items-center gap-10 py-10 sm:py-16">
          {/* Baayen: text + buttons */}
          <div className="flex-[1_1_420px]">
            <p className="mb-2 text-xs text-mint sm:text-sm">
              <Link to="/" className="hover:text-gold-light">Home</Link> / <span className="text-gold-light">Catalogue</span>
            </p>
            <h1 className="text-[26px] font-bold sm:text-4xl md:text-5xl">Product Catalogue 2026</h1>
            <p className="mt-2 max-w-xl text-[14px] text-mint sm:mt-3 sm:text-lg">
              All our products in one place: foam packaging, clear PET &amp; PP, cutlery, paper cups, foil, cling film and hygiene supplies.
            </p>

            <div className="mt-5 flex flex-wrap gap-6 sm:gap-10">
              {[['209', 'Products'], ['12', 'Categories'], ['33', 'Pages']].map(([n, l]) => (
                <div key={l}>
                  <b className="block font-head text-2xl text-gold-light sm:text-3xl">{n}</b>
                  <span className="text-xs text-mint sm:text-sm">{l}</span>
                </div>
              ))}
            </div>

            {/* View + Download */}
            <div className="mt-7 flex flex-wrap gap-3">
              {/* target="_blank": naye tab mein PDF khulti hai */}
              <a href={PDF} target="_blank" rel="noreferrer" className="btn btn-outline-light">
                View PDF
              </a>
              {/* download: browser file save karta hai */}
              <a href={PDF} download="Al-Hijaz-Packages-Catalogue-2026.pdf" className="btn btn-gold">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
                </svg>
                Download PDF
              </a>
            </div>
            <p className="mt-3 text-xs text-mint/80">PDF size: about 8 MB</p>
          </div>

          {/* Daayen: cover (click karne par PDF khulti hai) */}
          <a href={PDF} target="_blank" rel="noreferrer" aria-label="View catalogue"
            className="group relative mx-auto w-[200px] shrink-0 sm:w-[260px]">
            <span className="absolute inset-0 translate-x-3 translate-y-3 rounded-xl bg-gold" />
            <img src={COVER} alt="Al Hijaz Packages catalogue cover"
              className="relative w-full rounded-xl border-4 border-white shadow-2xl transition-transform group-hover:-translate-y-1" />
          </a>
        </div>
      </section>

      {/* Neeche: order */}
      <section className="bg-cream bg-pattern-light py-10 sm:py-14">
        <div className="container-site">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-dark bg-pattern-dark p-5 text-white sm:p-7">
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