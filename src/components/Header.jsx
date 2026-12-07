import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaInstagram, FaYoutube, FaFacebookF, FaWhatsapp, FaTiktok } from 'react-icons/fa';
import Logo from './Logo';
import Icon from './Icon';
import SearchBox from './SearchBox';
import { socials } from '../data/content';
import { logout } from '../store/authSlice';

// Menu ke links
// more: true wale links computer par "More ▾" ke andar jaate hain (mobile menu mein sab dikhte hain)
// Naya link add karna ho to yahan ek line likhein
const links = [
  { to: '/', label: 'Home' },
  { to: '/#products', label: 'Products' },
  { to: '/#work', label: 'How We Work' },
  { to: '/#why', label: 'Why Choose Us' },
  { to: '/#contact', label: 'Contact' },
  { to: '/catalogue', label: 'Catalogue', more: true },
  { to: '/#dealer', label: 'Become a Dealer', more: true },
];
const mainLinks = links.filter((l) => !l.more);
const moreLinks = links.filter((l) => l.more);

// Har social account ka asli icon
const socialIcons = {
  Instagram: FaInstagram,
  YouTube: FaYoutube,
  Facebook: FaFacebookF,
  WhatsApp: FaWhatsapp,
  TikTok: FaTiktok,
};

// Gol icon buttons ka design (brown outline)
const iconBtn = 'relative flex h-[42px] w-[42px] shrink-0 sm:h-[46px] sm:w-[46px] items-center justify-center rounded-full border-[1.5px] border-gold-dark text-brand hover:bg-cream';

// Top bar, navbar aur search patti ki ek jaisi chaurai
const wide = 'mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-5 xl:px-10';

