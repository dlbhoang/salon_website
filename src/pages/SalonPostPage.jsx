import { Link, useParams } from 'react-router-dom'
import { useSalonPosts } from '../features/salonPosts/useSalonPosts.js'

export function SalonPostPage() {
  const { id } = useParams()
  const { getById } = useSalonPosts()
  const p = getById(id)

  if (!p) {
    return (
      <div className="empty">
        <h1>Không tìm thấy bài viết salon</h1>
        <Link className="btn" to="/salon/bai-viet">
          Về danh sách bài
        </Link>
      </div>
    )
  }

  return (
    <article className="article">
      <div className="article__top">
        <div className="pill">{p.category?.name}</div>
        <h1 className="article__title">{p.title}</h1>
        <div className="meta">
          <span>Salon</span>
          <span>•</span>
          <span>{new Date(p.publishedAt).toLocaleString('vi-VN')}</span>
        </div>
      </div>

      <img className="article__img" src={p.cover} alt={p.title} />
      <p className="article__excerpt">{p.excerpt}</p>

      <div className="article__content">
        {p.content.map((t, idx) => (
          <p key={idx}>{t}</p>
        ))}
      </div>

      <div className="article__back">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link className="btn btn--ghost" to="/salon/bai-viet">
            Về bài viết salon
          </Link>
          <Link className="btn" to={`/salon/admin/bai-viet/${p.id}`}>
            Sửa bài
          </Link>
        </div>
      </div>
    </article>
  )
}

