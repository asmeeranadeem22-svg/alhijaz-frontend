import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaInstagram, FaYoutube, FaFacebookF, FaWhatsapp, FaTiktok } from 'react-icons/fa';
import Logo from './Logo';
import Icon from './Icon';
import { socials } from '../data/content';

// Har social account ka asli icon
const socialIcons = {
  Instagram: FaInstagram,
  YouTube: FaYoutube,
  Facebook: FaFacebookF,
  WhatsApp: FaWhatsapp,
  TikTok: FaTiktok,
};

// Footer ke links
const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/#products', label: 'Products' },
  { to: '/#dealer', label: 'Become a Dealer' },
  { to: '/#why', label: 'Why Choose Us' },
  { to: '/#work', label: 'How We Work' },
  { to: '/quote', label: 'Get a Quote' },
];

// Header jaisi chaurai
const wide = 'mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10';

// Har column ki heading (neeche chhoti gold line ke saath)
function ColTitle({ children }) {
  return (
    <h3 className="mb-3 text-[15px] font-bold text-brand-dark sm:mb-5 sm:text-lg">
      {children}
      <span className="mt-1.5 block h-[3px] w-8 rounded bg-gold sm:mt-2 sm:w-10" />
    </h3>
  );
}

export default function Footer() {
  const s = useSelector((state) => state.site.settings);
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="border-t-4 border-gold bg-white">
      {/* ===== 4 columns ===== */}
      <div className={`${wide} grid grid-cols-2 gap-x-4 gap-y-7 py-8 sm:gap-10 sm:py-16 lg:grid-cols-4`}>

        {/* 1. Logo + intro + social */}
        <div className="col-span-2 flex flex-col gap-3 sm:col-span-1 sm:gap-5">
          <Logo />
          <p className="text-[13px] leading-relaxed text-muted sm:text-[15px]">
            Authorised traders and distributor of quality disposable and customized items, serving businesses since {s.since}.
          </p>
          <div className="flex items-center gap-2">
            {socials.map((item) => {
              const SocialIcon = socialIcons[item.name];
              return (
                <a key={item.name} href={item.url} target="_blank" rel="noreferrer" aria-label={item.name}
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-white shadow-sm sm:h-9 sm:w-9 transition-transform hover:-translate-y-0.5 hover:scale-110 ${item.bg}`}>
                  <SocialIcon size={17} />
                </a>
              );
            })}
          </div>
        </div>

        {/* 2. Quick links */}
        <div>
          <ColTitle>Quick Links</ColTitle>
          <ul className="flex flex-col gap-2 sm:gap-3">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="group flex items-center gap-2 text-[13px] text-ink hover:text-brand sm:text-[15px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold transition-transform group-hover:scale-150" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Contact */}
        {/* Mobile par ye sab se neeche (order-1), taake Quick Links aur Office saath saath hon */}
        <div className="order-1 col-span-2 sm:order-none sm:col-span-1">
          <ColTitle>Contact Us</ColTitle>
          <ul className="grid grid-cols-2 gap-3 text-[13px] sm:flex sm:flex-col sm:gap-4 sm:text-[15px]">
            <li>
              <a href={`tel:${s.phone}`} className="flex items-center gap-2 text-ink hover:text-brand sm:gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10 bg-cream text-brand"><Icon name="phone" size={16} /></span>
                <span><small className="block text-xs text-muted">PTCL</small>{s.phone}</span>
              </a>
            </li>
            <li>
              <a href={`tel:${s.mobile}`} className="flex items-center gap-2 text-ink hover:text-brand sm:gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10 bg-cream text-brand"><Icon name="mobile" size={16} /></span>
                <span><small className="block text-xs text-muted">Mobile</small>{s.mobile}</span>
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-ink hover:text-brand sm:gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10 bg-[#25D366] text-white"><FaWhatsapp size={16} /></span>
                <span><small className="block text-xs text-muted">WhatsApp</small>{s.mobile}</span>
              </a>
            </li>
            <li className="col-span-2 sm:col-span-1">
              <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${s.email}`} target="_blank" rel="noreferrer" className="flex min-w-0 items-center gap-2 text-ink hover:text-brand sm:gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10 bg-cream text-brand"><Icon name="mail" size={16} /></span>
                <span className="min-w-0"><small className="block text-xs text-muted">Email</small><span className="block break-all">{s.email}</span></span>
              </a>
            </li>
          </ul>
        </div>

        {/* 4. Office */}
        <div>
          <ColTitle>Our Office</ColTitle>
          <ul className="flex flex-col gap-3 text-[13px] text-ink sm:gap-4 sm:text-[15px]">
            <li className="flex items-start gap-2 sm:gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10 bg-cream text-brand"><Icon name="pin" size={16} /></span>
              <span><small className="block text-xs text-muted">Address</small>{s.address}</span>
            </li>
            <li className="flex items-start gap-2 sm:gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10 bg-cream text-brand"><Icon name="clock" size={16} /></span>
              <span><small className="block text-xs text-muted">Timing</small>{s.hours}</span>
            </li>
          </ul>
          <Link to="/quote" className="btn btn-gold mt-4 hidden rounded-full sm:mt-6 sm:inline-flex">Get a Quote</Link>
        </div>
      </div>

      {/* ===== Neeche ki patti ===== */}
      <div className="border-t border-line bg-cream">
        <div className={`${wide} flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-4 text-center text-[11px] text-muted sm:justify-between sm:py-5 sm:text-sm`}>
          <span>© {year} {s.company}. All rights reserved.</span>
          <span>Since {s.since} · Authorised Traders and Distributor</span>
        </div>
      </div>
    </footer>
  );
}