import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaWhatsapp } from 'react-icons/fa';
import Icon from '../components/Icon';
import ProductImage from '../components/ProductImage';
import AddToCart from '../components/AddToCart';
import { rs } from '../utils/format';

export default function Category() {
  const { slug } = useParams(); // /category/cutlery → "cutlery"
  const categories = useSelector((s) => s.site.categories);
  const settings = useSelector((s) => s.site.settings);
  const [params] = useSearchParams();
  const fromSearch = params.get('q') || ''; // header search se aaya product
  const [search, setSearch] = useState(fromSearch);
  // Naya search aaye to box mein daal do
  useEffect(() => setSearch(fromSearch), [fromSearch]);

  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    return (
      <section className="bg-cream py-32 text-center">
        <h1 className="text-3xl font-bold text-brand">Category not found</h1>
        <Link to="/#products" className="btn btn-gold mt-6">Back to products</Link>
      </section>
    );
  }

  // Search: naam, code ya size mein dhoondo
  const q = search.trim().toLowerCase();
  const items = category.items.filter((it) =>
    !q || [it.name, it.code, it.size].some((v) => (v || '').toLowerCase().includes(q))
  );

  return (
    <>
      {/* ===== Green banner ===== */}
      <section className="bg-brand bg-pattern text-white">
        <div className="container-site flex flex-wrap items-center gap-8 py-6 sm:py-12">
          <div className="flex-[1_1_420px]">
            <nav aria-label="Breadcrumb" className="mb-2 flex flex-wrap gap-2 text-xs text-mint sm:mb-4 sm:text-sm">
              <Link to="/" className="hover:text-gold-light">Home</Link>
              <span>/</span>
              <Link to="/#products" className="hover:text-gold-light">Products</Link>
              <span>/</span>
              <span className="text-gold-light">{category.name}</span>
            </nav>
            <h1 className="text-[26px] font-bold sm:text-4xl md:text-5xl">{category.name}</h1>
            <p className="mt-2 max-w-[600px] text-[14px] text-mint sm:mt-3 sm:text-lg">{category.description}</p>
            <p className="mt-3 inline-block rounded-full bg-gold px-3 py-1 text-xs font-bold text-on-gold sm:mt-4 sm:px-4 sm:py-1.5 sm:text-sm">
              {category.items.length} items
            </p>
          </div>
          {category.image && (
            <div className="hidden h-[200px] w-full max-w-[320px] overflow-hidden rounded-3xl border-[6px] border-gold bg-cream shadow-xl sm:block">
              <img src={category.image} alt={category.name} className="h-full w-full object-cover" />
            </div>
          )}
        </div>
      </section>

      {/* ===== Items ===== */}
      <section className="bg-cream bg-pattern-light py-5 sm:py-14">
        <div className="container-site">
          {/* Search */}
          {category.items.length > 0 && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-8 sm:gap-4">
              <p className="text-sm font-semibold text-brand-dark sm:text-base">
                Showing {items.length} of {category.items.length} items
              </p>
              <label className="relative w-full sm:max-w-[360px]">
                <span className="sr-only">Search in {category.name}</span>
                <span className="absolute top-1/2 left-4 -translate-y-1/2 text-gold-dark"><Icon name="search" size={18} /></span>
                <input type="search" value={search} onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name, code or size..."
                  className="h-11 w-full rounded-full border-2 border-gold bg-white pr-4 pl-11 text-sm outline-none focus:border-brand sm:h-12 sm:text-[15px]" />
              </label>
            </div>
          )}

          {category.items.length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center">
              <p className="text-lg text-muted">Products coming soon. Please contact us for rates.</p>
              <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer"
                className="btn mt-5 bg-[#25D366] text-white"><FaWhatsapp size={18} /> Ask on WhatsApp</a>
            </div>
          ) : items.length === 0 ? (
            <p className="rounded-2xl bg-white p-10 text-center text-muted">No item matches “{search}”.</p>
          ) : (
            <div className="grid grid-cols-3 gap-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((it) => {
                const unit = it.unit || category.unit || 'pc';
                const message = encodeURIComponent(
                  `Assalam o Alaikum, I want to order: ${it.name}${it.code ? ` (${it.code})` : ''}`
                );
                return (
                  <article key={it.id} className="flex min-w-0 flex-col overflow-hidden rounded-xl bg-white sm:rounded-[18px] shadow-[0_10px_24px_rgba(19,74,49,0.10)]">
                    <div className="relative flex h-[88px] items-center justify-center bg-white sm:h-[190px]">
                      <ProductImage item={it} />
                      {it.code && (
                        <span className="absolute top-3 left-3 hidden rounded-full bg-cream px-2.5 py-1 text-xs font-semibold text-gold-dark sm:block">
                          {it.code}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-grow flex-col gap-1 border-t border-line p-2 sm:gap-3 sm:p-4">
                      <h2 className="line-clamp-2 text-[11.5px] leading-tight font-bold text-brand-dark sm:line-clamp-none sm:text-[17px] sm:leading-snug">{it.name}</h2>

                      {/* Mobile: details ek chhoti line mein */}
                      <p className="line-clamp-1 text-[10px] leading-snug text-muted sm:hidden">
                        {[it.size, it.pack > 0 && `${it.pack.toLocaleString('en-PK')}/ctn`].filter(Boolean).join(' · ')}
                      </p>

                      <dl className="hidden grid-cols-2 gap-2 text-xs sm:grid">
                        {it.size && (
                          <div className="rounded-lg bg-cream px-2.5 py-1.5">
                            <dt className="text-muted">Size</dt>
                            <dd className="font-semibold text-ink">{it.size}</dd>
                          </div>
                        )}
                        {it.pack > 0 && (
                          <div className="rounded-lg bg-cream px-2.5 py-1.5">
                            <dt className="text-muted">Carton</dt>
                            <dd className="font-semibold text-ink">{it.pack.toLocaleString('en-PK')} {unit}s</dd>
                          </div>
                        )}
                        {it.material && (
                          <div className="rounded-lg bg-cream px-2.5 py-1.5">
                            <dt className="text-muted">Material</dt>
                            <dd className="font-semibold text-ink">{it.material}</dd>
                          </div>
                        )}
                        {it.lidPack && (
                          <div className="rounded-lg bg-cream px-2.5 py-1.5">
                            <dt className="text-muted">Lids / carton</dt>
                            <dd className="font-semibold text-ink">{it.lidPack.toLocaleString('en-PK')}</dd>
                          </div>
                        )}
                      </dl>

                      {/* Price */}
                      <div className="mt-auto">
                        {it.price != null ? (
                          <>
                            <p className="font-head text-[13px] font-bold text-gold-dark sm:text-2xl">
                              {rs(it.price)} <span className="text-[10px] font-medium text-muted sm:text-sm">/ {unit}</span>
                            </p>
                            {it.pack > 0 && (
                              <p className="hidden text-xs text-muted sm:block">Carton: {rs(it.price * it.pack)}</p>
                            )}
                          </>
                        ) : (
                          <p className="font-head text-[12px] font-bold text-gold-dark sm:text-lg">Call for price</p>
                        )}
                      </div>

                      {/* Qty + Add to Cart, saath mein chhota WhatsApp button */}
                      <AddToCart item={it} unit={unit} categoryName={category.name} whatsappText={message} />
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <div className="mt-10">
            <Link to="/#products" className="font-semibold text-brand hover:text-gold-dark">← Back to all categories</Link>
          </div>
        </div>
      </section>
    </>
  );
}
