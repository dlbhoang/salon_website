import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="empty">
      <h1>404</h1>
      <div className="muted">Trang không tồn tại.</div>
      <Link className="btn" to="/">
        Về trang chủ
      </Link>
    </div>
  )
}

