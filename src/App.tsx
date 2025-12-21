import { useEffect } from 'react'
import { AppShell, MantineProvider, Title, Box } from '@mantine/core'
import { Header } from './components/Header/Header'
import { ProductList } from './components/ProductList/ProductList'
import { useAppDispatch, useAppSelector } from './hooks/redux'
import { fetchProducts } from './features/products/productsSlice'
import { addToCart } from './features/cart/cartSlice'
import type { Product } from './types'

function App() {
  const dispatch = useAppDispatch()

  // Получаем данные из Redux store
  const { items: products, loading, error } = useAppSelector((state) => state.products)
  const cart = useAppSelector((state) => state.cart)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  const handleAddToCart = (product: Product, quantity: number) => {
    dispatch(addToCart({ product, quantity }))
  }



  return (
    <MantineProvider>
      <AppShell
        padding="md"
        header={{ height: 59 }} // Изменяем высоту
        styles={{
          main: {
            paddingTop: '70px', // Уменьшаем отступ
            backgroundColor: 'var(--mantine-color-gray-0)',
          },
          header: {
            border: 'none',
            boxShadow: 'none',
            backgroundColor: '#FFFFFF', // Добавляем белый фон
            height: '59px !important',
          },
        }}
      >
        <AppShell.Header>
          {/* УБИРАЕМ onClearCart из пропсов */}
          <Header cart={cart} />
        </AppShell.Header>

        <AppShell.Main>
          <Box style={{ textAlign: 'left', marginTop: '20px', marginLeft: '50px' }}>
            <Title order={1} fw={600}>
              Catalog
            </Title>
          </Box>
          <ProductList
            products={products}
            loading={loading}
            error={error}
            onAddToCart={handleAddToCart}
          />
        </AppShell.Main>
      </AppShell>
    </MantineProvider>
  )
}

export default App