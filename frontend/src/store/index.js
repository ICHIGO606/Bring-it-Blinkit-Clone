import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cart'
import modalReducer from './modal'
import uiReducer from './ui'
import WishListReducer from './wishlist'
import WishReducer from './wish'
import searchReducer from './search';
const store = configureStore({
  reducer: {
    ui: uiReducer,
    cart: cartReducer,
    modal: modalReducer,
    wishList:WishListReducer,
    WishSlice:WishReducer,
    search: searchReducer,
  }
})

export default store;
