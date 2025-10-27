import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
  totalQuantity: 0,
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const find = state.cartItems.find(item => item.id === action.payload.id);
      if (find) {
        find.quantity += 1;
      } else {
        state.cartItems.push({ ...action.payload, quantity: 1 });
      }
      state.totalQuantity += 1;
      state.totalAmount += action.payload.price;
    },
    removeFromCart: (state, action) => {
      const find = state.cartItems.find(item => item.id === action.payload.id);
      if (find && find.quantity > 1) {
        find.quantity -= 1;
        state.totalQuantity -= 1;
        state.totalAmount -= action.payload.price;
      } else {
        state.cartItems = state.cartItems.filter(item => item.id !== action.payload.id);
        state.totalQuantity -= find.quantity;
        state.totalAmount -= find.price * find.quantity;
      }
    },
    clearCart: (state) => {
      state.cartItems = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