export default function Header() {
  const settings = useSelector((state) => state.site.settings);
  const cartCount = useSelector((state) => state.cart.items.reduce((sum, l) => sum + l.qty, 0)); // cart mein kul kitne (har Add par barhega)
  const user = useSelector((state) => state.auth.user); // kaun login hai (null = koi nahi)
  const dispatch = useDispatch();
  const [userMenu, setUserMenu] = useState(false); // user ka chhota menu
  const [open, setOpen] = useState(false); // mobile menu
  const [moreOpen, setMoreOpen] = useState(false); // "More" dropdown
  const [showSearch, setShowSearch] = useState(false); // search patti
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();

  // Kaunsa menu link green ho
  function isActive(to) {
    if (to === '/') return pathname === '/' && !hash;
    const [path, section] = to.split('#');
    return pathname === path && hash === `#${section}`;
  }


  return (
    <>
      {/* ===== Top bar: numbers + social icons ===== */}
      <div className="bg-brand-dark text-[13px] text-mint">
        <div className={`${wide} flex flex-wrap items-center justify-center gap-x-5 gap-y-2 py-2 sm:justify-between`}>
          {/* Baayen: numbers */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <a href={`tel:${settings.phone}`} className="flex items-center gap-2 hover:text-gold-light">
              <Icon name="phone" size={15} />
              PTCL: {settings.phone}
            </a>
            <a href={`tel:${settings.mobile}`} className="flex items-center gap-2 hover:text-gold-light">
              <Icon name="mobile" size={15} />
              Mobile: {settings.mobile}
            </a>
            <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${settings.email}`}
              target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-gold-light">
              <Icon name="mail" size={15} />
              {settings.email}
            </a>
          </div>

          {/* Daayen: colorful social icons */}
          <div className="flex items-center gap-2">
            {socials.map((s) => {
              const SocialIcon = socialIcons[s.name];
              return (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-white shadow-sm ring-2 ring-white/20 transition-transform hover:-translate-y-0.5 hover:scale-110 ${s.bg}`}>
                  <SocialIcon size={16} />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* ===== Navbar ===== */}
      <header className="sticky top-0 z-50 border-b-[3px] border-gold bg-white shadow-md">
        <div className={`${wide} relative flex items-center justify-between gap-2 py-3 sm:gap-4`}>
          {/* Logo – baayen */}
          <Link to="/" onClick={() => setOpen(false)} className="shrink-0">
            <Logo />
          </Link>

          {/* Menu – beech mein */}
          <nav
            className={`${open ? 'flex' : 'hidden'} absolute inset-x-4 top-full mt-2 flex-col gap-1 rounded-2xl border-[1.5px] border-gold-dark bg-cream p-1.5 shadow-lg xl:static xl:mt-0 xl:flex xl:flex-row xl:items-center xl:rounded-full xl:shadow-none`}
          >
            {/* Mobile: saare links. Computer: sirf main links */}
            {links.map((link) => (
              <Link key={link.to} to={link.to} onClick={() => setOpen(false)}
                className={`${link.more ? 'xl:hidden' : ''} whitespace-nowrap rounded-full px-4 py-2.5 text-[15px] transition-colors duration-300 xl:px-3 xl:text-[14px] 2xl:px-4 2xl:text-[15px] ${
                  isActive(link.to) ? 'bg-brand font-semibold text-white' : 'text-ink hover:bg-white hover:text-brand'
                }`}>
                {link.label}
              </Link>
            ))}

            {/* Computer: "More ▾" dropdown */}
            {moreLinks.length > 0 && (
              <div className="relative hidden xl:block" onMouseLeave={() => setMoreOpen(false)}>
                <button type="button" onClick={() => setMoreOpen(!moreOpen)} onMouseEnter={() => setMoreOpen(true)}
                  aria-expanded={moreOpen} aria-haspopup="true"
                  className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2.5 text-[14px] transition-colors 2xl:px-4 2xl:text-[15px] ${
                    moreLinks.some((l) => isActive(l.to)) ? 'bg-brand font-semibold text-white' : 'text-ink hover:bg-white hover:text-brand'
                  }`}>
                  More
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                    className={`transition-transform ${moreOpen ? 'rotate-180' : ''}`}><path d="M6 9l6 6 6-6" /></svg>
                </button>
                {moreOpen && (
                  <div className="absolute top-full right-0 z-50 pt-2">
                    <div className="w-52 overflow-hidden rounded-2xl border-[1.5px] border-gold-dark bg-white p-1.5 shadow-xl">
                      {moreLinks.map((link) => (
                        <Link key={link.to} to={link.to} onClick={() => setMoreOpen(false)}
                          className={`block rounded-xl px-4 py-2.5 text-[15px] ${isActive(link.to) ? 'bg-brand font-semibold text-white' : 'text-ink hover:bg-cream hover:text-brand'}`}>
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Sirf mobile menu mein: Get a Quote + Login / Logout */}
            <div className="mt-1 flex flex-col gap-2 border-t border-line p-2 pt-3 sm:hidden">
              <Link to="/quote" onClick={() => setOpen(false)} className="btn btn-gold w-full rounded-full">
                Get a Quote
              </Link>
              {user ? (
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-white px-3 py-2">
                  <span className="flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-head font-bold text-gold-light">
                      {user.name[0].toUpperCase()}
                    </span>
                    <span className="text-sm font-semibold text-brand-dark">{user.name}</span>
                  </span>
                  <button type="button" onClick={() => { dispatch(logout()); setOpen(false); navigate('/'); }}
                    className="text-sm font-semibold text-red-500">Logout</button>
                </div>
              ) : (
                <Link to="/login" state={{ from: pathname }} onClick={() => setOpen(false)}
                  className="btn w-full rounded-full border-brand text-brand">
                  <Icon name="user" size={18} /> Login
                </Link>
              )}
            </div>
          </nav>

          {/* Buttons – daayen */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Search */}
            <button type="button" onClick={() => setShowSearch(!showSearch)}
              aria-label="Search" aria-expanded={showSearch}
              className={`${iconBtn} ${showSearch ? 'bg-brand text-white hover:bg-brand' : ''}`}>
              <Icon name={showSearch ? 'close' : 'search'} size={20} />
            </button>

            {/* Cart */}
            <Link to="/cart" aria-label={`Cart, ${cartCount} items`} className={iconBtn}>
              <Icon name="cart" size={20} />
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-bold text-on-gold">
                {cartCount}
              </span>
            </Link>

            {/* Login / User menu */}
            {user ? (
              <div className="relative hidden sm:block">
                <button type="button" onClick={() => setUserMenu(!userMenu)} aria-label="Account" aria-expanded={userMenu}
                  className={`${iconBtn} bg-brand font-head text-lg font-bold text-gold-light hover:bg-brand-dark`}>
                  {user.name[0].toUpperCase()}
                </button>
                {userMenu && (
                  <div className="absolute right-0 top-full mt-3 w-60 overflow-hidden rounded-2xl border-[1.5px] border-gold-dark bg-white shadow-xl">
                    <div className="bg-cream px-4 py-3">
                      <p className="font-bold text-brand-dark">{user.name}</p>
                      <p className="text-sm text-muted">{user.phone}</p>
                    </div>
                    <Link to="/cart" onClick={() => setUserMenu(false)} className="flex items-center gap-3 px-4 py-3 text-ink hover:bg-cream">
                      <Icon name="cart" size={18} /> My Cart ({cartCount})
                    </Link>
                    <Link to="/quote" onClick={() => setUserMenu(false)} className="flex items-center gap-3 px-4 py-3 text-ink hover:bg-cream">
                      <Icon name="mail" size={18} /> Get a Quote
                    </Link>
                    <button type="button" onClick={() => { dispatch(logout()); setUserMenu(false); navigate('/'); }}
                      className="flex w-full items-center gap-3 border-t border-line px-4 py-3 text-red-500 hover:bg-red-50">
                      <Icon name="close" size={18} /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" state={{ from: pathname }} aria-label="Login" className={`${iconBtn} hidden sm:flex`}>
                <Icon name="user" size={20} />
              </Link>
            )}

            {/* Get a Quote */}
            <Link to="/quote" onClick={() => setOpen(false)}
              className="btn btn-gold hidden rounded-full py-2.5 pr-3 pl-5 text-[15px] font-bold whitespace-nowrap sm:inline-flex">
              <span>Get a Quote</span>
              <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-brand text-white">
                <Icon name="arrow" size={14} />
              </span>
            </Link>

            {/* Mobile menu button */}
            <button type="button" onClick={() => setOpen(!open)}
              aria-label="Menu" aria-expanded={open}
              className={`${iconBtn} xl:hidden`}>
              <Icon name={open ? 'close' : 'menu'} size={22} />
            </button>
          </div>
        </div>

        {/* ===== Search patti ===== */}
        {showSearch && (
          <div className="border-t border-line bg-cream bg-pattern-light">
            <div className={`${wide} py-3 sm:py-4`}>
              <SearchBox onDone={() => { setShowSearch(false); setOpen(false); }} />
            </div>
          </div>
        )}
      </header>
    </>
  );
}