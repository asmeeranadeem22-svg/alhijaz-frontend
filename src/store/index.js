import { configureStore } from '@reduxjs/toolkit';
import site from './siteSlice';
import cart from './cartSlice';
import auth from './authSlice';

// Redux store: poori website ka data yahan rehta hai
export const store = configureStore({
  reducer: { site, cart, auth },
});

// Jab bhi cart ya user badle, browser mein save kar do
store.subscribe(() => {
  const { cart, auth } = store.getState();
  localStorage.setItem('alhijaz_cart', JSON.stringify(cart.items));
  if (auth.user) localStorage.setItem('alhijaz_user', JSON.stringify(auth.user));
  else localStorage.removeItem('alhijaz_user');
});