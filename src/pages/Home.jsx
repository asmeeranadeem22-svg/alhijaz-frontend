import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Icon from '../components/Icon';
import SectionHead from '../components/SectionHead';
import BrandSlider from '../components/BrandSlider';
import VideoSlider from '../components/VideoSlider';
import { benefits, clientTypes, steps } from '../data/content';

/* ---------- 1. Hero (green + pattern) ---------- */
function Hero() {
    const since = useSelector((s) => s.site.settings.since);

    return (
        <section className="relative overflow-hidden bg-brand bg-pattern text-white">
            {/* Sajawat ke gol challe */}
            <div aria-hidden="true" className="absolute -bottom-[300px] -left-[240px] hidden h-[560px] w-[560px] rounded-full border-[70px] border-brand-deco sm:block" />
            <div aria-hidden="true" className="absolute -top-[90px] right-10 h-[220px] w-[220px] rounded-full border-2 border-dashed border-brand-line" />

            <div className="container-site relative flex flex-wrap items-center gap-8 py-12 md:gap-14 md:py-20 lg:py-[88px]">
                {/* Left: text */}
                <div className="flex flex-[1_1_480px] flex-col gap-6">
                    {/* Sirf mobile: chhota logo + do badge, heading ke saath */}
                    <div className="flex items-center gap-4 sm:hidden">
                        <div className="h-[112px] w-[112px] shrink-0 overflow-hidden rounded-full border-[5px] border-gold bg-cream shadow-[0_0_0_7px_var(--color-brand-mid)]">
                            <img src="/images/logo.jpeg" alt="Al Hijaz Packages logo" className="h-full w-full scale-110 object-contain p-1.5" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <span className="flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold text-brand">
                                <Icon name="calendar" size={14} /> Serving since {since}
                            </span>
                            <span className="flex w-fit items-center gap-2 rounded-full bg-gold px-3 py-1 text-xs font-bold text-on-gold">
                                <Icon name="check" size={14} strokeWidth={2.5} /> Authorised Distributor
                            </span>
                        </div>
                    </div>

                    <span className="hidden text-[13px] font-semibold tracking-[2px] text-gold-light uppercase sm:block">
                        Since {since} · Authorised Traders and Distributor
                    </span>
                    <h1 className="text-[28px] leading-[1.1] font-bold sm:text-4xl md:text-[56px]">
                        Quality packaging solutions, <span className="text-gold-light">provided on time</span> to your business.
                    </h1>
                    <p className="max-w-[560px] text-[14px] leading-relaxed text-mint sm:text-lg">
                        Al Hijaz Packages is an authorised trader and distributor of plastic disposable and polyethylene products. Since {since}, we deliver packaging
                        solutions made with care to many businesses, including restaurants, caterers, hospitals, shops , and wholesale dealers at the right price.
                    </p>
                    <div className="flex flex-wrap gap-3 sm:gap-4">
                        <Link to="/#products" className="btn btn-gold px-5 text-[15px] sm:px-6 sm:text-base">View Products</Link>
                         <Link to="/catalogue" className="btn btn-outline-light ...">View Catalogue</Link>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-6 border-t border-brand-line pt-6 sm:gap-10">
                        <Stat value="100+" label="Cities covered" />
                        <Stat value="500+" label="Customers served" />
                        <Stat value={since} label="Established" />
                    </div>
                </div>

                {/* Right: logo circle + badges */}
                <div className="relative hidden min-h-[440px] flex-[1_1_300px] items-center justify-center sm:flex">
                    <div className="h-[210px] w-[210px] overflow-hidden rounded-full border-[7px] border-gold bg-cream shadow-[0_0_0_10px_var(--color-brand-mid),0_20px_40px_rgba(0,0,0,0.25)] sm:h-[340px] sm:w-[340px] sm:border-[10px] sm:shadow-[0_0_0_16px_var(--color-brand-mid),0_30px_60px_rgba(0,0,0,0.25)]">
                        <img src="/images/logo.jpeg" alt="Al Hijaz Packages logo" className="h-full w-full object-contain p-4 sm:p-6" />
                    </div>

                    <div className="absolute top-2 left-0 flex items-center gap-2 rounded-2xl bg-white py-2 pr-3 pl-2 text-ink shadow-[0_16px_34px_rgba(0,0,0,0.22)] sm:top-8 sm:gap-3 sm:rounded-[18px] sm:py-3 sm:pr-[18px] sm:pl-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cream text-gold-dark sm:h-11 sm:w-11">
                            <Icon name="calendar" size={20} />
                        </span>
                        <span className="flex flex-col leading-tight">
                            <small className="text-[10px] font-semibold tracking-wider text-muted sm:text-xs">SERVING SINCE</small>
                            <b className="font-head text-xl text-brand sm:text-2xl">{since}</b>
                        </span>
                    </div>

                    <div className="absolute right-0 bottom-2 flex items-center gap-2 rounded-2xl bg-gold py-2 pr-3 pl-2 text-xs font-bold text-on-gold shadow-[0_16px_34px_rgba(0,0,0,0.22)] sm:bottom-6 sm:gap-3 sm:rounded-[18px] sm:py-3 sm:pr-[18px] sm:pl-3 sm:text-sm">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white sm:h-10 sm:w-10">
                            <Icon name="check" size={18} strokeWidth={2.5} />
                        </span>
                        <span className="flex flex-col leading-tight">
                            <span>Authorised</span>
                            <span>Traders and Distributor</span>
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Stat({ value, label }) {
    return (
        <div className="flex flex-col gap-1">
            <strong className="font-head text-[26px] text-gold-light sm:text-[32px]">{value}</strong>
            <span className="text-xs text-mint sm:text-sm">{label}</span>
        </div>
    );
}

/* ---------- 2. Products (gold + pattern) ---------- */
/* ---------- 2. Categories (gold + pattern) ---------- */
function Products() {
    const categories = useSelector((s) => s.site.categories);

    return (
        <section id="products" className="bg-gold-section bg-pattern-gold py-14 md:py-20 lg:py-[88px]">
            <div className="container-site">
                <SectionHead
                    tone="gold"
                    eyebrow="Our Products"
                    title="Shop by category"
                    text="Hygienic polyethylene plastic, disposable and customized items for restaurants, caterers, shops and events."
                />
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
                    {categories.map((c) => (
                        <Link key={c.slug} to={`/category/${c.slug}`}
                            className="group flex flex-col overflow-hidden rounded-xl bg-white sm:rounded-[18px] shadow-[0_12px_28px_rgba(19,74,49,0.12)] transition-transform hover:-translate-y-1">
                            <div className="relative h-[78px] overflow-hidden bg-cream sm:h-[180px]">
                                {c.image && (
                                    <img src={c.image} alt={c.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                                )}
                                <span className="absolute top-1 right-1 rounded-full bg-brand px-1.5 py-0.5 text-[9px] font-semibold text-white sm:top-3 sm:right-3 sm:px-3 sm:py-1 sm:text-xs">
                                    {c.items.length > 0 ? `${c.items.length} items` : 'Coming soon'}
                                </span>
                            </div>
                            <div className="flex flex-grow flex-col gap-1 p-2 sm:gap-2 sm:p-5">
                                <h3 className="line-clamp-2 text-[11.5px] leading-tight font-bold text-gold-dark sm:line-clamp-none sm:text-xl sm:leading-snug">{c.name}</h3>
                                <p className="hidden text-[15px] text-brand sm:block">{c.description}</p>
                                <span className="mt-auto pt-0.5 text-[10.5px] font-semibold text-brand group-hover:text-gold-dark sm:pt-2 sm:text-[15px]">
                                    View <span className="hidden sm:inline">Category </span>→
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
/* ---------- 3. Who We Supply (white) ---------- */
function Clients() {
    return (
        <section id="why" className="bg-white py-14 md:py-20 lg:py-[88px]">
            <div className="container-site">
                <SectionHead
                    eyebrow="Who We Supply"
                    title="Businesses we deliver to every day"
                    text="Since 2009, Al Hijaz Packages has supplied disposable and customized items to food businesses, hospitals, shops and dealers across Pakistan."
                />
                {/* Mobile par 2, tablet par 3, badi screen par 5 ek line mein */}
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
                    {clientTypes.map((c) => (
                        <div key={c.title}
                            className="flex flex-col items-center gap-1.5 rounded-xl border border-line border-t-[3px] border-t-gold bg-white px-1 py-2.5 text-center transition-transform hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(19,74,49,0.10)] sm:items-start sm:gap-3 sm:rounded-[20px] sm:border-t-4 sm:p-5 sm:text-left">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-gold-light sm:h-14 sm:w-14 sm:rounded-2xl">
                                <Icon name={c.icon} size={18} />
                            </span>
                            <h3 className="text-[10.5px] leading-tight font-bold text-brand-dark sm:text-lg sm:leading-snug">{c.title}</h3>
                            <p className="hidden text-sm leading-relaxed text-muted sm:block">{c.text}</p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

/* ---------- 4. Why Partner (gold + pattern) ---------- */
function WhyUs() {
    return (
        <section id="dealer" className="bg-gold-section bg-pattern-gold py-14 md:py-20 lg:py-[88px]">
            <div className="container-site">
                <SectionHead tone="gold" eyebrow="Why Partner With Us" title="Grow your business with Al Hijaz Packages" />
                {/* Mobile: 3 + 2 (do lines). Badi screen par 5 ek line mein */}
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-5">
                    {benefits.map((b, i) => (
                        <div key={b.title} className="flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_10px_24px_rgba(19,74,49,0.15)] sm:rounded-3xl sm:shadow-[0_14px_34px_rgba(19,74,49,0.15)]">
                            <div className="flex items-start justify-between bg-brand bg-pattern px-2 pt-2 pb-5 sm:px-5 sm:pt-6 sm:pb-[42px]">
                                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold text-brand-dark shadow-[0_6px_14px_rgba(0,0,0,0.18)] sm:h-[54px] sm:w-[54px] sm:rounded-2xl">
                                    <Icon name={b.icon} size={16} />
                                </span>
                                <span className="font-head text-lg leading-none font-bold text-gold-light sm:text-[40px]">0{i + 1}</span>
                            </div>
                            <div className="-mt-3 flex flex-grow flex-col gap-1 rounded-t-xl bg-white px-2 pt-2.5 pb-2.5 sm:-mt-[22px] sm:gap-2.5 sm:rounded-t-[22px] sm:px-5 sm:pt-6 sm:pb-6">
                                <h3 className="text-[11px] leading-tight font-bold text-brand-dark sm:text-[19px] sm:leading-snug">{b.title}</h3>
                                <p className="hidden text-[15px] text-muted sm:block">{b.text}</p>
                                <span className="mt-1 h-[3px] w-6 rounded bg-gold sm:mt-2 sm:h-1 sm:w-11" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------- 5. How to order (dark green + pattern) ---------- */
function HowToOrder() {
    return (
        <section id="how" className="bg-brand-dark bg-pattern-dark py-14 md:py-20 lg:py-[88px]">
            <div className="container-site">
                <SectionHead tone="dark" eyebrow="How To Order" title="Order in three simple steps" />
                <div className="grid grid-cols-3 gap-2 sm:gap-6">
                    {steps.map((s) => (
                        <div key={s.n} className="flex flex-col gap-1.5 rounded-xl border border-[#2D6A4C] border-t-4 border-t-gold bg-brand p-2.5 sm:gap-3 sm:rounded-[18px] sm:p-7">
                            <span className="font-head text-xl font-bold text-white sm:text-[40px]">{s.n}</span>
                            <h3 className="text-[12px] leading-tight font-bold text-gold-light sm:text-xl">{s.title}</h3>
                            <p className="text-[10.5px] leading-snug text-white sm:text-[15px]">{s.text}</p>
                        </div>
                    ))}
                </div>
                <div className="mt-10">
                    <Link to="/quote" className="btn btn-gold">Get a Quote</Link>
                </div>
            </div>
        </section>
    );
}

export default function Home() {
    return (
        <>
            <Hero />
            <Products />
            <Clients />
            <VideoSlider />
            <BrandSlider />
            <WhyUs />
            <HowToOrder />
        </>
    );
}