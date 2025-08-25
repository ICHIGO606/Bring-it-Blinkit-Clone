import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    cartItems: [],
    totalQuantity: 0,
    totalAmount: 0,
    billAmount: 0,
    discount: 0
};

const WishSlice = createSlice({
    name: 'wish',
    initialState,
    reducers: {
        addItem: (state, action) => {
            const newItem = action.payload;
            const existingItem = state.cartItems.find(
                (item) => item.product.id === newItem.id
            );
            if (!existingItem) {
                state.cartItems.push({
                    product: newItem,
                    quantity: 1,
                    totalPrice: newItem.mrp,
                    discount: newItem.mrp - newItem.price,
                    billPrice: newItem.price
                });
            }
            state.totalQuantity++;
            state.totalAmount = state.cartItems.reduce(
                (total, item) => total + item.product.mrp * item.quantity,
                0
            );
            state.billAmount = state.cartItems.reduce(
                (total, item) => total + item.product.price * item.quantity,
                0
            );
            state.discount = state.cartItems.reduce(
                (total, item) => total + (item.product.mrp - item.product.price) * item.quantity,
                0
            );
        },
        removeItem: (state, action) => {
            const id = action.payload;
            const existingItem = state.cartItems.find(
                (item) => item.product.id === id
            );
            if (existingItem) {
                state.cartItems = state.cartItems.filter((item) => item.product.id !== id);
            }
            // Update totalQuantity, totalAmount, billAmount, and discount after removal
            state.totalQuantity = state.cartItems.reduce((total, item) => total + item.quantity, 0);
            state.totalAmount = state.cartItems.reduce(
                (total, item) => total + item.product.mrp * item.quantity,
                0
            );
            state.billAmount = state.cartItems.reduce(
                (total, item) => total + item.product.price * item.quantity,
                0
            );
            state.discount = state.cartItems.reduce(
                (total, item) => total + (item.product.mrp - item.product.price) * item.quantity,
                0
            );
        },

    },
});

export default WishSlice.reducer;
export const { addItem, removeItem } = WishSlice.actions;
