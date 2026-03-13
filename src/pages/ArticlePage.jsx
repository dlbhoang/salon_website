import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { articles } from '../data/articles.js'
import { Marquee } from '../ui/Marquee.jsx'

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
          <React.Fragment key={idx}>
            <p>{p}</p>
            {idx < a.content.length - 1 && (
              <Marquee text="Khuyến mãi đặc biệt: Giảm giá 20% cho dịch vụ nhuộm tóc! Liên hệ ngay để đặt lịch." />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="share-buttons" style={{ marginTop: '20px', textAlign: 'center' }}>
        <button 
          className="btn btn--ghost" 
          onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank')}
        >
          Chia sẻ lên Facebook
        </button>
      </div>

      <div className="article__back">
        <Link className="btn btn--ghost" to={`/chuyen-muc/${a.category?.slug}`}>
          Xem thêm {a.category?.name}
        </Link>
      </div>
    </article>
  )
}

