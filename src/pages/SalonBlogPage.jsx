import { Link, useSearchParams } from 'react-router-dom'
import { salonCategories } from '../data/salonPosts.js'
import { useSalonPosts } from '../features/salonPosts/useSalonPosts.js'

export function SalonBlogPage() {
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') ?? 'all'
  const { posts } = useSalonPosts()

  const list =
    cat === 'all' ? posts : posts.filter((p) => p.category?.slug === cat)

  return (
    <div className="grid">
      <section className="panel panel--main" style={{ padding: 14 }}>
        <div className="pageTitle">
          <h1>Bài viết salon</h1>
          <div className="muted">{list.length} bài</div>
        </div>

        <div className="list" style={{ marginTop: 0 }}>
          {list.map((p) => (
            <article key={p.id} className="cardRow">
              <img className="cardRow__img" src={p.cover} alt={p.title} />
              <div className="cardRow__body">
                <div className="cardRow__top">
                  <span className="pill pill--muted">{p.category?.name}</span>
                  <span className="muted">
                    {new Date(p.publishedAt).toLocaleDateString('vi-VN')}
                  </span>
                </div>
                <h2 className="cardRow__title">
                  <Link to={`/salon/bai-viet/${p.id}`}>{p.title}</Link>
                </h2>
                <p className="cardRow__excerpt">{p.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside className="panel panel--side">
        <div className="sideTitle">Chuyên mục salon</div>
        <div className="sideList">
          <button
            type="button"
            className="sideLink"
            onClick={() => {
              params.delete('cat')
              setParams(params)
            }}
          >
            Tất cả
          </button>
          {salonCategories.map((c) => (
            <button
              key={c.slug}
              type="button"
              className="sideLink"
              onClick={() => setParams({ cat: c.slug })}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="adBox">
          <div className="adBox__title">Gợi ý</div>
          <div className="adBox__text">Xem shop sản phẩm chăm sóc & hóa chất.</div>
          <Link className="btn btn--full" to="/san-pham">
            Mở shop
          </Link>
        </div>

        <div className="adBox" style={{ marginTop: 12 }}>
          <div className="adBox__title">Quản trị (demo)</div>
          <div className="adBox__text">Tạo/sửa bài viết salon.</div>
          <Link className="btn btn--full" to="/salon/admin/bai-viet">
            Quản lý bài viết
          </Link>
        </div>
      </aside>
    </div>
  )
}

