import { createSlice } from '@reduxjs/toolkit';

// Browser mein save kiya hua user wapas lao
function loadUser() {
  try {
    return JSON.parse(localStorage.getItem('alhijaz_user'));
  } catch {
    return null;
  }
}

// "auth" khaana: kaun login hai
// NOTE: abhi backend nahi hai, is liye login sirf is browser mein yaad rehta hai.
// Laravel lagne ke baad yahan asal login (password + token) aayega.
const authSlice = createSlice({
  name: 'auth',
  initialState: { user: loadUser() },
  reducers: {
    login(state, action) {
      state.user = action.payload; // { name, phone, business }
    },
    logout(state) {
      state.user = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;