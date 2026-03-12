import { useCart } from './CartContext.jsx'

export function CartButton({ onClick }) {
  const cart = useCart()
  return (
    <button className="cartBtn" type="button" onClick={onClick} aria-label="Giỏ hàng">
      <span>Giỏ hàng</span>
      <span className="cartBtn__badge">{cart.count}</span>
    </button>
  )
}

