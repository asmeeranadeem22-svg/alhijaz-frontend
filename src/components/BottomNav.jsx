import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Chhote icons (sirf is patti ke liye)
const paths = {
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  quote: 'M4 4h16v12H8l-4 4zM8 9h8M8 12h5',
  cart: 'M3 4h2l2.4 11h11.2L21 7H6.2M9 20a1 1 0 100-2 1 1 0 000 2zM18 20a1 1 0 100-2 1 1 0 000 2z',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',
};

function NavIcon({ name }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

// Mobile ki neeche wali patti (PriceOye / Daraz jaisi). Badi screen par chhupi rehti hai.
export default function BottomNav() {
  const { pathname, hash } = useLocation();
  const cartCount = useSelector((s) => s.cart.items.reduce((sum, l) => sum + l.qty, 0));
  const user = useSelector((s) => s.auth.user);

  const items = [
    { to: '/', label: 'Home', icon: 'home', active: pathname === '/' && hash !== '#products' },
    { to: '/#products', label: 'Categories', icon: 'grid', active: hash === '#products' || pathname.startsWith('/category') },
    { to: '/quote', label: 'Quote', icon: 'quote', active: pathname === '/quote' },
    { to: '/cart', label: 'Cart', icon: 'cart', active: pathname === '/cart', badge: cartCount },
    { to: '/login', label: user ? user.name.split(' ')[0] : 'Account', icon: 'user', active: pathname === '/login' },
  ];

  return (
    <nav aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white shadow-[0_-6px_20px_rgba(19,74,49,0.10)] sm:hidden">
      <ul className="grid grid-cols-5">
        {items.map((it) => (
          <li key={it.label}>
            <Link to={it.to}
              className={`relative flex flex-col items-center gap-0.5 pt-2 pb-2.5 text-[11px] font-medium ${
                it.active ? 'text-brand' : 'text-muted'
              }`}>
              {/* Upar chhoti hari line jab page khula ho */}
              {it.active && <span className="absolute top-0 h-[3px] w-8 rounded-b bg-brand" />}
              <span className="relative">
                <NavIcon name={it.icon} />
                {it.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-on-gold">
                    {it.badge}
                  </span>
                )}
              </span>
              <span className="max-w-full truncate px-1">{it.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}