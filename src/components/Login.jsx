import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, logout } from '../store/authSlice';

// ============================================
// NOTE: Abhi backend nahi hai, is liye accounts sirf is browser (localStorage) mein save hote hain.
// Password ko seedha save nahi karte, us ka "hash" (khufiya code) save karte hain.
// Laravel lagne ke baad ye sab server par hoga (asal security wahan hogi).
// ============================================
const USERS_KEY = 'alhijaz_users';

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || {}; } catch { return {}; }
}

// Password ko SHA-256 hash mein badlo
async function hash(text) {
  const bytes = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const cleanPhone = (p) => p.replace(/[\s-]/g, '');
const validPhone = (p) => /^03\d{9}$/.test(cleanPhone(p));

// Chhote icons
const I = {
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2',
  lock: 'M6 10V7a6 6 0 0112 0v3M5 10h14v11H5zM12 14v3',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',
  shop: 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z',
  eyeOff: 'M3 3l18 18M10.6 5.1A10 10 0 0112 5c6.5 0 10 7 10 7a17 17 0 01-3.2 4M6.6 6.6A17 17 0 002 12s3.5 7 10 7a10 10 0 005.4-1.6M9.9 9.9a3 3 0 004.2 4.2',
  check: 'M5 12l5 5L20 7',
};
function Svg({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={I[name]} />
    </svg>
  );
}

// Icon ke saath input khaana
function Input({ icon, label, error, right, ...props }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-semibold text-brand-dark">{label}</span>
      <span className={`flex h-12 items-center gap-2 rounded-xl border-[1.5px] bg-white px-3.5 transition focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/10 ${error ? 'border-red-400' : 'border-line-strong'}`}>
        <span className="text-gold-dark"><Svg name={icon} /></span>
        <input {...props} className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted/70" />
        {right}
      </span>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </label>
  );
}

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((s) => s.auth.user);
  const whatsapp = useSelector((s) => s.site.settings.whatsapp);
  const backTo = location.state?.from || '/';

  const [tab, setTab] = useState('login'); // 'login' ya 'signup'
  const [form, setForm] = useState({ name: '', business: '', phone: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const switchTab = (t) => { setTab(t); setErrors({}); };

  async function submit(e) {
    e.preventDefault();
    const err = {};
    const phone = cleanPhone(form.phone);
    const users = getUsers();

    if (!validPhone(phone)) err.phone = 'Please enter a valid mobile number (03XXXXXXXXX)';
    if (form.password.length < 6) err.password = 'Password must be at least 6 characters';

    if (tab === 'signup') {
      if (!form.name.trim()) err.name = 'Please enter your name';
      if (form.confirm !== form.password) err.confirm = 'Passwords do not match';
      if (!err.phone && users[phone]) err.phone = 'An account with this number already exists. Please log in.';
    } else if (!err.phone && !users[phone]) {
      err.phone = 'No account found with this number. Please sign up first.';
    }
    setErrors(err);
    if (Object.keys(err).length) return;

    setBusy(true);
    const passHash = await hash(form.password);

    if (tab === 'signup') {
      const account = { name: form.name.trim(), business: form.business.trim(), phone };
      localStorage.setItem(USERS_KEY, JSON.stringify({ ...users, [phone]: { ...account, passHash } }));
      dispatch(login(account));
    } else {
      const saved = users[phone];
      if (saved.passHash !== passHash) {
        setErrors({ password: 'Incorrect password' });
        setBusy(false);
        return;
      }
      dispatch(login({ name: saved.name, business: saved.business, phone }));
    }
    setBusy(false);
    navigate(backTo);
  }

  // Pehle se login ho to account card dikhao
  if (user) {
    return (
      <section className="bg-cream bg-pattern-light py-12 sm:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-md rounded-3xl bg-white p-8 text-center shadow-[0_14px_34px_rgba(19,74,49,0.12)]">
            <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand font-head text-2xl font-bold text-gold-light">
              {user.name[0].toUpperCase()}
            </span>
            <h1 className="text-xl font-bold text-brand-dark sm:text-2xl">Welcome back, {user.name}</h1>
            <p className="mt-1 text-sm text-muted">{user.business || 'Customer'} · {user.phone}</p>
            <div className="mt-6 flex flex-col gap-3">
              <Link to="/cart" className="btn btn-green">My Cart</Link>
              <Link to="/quote" className="btn btn-gold">Get a Quote</Link>
              <button type="button" onClick={() => dispatch(logout())} className="btn border-red-200 text-red-500 hover:bg-red-50">
                Logout
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const eyeBtn = (
    <button type="button" onClick={() => setShowPass(!showPass)} aria-label={showPass ? 'Hide password' : 'Show password'}
      className="text-muted hover:text-brand">
      <Svg name={showPass ? 'eyeOff' : 'eye'} />
    </button>
  );

  return (
    <section className="bg-cream bg-pattern-light py-8 sm:py-16 lg:py-20">
      <div className="container-site">
        <div className="mx-auto grid max-w-4xl grid-cols-1 overflow-hidden rounded-3xl bg-white shadow-[0_14px_34px_rgba(19,74,49,0.14)] md:grid-cols-2">

          {/* ===== Baayen: Al Hijaz logo panel ===== */}
          <div className="relative flex min-w-0 flex-col items-center justify-center gap-4 overflow-hidden bg-brand bg-pattern px-6 py-8 text-center text-white md:py-12">
            <div aria-hidden="true" className="absolute -top-16 -right-16 h-48 w-48 rounded-full border-[30px] border-brand-deco" />
            <div className="relative h-28 w-28 overflow-hidden rounded-full border-[6px] border-gold bg-cream shadow-[0_0_0_10px_var(--color-brand-mid)] md:h-40 md:w-40">
              <img src="/images/logo.jpeg" alt="Al Hijaz Packages" className="h-full w-full scale-110 object-contain p-2" />
            </div>
            <div className="relative">
              <h1 className="text-2xl font-bold md:text-3xl">
                {tab === 'login' ? 'Welcome back!' : 'Create your account'}
              </h1>
              <p className="mt-2 text-sm text-mint md:text-base">
                Authorised traders &amp; distributor of disposable packaging since 2009.
              </p>
            </div>
            <ul className="relative hidden flex-col gap-2.5 text-left text-sm text-mint md:flex">
              {['Your details are filled in automatically', 'Your cart is saved for next time', 'Send quotes and orders faster'].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold text-brand-dark"><Svg name="check" size={12} /></span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* ===== Daayen: form ===== */}
          <div className="min-w-0 p-5 sm:p-8 md:p-10">
            {/* Tabs */}
            <div className="mb-6 grid grid-cols-2 rounded-full bg-cream p-1">
              {[['login', 'Login'], ['signup', 'Sign Up']].map(([key, label]) => (
                <button key={key} type="button" onClick={() => switchTab(key)}
                  className={`rounded-full py-2.5 text-sm font-bold transition ${tab === key ? 'bg-brand text-white shadow' : 'text-brand-dark hover:text-brand'}`}>
                  {label}
                </button>
              ))}
            </div>

            <form onSubmit={submit} noValidate className="flex flex-col gap-4">
              {tab === 'signup' && (
                <>
                  <Input icon="user" label="Full name *" name="name" value={form.name} onChange={change} placeholder="Ali Khan" error={errors.name} autoComplete="name" />
                  <Input icon="shop" label="Business name" name="business" value={form.business} onChange={change} placeholder="Khan Restaurant" autoComplete="organization" />
                </>
              )}

              <Input icon="phone" label="Mobile number *" name="phone" value={form.phone} onChange={change}
                placeholder="03XXXXXXXXX" inputMode="tel" autoComplete="tel" error={errors.phone} />

              <Input icon="lock" label="Password *" name="password" type={showPass ? 'text' : 'password'} value={form.password} onChange={change}
                placeholder={tab === 'signup' ? 'At least 6 characters' : 'Enter your password'}
                autoComplete={tab === 'signup' ? 'new-password' : 'current-password'} error={errors.password} right={eyeBtn} />

              {tab === 'signup' && (
                <Input icon="lock" label="Confirm password *" name="confirm" type={showPass ? 'text' : 'password'} value={form.confirm} onChange={change}
                  placeholder="Type password again" autoComplete="new-password" error={errors.confirm} />
              )}

              {tab === 'login' && (
                <div className="flex justify-end">
                  <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent('Assalam o Alaikum, I forgot my Al Hijaz Packages website password. My number is: ')}`}
                    target="_blank" rel="noreferrer" className="text-sm font-semibold text-brand hover:text-gold-dark">
                    Forgot password?
                  </a>
                </div>
              )}

              <button type="submit" disabled={busy} className="btn btn-green mt-1 w-full">
                {busy ? 'Please wait…' : tab === 'login' ? 'Login' : 'Create Account'}
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-muted">
              {tab === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button type="button" onClick={() => switchTab(tab === 'login' ? 'signup' : 'login')} className="font-bold text-brand hover:text-gold-dark">
                {tab === 'login' ? 'Sign up' : 'Login'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}