import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaWhatsapp } from 'react-icons/fa';
import Icon from './Icon';
import { addToCart } from '../store/cartSlice';
import { qtyUnit } from '../utils/format';

// Product card ke neeche: [-] 1 [+]  [Add to Cart]  [WhatsApp]
export default function AddToCart({ item, unit, categoryName, whatsappText }) {
  const dispatch = useDispatch();
  const whatsapp = useSelector((s) => s.site.settings.whatsapp);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false); // "Added ✓" thori der dikhane ke liye

  const label = qtyUnit({ ...item, unit });

  function add() {
    dispatch(
      addToCart({
        item: {
          id: item.id, name: item.name, code: item.code, image: item.image,
          price: item.price, pack: item.pack, unit, category: categoryName,
        },
        qty,
      })
    );
    setQty(1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  // Rate nahi hai to cart nahi: sirf WhatsApp par rate poochho
  if (item.price == null) {
    return (
      <a href={`https://wa.me/${whatsapp}?text=${whatsappText}`} target="_blank" rel="noreferrer"
        className="btn min-h-8 gap-1 rounded-lg bg-[#25D366] px-1 py-1 text-[11px] text-white hover:bg-[#1DA851] sm:min-h-11 sm:gap-1.5 sm:rounded-xl sm:px-2 sm:py-2 sm:text-[15px]">
        <FaWhatsapp className="h-3.5 w-3.5 sm:h-[18px] sm:w-[18px]" /> Ask<span className="hidden sm:inline"> Price on WhatsApp</span>
      </a>
    );
  }

  return (
    <>
      {/* Mobile (3 cards ek line): sirf chhota Add button. Qty Cart page par badlein */}
      <button type="button" onClick={add}
        className={`btn min-h-8 w-full gap-1 rounded-lg px-1 py-1 text-[11px] sm:hidden ${added ? 'bg-brand-dark text-white' : 'btn-green'}`}>
        <Icon name={added ? 'check' : 'cart'} size={13} />
        {added ? 'Added' : 'Add'}
      </button>

    {/* Badi screen: qty + WhatsApp + Add to Cart */}
    <div className="hidden flex-col gap-2 sm:flex">
      {/* Upar: qty + WhatsApp */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Qty */}
        <div className="flex h-10 min-w-0 flex-1 items-center justify-between rounded-xl sm:h-11 border-[1.5px] border-line-strong bg-white">
          <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity"
            className="h-full w-7 shrink-0 text-lg font-bold text-brand hover:bg-cream sm:w-8">−</button>
          <input type="number" min="1" value={qty} aria-label={`Quantity (${label})`}
            onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
            className="h-full w-full min-w-0 border-x border-line text-center font-semibold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none" />
          <button type="button" onClick={() => setQty(qty + 1)} aria-label="Increase quantity"
            className="h-full w-7 shrink-0 text-lg font-bold text-brand hover:bg-cream sm:w-8">+</button>
        </div>

        {/* WhatsApp */}
        <a href={`https://wa.me/${whatsapp}?text=${whatsappText}`} target="_blank" rel="noreferrer"
          aria-label="Order on WhatsApp"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366] sm:h-11 sm:w-11 text-white hover:bg-[#1DA851]">
          <FaWhatsapp size={20} />
        </a>
      </div>

      {/* Neeche: poori chaurai ka Add to Cart */}
      <button type="button" onClick={add}
        className={`btn min-h-10 w-full gap-1.5 px-2 py-2 text-[13px] sm:min-h-11 sm:gap-2 sm:text-[15px] ${added ? 'bg-brand-dark text-white' : 'btn-green'}`}>
        <Icon name={added ? 'check' : 'cart'} size={18} />
        {added ? 'Added to Cart' : 'Add to Cart'}
      </button>
    </div>
    </>
  );
}