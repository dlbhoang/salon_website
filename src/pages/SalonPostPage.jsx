import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { useSalonPosts } from '../features/salonPosts/useSalonPosts.js'
import { Marquee } from '../ui/Marquee.jsx'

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
          <React.Fragment key={idx}>
            <p>{t}</p>
            {idx < p.content.length - 1 && (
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

