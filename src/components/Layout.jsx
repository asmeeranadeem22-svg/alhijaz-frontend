import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import BottomNav from './BottomNav';

export default function Layout() {
  const { pathname, hash } = useLocation();

  // Menu ka link dabane par us section tak scroll karo (/#products → Products)
  useEffect(() => {
    if (hash) {
      const section = document.getElementById(hash.slice(1));
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      {/* Mobile: neeche ki patti, aur us ke liye khaali jagah */}
      <BottomNav />
      <div className="h-16 sm:hidden" />
    </>
  );
}