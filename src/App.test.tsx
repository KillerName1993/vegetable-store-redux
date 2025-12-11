import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Provider } from 'react-redux'
import { store } from './store'
import App from './App'

describe('App', () => {
   it('renders the vegetable store app', () => {
      render(
         <Provider store={store}>
            <App />
         </Provider>
      )

      expect(screen.getByText('Vegetable')).toBeInTheDocument()
      expect(screen.getByText('SHOP')).toBeInTheDocument()
      expect(screen.getByText('Catalog')).toBeInTheDocument()
      expect(screen.getByText('Cart')).toBeInTheDocument()
   })
})