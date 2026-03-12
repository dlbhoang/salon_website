import { NavLink, Outlet, useNavigate, useSearchParams } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { CartButton } from '../../features/cart/CartButton.jsx'
import { CartDrawer } from '../../features/cart/CartDrawer.jsx'
import { categories } from '../../data/categories.js'

export function AppLayout() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') ?? ''
  const [query, setQuery] = useState(q)
  const [cartOpen, setCartOpen] = useState(false)

  const topCats = useMemo(() => categories.slice(0, 8), [])
  const navClass = ({ isActive }) => `nav__link${isActive ? ' nav__link--active' : ''}`

  return (
    <div className="app">
      <header className="header">
        <div className="container header__row">
          <div className="brand">
            <NavLink to="/" className="brand__link">
              <span className="brand__name">ANG</span>
              <span className="brand__region">Hair Studio</span>
            </NavLink>
          </div>

          <form
            className="search"
            onSubmit={(e) => {
              e.preventDefault()
              const next = query.trim()
              navigate(next ? `/tim-kiem?q=${encodeURIComponent(next)}` : '/tim-kiem')
            }}
          >
            <input
              className="search__input"
              value={query}
              placeholder="Tìm kiếm bài viết, màu nhuộm, kiểu uốn..."
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="search__btn" type="submit">
              Tìm
            </button>
          </form>

          <div className="header__actions">
            <CartButton onClick={() => setCartOpen(true)} />
          </div>
        </div>

        <nav className="nav">
          <div className="container nav__row">
            <NavLink to="/" className={navClass}>
              Blog tóc
            </NavLink>
            {topCats.map((c) => (
              <NavLink key={c.slug} to={`/chuyen-muc/${c.slug}`} className={navClass}>
                {c.name}
              </NavLink>
            ))}
            <NavLink to="/salon" className={navClass}>
              Salon tóc
            </NavLink>
            <NavLink to="/san-pham" className={({ isActive }) => `nav__link nav__link--shop${isActive ? ' nav__link--active' : ''}`}>
              Shop
            </NavLink>
          </div>
        </nav>
      </header>

      <main className="container main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer__row">
          <div>© {new Date().getFullYear()} ANG Hair Studio</div>
          <div className="footer__muted">Salon • Blog • Shop</div>
        </div>
      </footer>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  )
}

