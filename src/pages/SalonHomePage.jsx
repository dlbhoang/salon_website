import { Link } from 'react-router-dom'
import { salonServices } from '../data/salonServices.js'
import { formatVnd } from '../utils/money.js'
import { useSalonPosts } from '../features/salonPosts/useSalonPosts.js'
import { products } from '../data/products.js'

export function SalonHomePage() {
  const topServices = salonServices.slice(0, 3)
  const { posts } = useSalonPosts()
  const latestPosts = posts.slice(0, 3)

  return (
    <div className="grid">
      <section className="panel panel--main">
        <div className="pageTitle">
          <h1>Salon tóc</h1>
          <div className="muted">Đặt lịch • Dịch vụ • Bài viết chăm sóc tóc</div>
        </div>

        <div className="cards" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="card">
            <div className="card__body">
              <div className="pill">Dịch vụ</div>
              <div className="card__title">Xem bảng giá & combo</div>
              <p className="card__excerpt">
                Cắt – uốn – nhuộm – phục hồi. Tư vấn theo chất tóc & tông da.
              </p>
              <Link className="btn btn--full" to="/salon/dich-vu">
                Xem dịch vụ
              </Link>
            </div>
          </div>
          <div className="card">
            <div className="card__body">
              <div className="pill">Bài viết</div>
              <div className="card__title">Tips chăm sóc tóc</div>
              <p className="card__excerpt">Mẹo giữ màu, chọn kiểu, phục hồi tóc hư tổn.</p>
              <Link className="btn btn--full" to="/salon/bai-viet">
                Đọc bài
              </Link>
            </div>
          </div>
          <div className="card">
            <div className="card__body">
              <div className="pill">Shop</div>
              <div className="card__title">Mua thuốc nhuộm, uốn & phụ liệu</div>
              <p className="card__excerpt">Thêm vào giỏ và xem ngay ở nút giỏ hàng cạnh ô tìm kiếm.</p>
              <Link className="btn btn--full" to="/san-pham">
                Mua ngay
              </Link>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 14 }}>
          <div className="sideTitle">Dịch vụ nổi bật</div>
          <div className="cards">
            {topServices.map((s) => (
              <div key={s.id} className="card">
                <div className="card__body">
                  <div className="pill pill--muted">{s.durationMin} phút</div>
                  <div className="card__title">{s.name}</div>
                  <div className="muted">{s.highlight}</div>
                  <div className="card__price">Từ {formatVnd(s.priceFrom)}</div>
                  <Link className="btn btn--ghost btn--full" to="/salon/dich-vu">
                    Xem chi tiết
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 14 }}>
          <div className="sideTitle">Sản phẩm bán chạy</div>
          <div className="cards" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
            {products.slice(0, 5).map((product) => (
              <div key={product.id} className="card">
                <img className="card__img" src={product.image} alt={product.name} />
                <div className="card__body">
                  <div className="pill pill--muted">{product.category}</div>
                  <div className="card__title">{product.name}</div>
                  <div className="card__price">{formatVnd(product.price)}</div>
                  <Link className="btn btn--ghost btn--full" to="/san-pham">
                    Mua ngay
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <aside className="panel panel--side">
        <div className="sideTitle">Bài mới</div>
        <div className="sideList">
          {latestPosts.map((p) => (
            <Link key={p.id} className="sideLink" to={`/salon/bai-viet/${p.id}`}>
              {p.title}
            </Link>
          ))}
        </div>

        <div className="adBox">
          <a href="https://shopee.vn/shop/..." target="_blank" rel="noopener noreferrer">
            <img src="https://cf.shopee.vn/file/.../shopee-shop-image.jpg" alt="Shop Shopee" style={{ width: '100%', borderRadius: '8px' }} />
          </a>
        </div>
      </aside>
    </div>
  )
}

