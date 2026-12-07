import { useState } from 'react';
import { ICONS, kind } from '../data/products';

// Product ki photo dikhata hai.
// Photo na ho (image: null) ya file na mile, to products.js wali drawing (ICONS) dikhata hai.
export default function ProductImage({ item }) {
  const [failed, setFailed] = useState(false);

  if (item.image && !failed) {
    return (
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain p-3"
      />
    );
  }

  return (
    <svg viewBox="0 0 64 64" className="h-28 w-28" role="img" aria-label={item.name}
      dangerouslySetInnerHTML={{ __html: ICONS[kind(item.name)] }} />
  );
}