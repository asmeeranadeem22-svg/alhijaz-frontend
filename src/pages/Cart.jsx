import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaWhatsapp } from 'react-icons/fa';
import Icon from '../components/Icon';
import { setQty, removeFromCart, clearCart } from '../store/cartSlice';
import { rs, qtyUnit, unitPrice } from '../utils/format';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);
  const user = useSelector((s) => s.auth?.user); // login wala step baad mein
  const whatsapp = useSelector((s) => s.site.settings.whatsapp);

  // Login ho to naam/number khud bhar do
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [error, setError] = useState('');

  // Total: sirf un items ka jinka rate maloom hai
  const total = items.reduce((sum, l) => sum + (unitPrice(l) ?? 0) * l.qty, 0);
  const noPrice = items.filter((l) => l.price == null).length;

  function orderOnWhatsApp() {
    if (!name.trim() || !/^03\d{9}$/.test(phone.replace(/[\s-]/g, ''))) {
      setError('write your name and a correct phone number (03XXXXXXXXX)');
      return;
    }
    setError('');

    // WhatsApp ka message: har item ek line mein
    const lines = items.map((l, i) => {
      const p = unitPrice(l);
      return `${i + 1}. ${l.name}${l.code ? ` (${l.code})` : ''} – ${l.qty} ${qtyUnit(l)}${l.qty > 1 ? 's' : ''}` +
        (p != null ? ` = ${rs(p * l.qty)}` : ' (rate on call)');
    });
    const text =
      `*New Order – Al Hijaz Packages*\n` +
      `Name: ${name}${user?.business ? ` (${user.business})` : ''}\n` +
      `Phone: ${phone}\n\n` +
      lines.join('\n') +
      `\n\n*Estimated total: ${rs(total)}*` +
      (noPrice ? `\n(${noPrice} item(s) rate on call)` : '');

    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
  }

  return (
    <>
      {/* Green banner */}
      <section className="bg-brand bg-pattern text-white">
        <div className="container-site py-12">
          <p className="mb-3 text-sm text-mint">
            <Link to="/" className="hover:text-gold-light">Home</Link> / <span className="text-gold-light">Cart</span>
          </p>
          <h1 className="text-4xl font-bold md:text-5xl">Your Cart</h1>
          <p className="mt-3 text-lg text-mint">
            {items.length ? `${items.length} product${items.length > 1 ? 's' : ''} in your cart` : 'Your cart is empty'}
          </p>
        </div>
      </section>

      <section className="bg-cream bg-pattern-light py-14">
        <div className="container-site">
          {items.length === 0 ? (
            /* Khaali cart */
            <div className="mx-auto max-w-lg rounded-3xl bg-white p-10 text-center shadow-[0_14px_34px_rgba(19,74,49,0.12)]">
              <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-cream text-gold-dark">
                <Icon name="cart" size={30} />
              </span>
              <h2 className="text-2xl font-bold text-brand-dark">Cart is empty</h2>
              <p className="mt-2 text-muted">add products to your cart.</p>
              <Link to="/#products" className="btn btn-gold mt-6">Browse Products</Link>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
              {/* Items ki list */}
              <div className="flex flex-col gap-4">
                {items.map((l) => {
                  const p = unitPrice(l);
                  const u = qtyUnit(l);
                  return (
                    <article key={l.id} className="flex flex-wrap items-center gap-4 rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(19,74,49,0.08)] sm:flex-nowrap">
                      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-cream">
                        {l.image && <img src={l.image} alt="" className="h-full w-full object-cover" />}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-gold-dark">{l.category}{l.code ? ` · ${l.code}` : ''}</p>
                        <h2 className="font-bold leading-snug text-brand-dark">{l.name}</h2>
                        <p className="text-sm text-muted">
                          {p != null ? `${rs(p)} / ${u}` : 'Rate on call'}
                          {l.pack > 0 && ` · ${l.pack.toLocaleString('en-PK')} ${l.unit}s per carton`}
                        </p>
                      </div>

                      {/* Qty */}
                      <div className="flex h-10 items-center rounded-xl border-[1.5px] border-line-strong">
                        <button type="button" onClick={() => dispatch(setQty({ id: l.id, qty: l.qty - 1 }))}
                          aria-label="Kam karein" className="h-full w-9 text-lg font-bold text-brand hover:bg-cream">−</button>
                        <span className="w-10 text-center font-semibold">{l.qty}</span>
                        <button type="button" onClick={() => dispatch(setQty({ id: l.id, qty: l.qty + 1 }))}
                          aria-label="Zyada karein" className="h-full w-9 text-lg font-bold text-brand hover:bg-cream">+</button>
                      </div>

                      <p className="w-28 text-right font-head text-lg font-bold text-gold-dark">
                        {p != null ? rs(p * l.qty) : '—'}
                      </p>

                      <button type="button" onClick={() => dispatch(removeFromCart(l.id))}
                        aria-label={`Remove ${l.name}`}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-muted hover:bg-red-50 hover:text-red-500">
                        <Icon name="close" size={18} />
                      </button>
                    </article>
                  );
                })}

                <div className="flex flex-wrap justify-between gap-3">
                  <Link to="/#products" className="font-semibold text-brand hover:text-gold-dark">← Continue shopping</Link>
                  <button type="button" onClick={() => dispatch(clearCart())} className="font-semibold text-red-500 hover:underline">
                    Clear cart
                  </button>
                </div>
              </div>

              {/* Order summary */}
              <aside className="h-fit rounded-3xl bg-white p-6 shadow-[0_14px_34px_rgba(19,74,49,0.12)] lg:sticky lg:top-28">
                <h2 className="mb-4 text-xl font-bold text-brand-dark">Order summary</h2>
                <div className="flex justify-between border-b border-line pb-4">
                  <span className="text-muted">Estimated total</span>
                  <span className="font-head text-2xl font-bold text-gold-dark">{rs(total)}</span>
                </div>
                {noPrice > 0 && (
                  <p className="mt-2 text-xs text-muted">{noPrice} item(s) ka rate call par bataya jayega.</p>
                )}

                <div className="mt-5 flex flex-col gap-3">
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name"
                    className="h-12 rounded-xl border-[1.5px] border-line-strong px-4 outline-none focus:border-brand" />
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XXXXXXXXX" inputMode="tel"
                    className="h-12 rounded-xl border-[1.5px] border-line-strong px-4 outline-none focus:border-brand" />
                  {error && <p className="text-sm text-red-500">{error}</p>}
                </div>

                <button type="button" onClick={orderOnWhatsApp}
                  className="btn mt-5 w-full bg-[#25D366] text-white hover:bg-[#1DA851]">
                  <FaWhatsapp size={20} /> Order on WhatsApp
                </button>
                <Link to="/quote" className="btn btn-gold mt-3 w-full">Ask for a Quote instead</Link>
                <p className="mt-4 text-xs text-muted">
                  By clicking “Order on WhatsApp”, you agree to share your name, phone number and order details with Al Hijaz Packages via WhatsApp. We will contact you to confirm your order and delivery.
                </p>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}