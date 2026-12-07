// Rs. 4.70  /  Rs. 1,250
export function rs(n) {
  return `Rs. ${Number(n).toLocaleString('en-PK', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
}

// Cart mein qty kis cheez ki hai: carton (agar pack ho) warna unit
export function qtyUnit(item) {
  return item.pack > 0 ? 'carton' : item.unit || 'pc';
}

// Ek qty ki qeemat: carton ho to (price x pack), warna sirf price. Rate na ho to null
export function unitPrice(item) {
  if (item.price == null) return null;
  return item.pack > 0 ? item.price * item.pack : item.price;
}