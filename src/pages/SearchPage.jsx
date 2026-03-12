import { Link, useSearchParams } from 'react-router-dom'
import { articles } from '../data/articles.js'

export function SearchPage() {
  const [params] = useSearchParams()
  const q = (params.get('q') ?? '').trim().toLowerCase()

  const results = q
    ? articles.filter((a) => {
        const blob = `${a.title} ${a.excerpt} ${a.category?.name ?? ''}`.toLowerCase()
        return blob.includes(q)
      })
    : []

  return (
    <div>
      <div className="pageTitle">
        <h1>Tìm kiếm</h1>
        <div className="muted">
          {q ? `Từ khoá: “${q}” • ${results.length} kết quả` : 'Nhập từ khoá ở ô tìm kiếm phía trên.'}
        </div>
      </div>

      {q && results.length === 0 ? (
        <div className="empty">Không có kết quả phù hợp.</div>
      ) : (
        <div className="list">
          {results.map((a) => (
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
      )}
    </div>
  )
}

