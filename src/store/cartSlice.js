import { createSlice } from '@reduxjs/toolkit';

// Browser mein save kiya hua cart wapas lao (page refresh par cart khaali na ho)
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('alhijaz_cart')) || [];
  } catch {
    return [];
  }
}

// "cart" khaana: har line = ek product + kitne carton
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: loadCart() },
  reducers: {
    // Product cart mein daalo. Pehle se ho to qty barha do
    addToCart(state, action) {
      const { item, qty = 1 } = action.payload;
      const line = state.items.find((l) => l.id === item.id);
      if (line) line.qty += qty;
      else state.items.push({ ...item, qty });
    },
    // Qty badlo (kam se kam 1)
    setQty(state, action) {
      const { id, qty } = action.payload;
      const line = state.items.find((l) => l.id === id);
      if (line) line.qty = Math.max(1, qty);
    },
    // Ek product hatao
    removeFromCart(state, action) {
      state.items = state.items.filter((l) => l.id !== action.payload);
    },
    // Poora cart khaali karo
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, setQty, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;