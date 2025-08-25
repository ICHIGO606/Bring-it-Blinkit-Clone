import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const loadUserCart = createAsyncThunk(
  'cart/loadUserCart',
  async (username) => {
    const response = await axios.post('http://localhost:4000/getfromcart', {
      username,
    });
    return response.data;
  }
);

const initialState = {
  cartItems: [],
  totalQuantity: 0,
  totalAmount: 0,
  billAmount: 0,
  discount: 0,
  status: 'idle',
  error: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.cartItems.find((item) => item.id === newItem.id);

      if (existingItem) {
        existingItem.quantity += 1;
        existingItem.totalPrice += newItem.mrp;
        existingItem.billPrice += newItem.price;
        existingItem.discount += newItem.mrp - newItem.price;
      } else {
        state.cartItems.push({
          ...newItem,
          quantity: 1,
          totalPrice: newItem.mrp,
          billPrice: newItem.price,
          discount: newItem.mrp - newItem.price,
        });
      }

      state.totalQuantity += 1;
      state.totalAmount += newItem.mrp;
      state.billAmount += newItem.price;
      state.discount += newItem.mrp - newItem.price;
    },
    removeItem: (state, action) => {
      const id = action.payload;
      const existingItem = state.cartItems.find((item) => item.id === id);

      if (existingItem) {
        if (existingItem.quantity === 1) {
          state.cartItems = state.cartItems.filter((item) => item.id !== id);
        } else {
          existingItem.quantity -= 1;
          existingItem.totalPrice -= existingItem.mrp;
          existingItem.billPrice -= existingItem.price;
          existingItem.discount -= existingItem.mrp - existingItem.price;
        }

        state.totalQuantity -= 1;
        state.totalAmount -= existingItem.mrp;
        state.billAmount -= existingItem.price;
        state.discount -= existingItem.mrp - existingItem.price;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadUserCart.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(loadUserCart.fulfilled, (state, action) => {
        const cartData = action.payload;

        state.cartItems = cartData.map((item) => ({
          ...item,
          quantity: item.unit,
          totalPrice: item.mrp * item.unit,
          billPrice: item.price * item.unit,
          discount: (item.mrp - item.price) * item.unit,
        }));

        state.totalQuantity = cartData.reduce((total, item) => total + item.unit, 0);
        state.totalAmount = cartData.reduce(
          (total, item) => total + item.mrp * item.unit,
          0
        );
        state.billAmount = cartData.reduce(
          (total, item) => total + item.price * item.unit,
          0
        );
        state.discount = cartData.reduce(
          (total, item) => total + (item.mrp - item.price) * item.unit,
          0
        );

        state.status = 'succeeded';
      })
      .addCase(loadUserCart.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { addItem, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
