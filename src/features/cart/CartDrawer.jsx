import { useCart } from './CartContext.jsx'
import { formatVnd } from '../../utils/money.js'

export function CartDrawer({ open, onClose }) {
  const cart = useCart()

  return (
    <div className={`drawer ${open ? 'drawer--open' : ''}`} aria-hidden={!open}>
      <div className="drawer__backdrop" onClick={onClose} />
      <aside className="drawer__panel" role="dialog" aria-label="Giỏ hàng">
        <div className="drawer__header">
          <div className="drawer__title">Giỏ hàng</div>
          <button className="iconBtn" type="button" onClick={onClose}>
            Đóng
          </button>
        </div>

        {cart.lines.length === 0 ? (
          <div className="drawer__empty">Chưa có sản phẩm nào.</div>
        ) : (
          <>
            <div className="drawer__list">
              {cart.lines.map(({ item, qty }) => (
                <div key={item.id} className="cartLine">
                  <img className="cartLine__img" src={item.image} alt={item.name} />
                  <div className="cartLine__meta">
                    <div className="cartLine__name">{item.name}</div>
                    <div className="cartLine__price">{formatVnd(item.price)}</div>
                    <div className="cartLine__qty">
                      <button
                        className="qtyBtn"
                        type="button"
                        onClick={() => cart.setQty(item.id, qty - 1)}
                      >
                        -
                      </button>
                      <input
                        className="qtyInput"
                        value={qty}
                        inputMode="numeric"
                        onChange={(e) => {
                          const v = Number(e.target.value)
                          cart.setQty(item.id, Number.isFinite(v) ? v : qty)
                        }}
                      />
                      <button
                        className="qtyBtn"
                        type="button"
                        onClick={() => cart.setQty(item.id, qty + 1)}
                      >
                        +
                      </button>
                      <button className="linkBtn" type="button" onClick={() => cart.remove(item.id)}>
                        Xoá
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="drawer__footer">
              <div className="drawer__total">
                <span>Tạm tính</span>
                <strong>{formatVnd(cart.subtotal)}</strong>
              </div>
              <div className="drawer__footerActions">
                <button className="btn btn--ghost" type="button" onClick={() => cart.clear()}>
                  Xoá hết
                </button>
                <button className="btn" type="button" onClick={onClose}>
                  Tiếp tục xem
                </button>
              </div>
              <div className="drawer__hint">
                Demo giỏ hàng. Bước thanh toán mình sẽ làm tiếp khi bạn muốn.
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

