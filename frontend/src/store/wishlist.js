import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cartPanel: false
}

const WishListSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    showWishList: (state) => {
      state.cartPanel = true;
    },
    hideWishList: (state) => {
      state.cartPanel = false;
    }
  },
})

export default WishListSlice.reducer
export const { showWishList, hideWishList } = WishListSlice.actions;