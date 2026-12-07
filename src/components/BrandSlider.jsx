import { manufacturers } from '../data/content';

// Ek logo: tasveer ho to tasveer, warna company ka naam
function Brand({ brand }) {
  return (
    <div className="mx-5 flex h-[64px] w-[120px] shrink-0 items-center justify-center sm:mx-10 sm:h-[110px] sm:w-[190px] md:mx-14">
      {brand.logo ? (
        <img src={brand.logo} alt={brand.name} className="max-h-full max-w-full object-contain" />
      ) : (
        <span className="text-center font-head text-base leading-tight font-bold text-brand sm:text-2xl">{brand.name}</span>
      )}
    </div>
  );
}

// Ek chalti hui line. reverse = ulti taraf chale
function Row({ items, reverse = false }) {
  // Line itni lambi ho ke badi screen bhi bhar jaye: kam az kam 8 logo
  let set = [...items];
  while (set.length < 8) set = [...set, ...items];

  return (
    <div className="flex overflow-hidden">
      {/* set do dafa: pehla khatam ho to doosra wahi jagah le leta hai, is liye jhatka nahi lagta */}
      <div
        className={`flex w-max animate-marquee group-hover:[animation-play-state:paused] ${
          reverse ? '[animation-direction:reverse]' : ''
        }`}
      >
        {[...set, ...set].map((b, i) => (
          <Brand key={i} brand={b} />
        ))}
      </div>
    </div>
  );
}

export default function BrandSlider() {
  // List ko do hisson mein baanto: aadhi upar wali line, aadhi neeche wali
  const half = Math.ceil(manufacturers.length / 2);
  const top = manufacturers.slice(0, half);
  const bottom = manufacturers.slice(half);

  return (
    <section className="border-t border-line bg-white py-12 sm:py-16 lg:py-20">
      <div className="container-site mb-6 sm:mb-10">
        <p className="mb-2 text-[11px] font-semibold tracking-[2px] text-gold-dark uppercase sm:text-[13px]">Our Partners</p>
        <h2 className="text-[22px] font-bold text-ink sm:text-3xl md:text-[40px]">Brands we distribute</h2>
      </div>

      {/* group: mouse kisi bhi line par aaye to dono ruk jayen */}
      <div className="group flex flex-col gap-4 sm:gap-8">
        <Row items={top} />
        <Row items={bottom} reverse />
      </div>
    </section>
  );
}