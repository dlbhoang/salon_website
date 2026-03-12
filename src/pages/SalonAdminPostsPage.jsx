import { Link, useNavigate } from 'react-router-dom'
import { useSalonPosts } from '../features/salonPosts/useSalonPosts.js'

export function SalonAdminPostsPage() {
  const nav = useNavigate()
  const { posts, remove, resetToSeed } = useSalonPosts()

  return (
    <div>
      <div className="pageTitle">
        <h1>Quản lý bài viết Salon</h1>
        <div className="muted">{posts.length} bài</div>
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
        <button className="btn" type="button" onClick={() => nav('/salon/admin/bai-viet/new')}>
          Tạo bài mới
        </button>
        <Link className="btn btn--ghost" to="/salon/bai-viet">
          Xem ngoài site
        </Link>
        <button className="btn btn--ghost" type="button" onClick={() => resetToSeed()}>
          Reset về dữ liệu mẫu
        </button>
      </div>

      <div className="list" style={{ marginTop: 0 }}>
        {posts.map((p) => (
          <div key={p.id} className="cardRow">
            <img className="cardRow__img" src={p.cover} alt={p.title} />
            <div className="cardRow__body">
              <div className="cardRow__top">
                <span className="pill pill--muted">{p.category?.name}</span>
                <span className="muted">{new Date(p.publishedAt).toLocaleDateString('vi-VN')}</span>
              </div>
              <div className="cardRow__title" style={{ marginTop: 6 }}>
                {p.title}
              </div>
              <div className="muted">{p.excerpt}</div>
              <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
                <Link className="btn btn--ghost" to={`/salon/bai-viet/${p.id}`}>
                  Xem
                </Link>
                <Link className="btn" to={`/salon/admin/bai-viet/${p.id}`}>
                  Sửa
                </Link>
                <button
                  className="btn btn--ghost"
                  type="button"
                  onClick={() => {
                    if (confirm('Xoá bài viết này?')) remove(p.id)
                  }}
                >
                  Xoá
                </button>
              </div>
            </div>
          </div>
        ))}

        {posts.length === 0 && <div className="empty">Chưa có bài viết nào.</div>}
      </div>
    </div>
  )
}

