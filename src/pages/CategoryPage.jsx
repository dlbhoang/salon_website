import { Link, useParams } from 'react-router-dom'
import { categories } from '../data/categories.js'
import { articles } from '../data/articles.js'

export function CategoryPage() {
  const { slug } = useParams()
  const cat = categories.find((c) => c.slug === slug)
  const list = articles.filter((a) => a.category?.slug === slug)

  return (
    <div>
      <div className="pageTitle">
        <h1>{cat?.name ?? 'Chuyên mục'}</h1>
        <div className="muted">{list.length} bài viết</div>
      </div>

      <div className="cards">
        {list.map((a) => (
          <article key={a.id} className="card">
            <img className="card__img" src={a.image} alt={a.title} />
            <div className="card__body">
              <div className="pill pill--muted">{a.category?.name}</div>
              <h2 className="card__title">
                <Link to={`/bai-viet/${a.id}`}>{a.title}</Link>
              </h2>
              <p className="card__excerpt">{a.excerpt}</p>
              <div className="meta">
                <span>{a.author}</span>
                <span>•</span>
                <span>{new Date(a.publishedAt).toLocaleDateString('vi-VN')}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

