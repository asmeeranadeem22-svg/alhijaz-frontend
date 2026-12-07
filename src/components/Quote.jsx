import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Icon from '../components/Icon';
import CategoryDropdown from '../components/CategoryDropdown';
import { rs, qtyUnit } from '../utils/format';

export default function Quote() {
  const settings = useSelector((s) => s.site.settings);
  const categories = useSelector((s) => s.site.categories);
  const user = useSelector((s) => s.auth.user);       // login ho to naam/number khud bhar do
  const cartItems = useSelector((s) => s.cart.items); // cart wale items bhi quote mein daal sakte hain

  const empty = { name: user?.name || '', business: user?.business || '', phone: user?.phone || '', city: '', message: '' };
  const [form, setForm] = useState(empty);    // jo customer likh raha hai
  const [category, setCategory] = useState(''); // dropdown mein chuni hui category (slug)
  const [find, setFind] = useState('');         // product list mein search
  const [picked, setPicked] = useState({});     // chune hue products: { id: { ...item, qty } }
  const [errors, setErrors] = useState({});     // ghaltiyon ke paigham
  const [sent, setSent] = useState(false);      // form bhej diya ya nahi

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Chuni hui category aur us ke products (search ke saath)
  const current = categories.find((c) => c.slug === category);
  const q = find.trim().toLowerCase();
  const products = current
    ? current.items.filter((it) => !q || [it.name, it.code, it.size].some((v) => (v || '').toLowerCase().includes(q)))
    : [];

  // Product ko chuno / hatao (checkbox)
  function toggle(it) {
    const next = { ...picked };
    if (next[it.id]) delete next[it.id];
    else next[it.id] = { ...it, unit: it.unit || current.unit, category: current.name, qty: 1 };
    setPicked(next);
  }

  // Chune hue product ki qty badlo
  function setPickedQty(id, qty) {
    setPicked({ ...picked, [id]: { ...picked[id], qty: Math.max(1, qty || 1) } });
  }

  // Cart ke saare items quote mein daal do
  function addCart() {
    const next = { ...picked };
    cartItems.forEach((l) => { next[l.id] = { ...l }; });
    setPicked(next);
  }

  const list = Object.values(picked);

  // Zaroori khaane check karo
  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = 'Please enter your name';
    if (!/^03\d{9}$/.test(form.phone.replace(/[\s-]/g, ''))) err.phone = 'Please enter a valid mobile number (03XXXXXXXXX)';
    if (!list.length && !form.message.trim()) err.products = 'Fill your requirements or select products';
    return err;
  };

  const submit = (e) => {
    e.preventDefault(); // page reload na ho
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length) return;

    // Abhi backend nahi hai, is liye quote WhatsApp par bhejte hain.
    // Laravel ke baad yahan API call aayegi.
    const lines = list.map((l, i) =>
      `${i + 1}. ${l.name}${l.code ? ` (${l.code})` : ''} – ${l.qty} ${qtyUnit(l)}${l.qty > 1 ? 's' : ''}`
    );
    const text =
      `*Quote Request – Al Hijaz Packages*\n` +
      `Name: ${form.name}\n` +
      (form.business ? `Business: ${form.business}\n` : '') +
      `Phone: ${form.phone}\n` +
      (form.city ? `City: ${form.city}\n` : '') +
      (lines.length ? `\n*Products:*\n${lines.join('\n')}\n` : '') +
      (form.message ? `\nDetails: ${form.message}` : '');

    window.open(`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
    setSent(true);
    setPicked({});
    setForm({ ...empty, name: form.name, business: form.business, phone: form.phone });
  };

  // Har khaane ka ek jaisa design
  const input = (name) =>
    `w-full rounded-xl border-[1.5px] bg-white px-4 py-3 text-ink outline-none transition focus:border-brand ${
      errors[name] ? 'border-red-400' : 'border-line-strong'
    }`;

  return (
    <>
      {/* Green banner */}
      <section className="bg-brand bg-pattern text-white">
        <div className="container-site py-14">
          <p className="mb-3 text-sm text-mint">
            <Link to="/" className="hover:text-gold-light">Home</Link> / <span className="text-gold-light">Get a Quote</span>
          </p>
          <h1 className="text-4xl font-bold md:text-5xl">Get a Quote</h1>
          <p className="mt-3 max-w-xl text-lg text-mint">
            Tell us what you need. We will reply with our best rates, usually within a few hours.
          </p>
        </div>
      </section>

      <section className="bg-cream bg-pattern-light py-16">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* Form */}
          <form onSubmit={submit} noValidate className="rounded-3xl bg-white p-6 shadow-[0_14px_34px_rgba(19,74,49,0.12)] md:p-9">
            <h2 className="mb-6 text-2xl font-bold text-brand-dark">Your requirements</h2>

            {sent && (
              <div className="mb-6 flex items-center gap-3 rounded-xl bg-mint p-4 text-brand-dark">
                <Icon name="check" size={20} strokeWidth={2.5} />
                <span>Thank you! Your quote has been sent via WhatsApp.</span>
              </div>
            )}

            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Your name *" error={errors.name}>
                <input name="name" value={form.name} onChange={change} className={input('name')} placeholder="Ali Khan" />
              </Field>
              <Field label="Business name">
                <input name="business" value={form.business} onChange={change} className={input('business')} placeholder="Khan Restaurant" />
              </Field>
              <Field label="Mobile number *" error={errors.phone}>
                <input name="phone" value={form.phone} onChange={change} className={input('phone')} placeholder="03XXXXXXXXX" inputMode="tel" />
              </Field>
              <Field label="City">
                <input name="city" value={form.city} onChange={change} className={input('city')} placeholder="Lahore" />
              </Field>
            </div>

            {/* ===== Products chunein ===== */}
            <div className="mt-6 rounded-2xl border-[1.5px] border-line bg-cream/60 p-4 md:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-brand-dark">Choose products *</h3>
                {cartItems.length > 0 && (
                  <button type="button" onClick={addCart} className="text-sm font-semibold text-brand hover:text-gold-dark">
                    + Add my cart items ({cartItems.length})
                  </button>
                )}
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <CategoryDropdown categories={categories} value={category}
                  onChange={(slug) => { setCategory(slug); setFind(''); }} />
                {current && (
                  <input type="search" value={find} onChange={(e) => setFind(e.target.value)}
                    placeholder={`Search in ${current.name}...`} className={`${input('find')} h-[52px]`} />
                )}
              </div>

              {/* Category ke products: click kar ke chunein */}
              {current && (
                <div className="mt-3 overflow-hidden rounded-2xl border-[1.5px] border-brand/30 bg-white shadow-[0_8px_20px_rgba(19,74,49,0.08)]">
                  {/* Upar ki green patti: naam + band karne ka button */}
                  <div className="flex items-center justify-between gap-3 bg-brand px-4 py-2.5 text-white">
                    <p className="text-sm">
                      <b className="text-gold-light">{current.name}</b> · {products.length} products
                    </p>
                    <button type="button" onClick={() => { setCategory(''); setFind(''); }}
                      className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-sm font-semibold hover:bg-white/25">
                      <Icon name="close" size={14} /> Close Menu
                    </button>
                  </div>

                  <div className="max-h-80 overflow-y-auto">
                    {products.length === 0 && <p className="p-5 text-center text-sm text-muted">Koi product nahi mila.</p>}
                    {products.map((it) => {
                      const on = !!picked[it.id];
                      return (
                        <button type="button" key={it.id} onClick={() => toggle(it)} aria-pressed={on}
                          className={`flex w-full items-center gap-3 border-b border-line px-3 py-2.5 text-left transition-colors last:border-b-0 ${on ? 'bg-mint/60' : 'hover:bg-cream'}`}>
                          <span className="h-11 w-14 shrink-0 overflow-hidden rounded-lg bg-cream">
                            {it.image && <img src={it.image} alt="" className="h-full w-full object-cover" />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[15px] leading-snug font-semibold text-ink">{it.name}</span>
                            <span className="block text-xs text-muted">
                              {[it.code, it.size, it.pack > 0 && `${it.pack.toLocaleString('en-PK')}/carton`].filter(Boolean).join(' · ')}
                            </span>
                          </span>
                          <span className="hidden shrink-0 text-sm font-bold text-gold-dark sm:block">
                            {it.price != null ? rs(it.price) : 'Call'}
                          </span>
                          {/* Add / Added ka chhota button */}
                          <span className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold ${on ? 'bg-brand text-white' : 'border-[1.5px] border-brand text-brand'}`}>
                            <Icon name={on ? 'check' : 'cart'} size={13} strokeWidth={2.5} />
                            {on ? 'Added' : 'Add'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Chune hue products: qty badlein ya hatayein */}
              {list.length > 0 && (
                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-sm font-bold text-brand-dark">Selected products ({list.length})</p>
                    <button type="button" onClick={() => setPicked({})} className="text-sm font-semibold text-red-500 hover:underline">
                      Remove all
                    </button>
                  </div>
                  <ul className="flex flex-col gap-2">
                    {list.map((l) => (
                      <li key={l.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5 shadow-sm sm:flex-nowrap">
                        <span className="h-10 w-12 shrink-0 overflow-hidden rounded-lg bg-cream">
                          {l.image && <img src={l.image} alt="" className="h-full w-full object-cover" />}
                        </span>
                        <span className="min-w-0 flex-1 text-sm">
                          <b className="block leading-snug text-ink">{l.name}</b>
                          <span className="text-xs text-gold-dark">{l.category}</span>
                        </span>

                        {/* Qty: − 1 + */}
                        <div className="flex h-9 items-center rounded-lg border-[1.5px] border-line-strong">
                          <button type="button" onClick={() => setPickedQty(l.id, l.qty - 1)} aria-label="Kam karein"
                            className="h-full w-8 font-bold text-brand hover:bg-cream">−</button>
                          <input type="number" min="1" value={l.qty} onChange={(e) => setPickedQty(l.id, parseInt(e.target.value))}
                            aria-label={`Quantity of ${l.name}`}
                            className="h-full w-11 border-x border-line text-center text-sm font-semibold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none" />
                          <button type="button" onClick={() => setPickedQty(l.id, l.qty + 1)} aria-label="Zyada karein"
                            className="h-full w-8 font-bold text-brand hover:bg-cream">+</button>
                        </div>
                        <span className="w-14 text-xs text-muted">{qtyUnit(l)}s</span>

                        {/* Hatao */}
                        <button type="button" onClick={() => toggle(l)} aria-label={`Remove ${l.name}`}
                          className="flex h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold text-red-500 hover:bg-red-50">
                          <Icon name="close" size={14} /> Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {errors.products && <p className="mt-3 text-sm text-red-500">{errors.products}</p>}
            </div>

            <Field label="Details" className="mt-5">
              <textarea name="message" value={form.message} onChange={change} rows={4} className={input('message')}
                placeholder="Item names, sizes, delivery date…" />
            </Field>

            <button type="submit" className="btn btn-green mt-7 w-full md:w-auto">
              Send Quote Request
            </button>
          </form>

          {/* Right side: contact */}
          <aside className="flex flex-col gap-5">
            <div className="rounded-3xl bg-brand-dark bg-pattern-dark p-7 text-white">
              <h3 className="mb-5 text-xl font-bold text-gold-light">Prefer to call?</h3>
              <ContactRow icon="phone" label="PTCL" value={settings.phone} href={`tel:${settings.phone.replace(/-/g, '')}`} />
              <ContactRow icon="mobile" label="Mobile / WhatsApp" value={settings.mobile} href={`tel:${settings.mobile.replace(/-/g, '')}`} />
              <ContactRow icon="clock" label="Timing" value={settings.hours} />
              <ContactRow icon="pin" label="Address" value={settings.address} />
            </div>
            <div className="rounded-3xl border-[1.5px] border-gold bg-white p-7">
              <h3 className="mb-2 text-lg font-bold text-brand-dark">Want our full price list?</h3>
              <p className="mb-4 text-[15px] text-muted">Browse all categories with rates and carton sizes.</p>
              <Link to="/#products" className="btn btn-gold">View Products</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

// Label + khaana + ghalti ka paigham
function Field({ label, error, children, className = '' }) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-sm font-semibold text-brand-dark">{label}</span>
      {children}
      {error && <span className="text-sm text-red-500">{error}</span>}
    </label>
  );
}

function ContactRow({ icon, label, value, href }) {
  const body = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-gold-light">
        <Icon name={icon} size={20} />
      </span>
      <span className="flex flex-col">
        <small className="text-xs text-mint">{label}</small>
        <b className="font-semibold">{value}</b>
      </span>
    </>
  );
  return href ? (
    <a href={href} className="mb-4 flex items-center gap-3 hover:text-gold-light">{body}</a>
  ) : (
    <div className="mb-4 flex items-center gap-3">{body}</div>
  );
}