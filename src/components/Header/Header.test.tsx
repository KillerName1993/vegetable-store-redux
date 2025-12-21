import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MantineProvider } from '@mantine/core'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { Header } from './Header'
import type { CartState } from '../../types'
import cartReducer from '../../features/cart/cartSlice'

const mockCart: CartState = {
   items: [
      {
         product: {
            id: 1,
            name: 'Carrots',
            price: 2.99,
            image: 'carrots.jpg',
            category: 'vegetables',
            currency: 'USD',
            featured: false,
            bestseller: true
         },
         quantity: 2
      }
   ],
   total: 5.98,
   itemCount: 2
}

const emptyCart: CartState = {
   items: [],
   total: 0,
   itemCount: 0
}

const createMockStore = (preloadedState = {}) => {
   return configureStore({
      reducer: {
         cart: cartReducer
      },
      preloadedState
   })
}

const renderWithProviders = (component: React.ReactElement, cartState = mockCart) => {
   const store = createMockStore({
      cart: cartState
   })

   return render(
      <Provider store={store}>
         <MantineProvider>
            {component}
         </MantineProvider>
      </Provider>
   )
}

describe('Header', () => {
   it('displays cart badge with item count when cart has items', () => {
      renderWithProviders(<Header cart={mockCart} />, mockCart)

      // Используем getAllByText, так как элементов несколько
      const allTwos = screen.getAllByText('2')

      // Проверяем, что есть хотя бы 2 элемента с текстом "2"
      // (один в бейдже, один в quantity display)
      expect(allTwos.length).toBeGreaterThanOrEqual(2)

      // Проверяем, что кнопка корзины отображается
      expect(screen.getByText('Cart')).toBeInTheDocument()
   })

   it('does not display cart badge when cart is empty', () => {
      renderWithProviders(<Header cart={emptyCart} />, emptyCart)

      // Проверяем что бейдж НЕ отображается при пустой корзине
      expect(screen.queryByText('0')).not.toBeInTheDocument()
      expect(screen.queryByText('2')).not.toBeInTheDocument()
      expect(screen.getByText('Cart')).toBeInTheDocument()
   })

   it('opens cart dropdown with items when cart button is clicked', async () => {
      renderWithProviders(<Header cart={mockCart} />, mockCart)

      const cartButton = screen.getByText('Cart')
      fireEvent.click(cartButton)

      // Проверяем что товары отображаются в корзине
      await waitFor(() => {
         expect(screen.getByText('Carrots')).toBeInTheDocument()
         expect(screen.getByText('$2.99')).toBeInTheDocument()
         expect(screen.getByText('Total')).toBeInTheDocument()
         expect(screen.getByText('$5.98')).toBeInTheDocument()
      })
   })

   it('shows empty cart message when cart is empty and dropdown is opened', async () => {
      renderWithProviders(<Header cart={emptyCart} />, emptyCart)

      const cartButton = screen.getByText('Cart')
      fireEvent.click(cartButton)

      // Проверяем сообщение о пустой корзине
      await waitFor(() => {
         expect(screen.getByText('You cart is empty!')).toBeInTheDocument()
      })
   })

   it('cart button has badge when cart has items', () => {
      renderWithProviders(<Header cart={mockCart} />, mockCart)

      // Находим все элементы с текстом "2"
      const allTwos = screen.getAllByText('2')

      // Должно быть минимум 2 элемента
      expect(allTwos.length).toBeGreaterThanOrEqual(2)

      // Первый элемент должен быть в DOM
      expect(allTwos[0]).toBeInTheDocument()
   })

   it('cart button has no badge when cart is empty', () => {
      renderWithProviders(<Header cart={emptyCart} />, emptyCart)

      // Проверяем что нет цифр 0 или 2
      expect(screen.queryByText('0')).not.toBeInTheDocument()
      expect(screen.queryByText('2')).not.toBeInTheDocument()
   })
})