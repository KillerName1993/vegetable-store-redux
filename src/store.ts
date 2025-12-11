import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './features/cart/cartSlice.ts'
import productsReducer from './features/products/productsSlice.ts'

export const store = configureStore({
   reducer: {
      cart: cartReducer,
      products: productsReducer,
   },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch