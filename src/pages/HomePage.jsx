import { Link } from 'react-router-dom'
import { articles } from '../data/articles.js'
import { categories } from '../data/categories.js'

export function HomePage() {
  const featured = articles[0]
  const latest = articles.slice(1)

  return (
    <div className="grid">
      <section className="panel panel--main">
        <div className="hero">
          <img className="hero__img" src={featured.image} alt={featured.title} />
          <div className="hero__body">
            <div className="pill">Bài nổi bật • {featured.category?.name}</div>
            <h1 className="hero__title">
              <Link to={`/bai-viet/${featured.id}`}>{featured.title}</Link>
            </h1>
            <p className="hero__excerpt">{featured.excerpt}</p>
            <div className="meta">
              <span>{featured.author}</span>
              <span>•</span>
              <span>{new Date(featured.publishedAt).toLocaleString('vi-VN')}</span>
            </div>
          </div>
        </div>

        <div className="list">
          {latest.map((a) => (
            <article key={a.id} className="cardRow">
              <img className="cardRow__img" src={a.image} alt={a.title} />
              <div className="cardRow__body">
                <div className="cardRow__top">
                  <span className="pill pill--muted">{a.category?.name}</span>
                  <span className="muted">{new Date(a.publishedAt).toLocaleDateString('vi-VN')}</span>
                </div>
                <h2 className="cardRow__title">
                  <Link to={`/bai-viet/${a.id}`}>{a.title}</Link>
                </h2>
                <p className="cardRow__excerpt">{a.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside className="panel panel--side">
        <div className="sideTitle">Danh mục bài viết</div>
        <div className="sideList">
          {categories.map((c) => (
            <Link key={c.slug} className="sideLink" to={`/chuyen-muc/${c.slug}`}>
              {c.name}
            </Link>
          ))}
        </div>

        <div className="adBox">
          <div className="adBox__title">Shop cho thợ & khách</div>
          <div className="adBox__text">Thuốc nhuộm • Uốn • Oxy • Phụ liệu • Chăm sóc</div>
          <Link className="btn btn--full" to="/san-pham">
            Xem sản phẩm
          </Link>
        </div>
      </aside>
    </div>
  )
}

