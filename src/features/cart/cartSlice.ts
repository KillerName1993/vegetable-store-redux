import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Product, CartState } from '../../types'

const initialState: CartState = {
   items: [],
   total: 0,
   itemCount: 0,
}

const cartSlice = createSlice({
   name: 'cart',
   initialState,
   reducers: {
      addToCart: (state, action: PayloadAction<{ product: Product; quantity: number }>) => {
         const { product, quantity } = action.payload
         const existingItem = state.items.find(item => item.product.id === product.id)

         if (existingItem) {
            existingItem.quantity += quantity
         } else {
            state.items.push({ product, quantity })
         }

         state.total = state.items.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
         )
         state.itemCount = state.items.reduce(
            (count, item) => count + item.quantity,
            0
         )
      },

      removeFromCart: (state, action: PayloadAction<number>) => {
         const productId = action.payload
         state.items = state.items.filter(item => item.product.id !== productId)

         state.total = state.items.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
         )
         state.itemCount = state.items.reduce(
            (count, item) => count + item.quantity,
            0
         )
      },

      updateQuantity: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
         const { productId, quantity } = action.payload
         const item = state.items.find(item => item.product.id === productId)

         if (item) {
            if (quantity <= 0) {
               state.items = state.items.filter(item => item.product.id !== productId)
            } else {
               item.quantity = quantity
            }
         }

         state.total = state.items.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
         )
         state.itemCount = state.items.reduce(
            (count, item) => count + item.quantity,
            0
         )
      },

      clearCart: (state) => {
         state.items = []
         state.total = 0
         state.itemCount = 0
      },
   },
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer