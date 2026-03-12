import { Link, useParams } from 'react-router-dom'
import { articles } from '../data/articles.js'

export function ArticlePage() {
  const { id } = useParams()
  const a = articles.find((x) => x.id === id)

  if (!a) {
    return (
      <div className="empty">
        <h1>Không tìm thấy bài viết</h1>
        <Link className="btn" to="/">
          Về trang chủ
        </Link>
      </div>
    )
  }

  return (
    <article className="article">
      <div className="article__top">
        <div className="pill">{a.category?.name}</div>
        <h1 className="article__title">{a.title}</h1>
        <div className="meta">
          <span>{a.author}</span>
          <span>•</span>
          <span>{new Date(a.publishedAt).toLocaleString('vi-VN')}</span>
        </div>
      </div>

      <img className="article__img" src={a.image} alt={a.title} />
      <p className="article__excerpt">{a.excerpt}</p>

      <div className="article__content">
        {a.content.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      <div className="article__back">
        <Link className="btn btn--ghost" to={`/chuyen-muc/${a.category?.slug}`}>
          Xem thêm {a.category?.name}
        </Link>
      </div>
    </article>
  )
}

