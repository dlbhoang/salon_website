import { CartProvider } from '../../features/cart/CartContext.jsx'

export function AppProviders({ children }) {
  return <CartProvider>{children}</CartProvider>
}

