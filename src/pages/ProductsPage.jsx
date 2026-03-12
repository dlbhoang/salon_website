import { products } from '../data/products.js'
import { formatVnd } from '../utils/money.js'
import { useCart } from '../features/cart/CartContext.jsx'

export function ProductsPage() {
  const cart = useCart()

  return (
    <div>
      <div className="pageTitle">
        <h1>Shop</h1>
        <div className="muted">Thuốc nhuộm • Uốn • Phụ liệu</div>
      </div>

      <div className="cards">
        {products.map((p) => (
          <div key={p.id} className="card">
            <img className="card__img" src={p.image} alt={p.name} />
            <div className="card__body">
              <div className="pill pill--muted">{p.category}</div>
              <div className="card__title">{p.name}</div>
              <div className="card__price">{formatVnd(p.price)}</div>
              <button className="btn btn--full" type="button" onClick={() => cart.add(p, 1)}>
                Thêm vào giỏ
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

