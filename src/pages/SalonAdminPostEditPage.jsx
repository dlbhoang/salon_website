import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { salonCategories } from '../data/salonPosts.js'
import { useSalonPosts } from '../features/salonPosts/useSalonPosts.js'

function toText(content) {
  if (Array.isArray(content)) return content.join('\n')
  return String(content ?? '')
}

export function SalonAdminPostEditPage() {
  const nav = useNavigate()
  const { id } = useParams()
  const isNew = id === 'new'

  const { getById, upsert } = useSalonPosts()
  const existing = useMemo(() => (!isNew ? getById(id) : null), [getById, id, isNew])

  const [title, setTitle] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [cover, setCover] = useState('')
  const [publishedAt, setPublishedAt] = useState(new Date().toISOString().slice(0, 16))
  const [categorySlug, setCategorySlug] = useState(salonCategories[0].slug)
  const [contentText, setContentText] = useState('')

  useEffect(() => {
    if (!existing) return
    setTitle(existing.title ?? '')
    setExcerpt(existing.excerpt ?? '')
    setCover(existing.cover ?? '')
    setPublishedAt(String(existing.publishedAt ?? new Date().toISOString()).slice(0, 16))
    setCategorySlug(existing.category?.slug ?? salonCategories[0].slug)
    setContentText(toText(existing.content))
  }, [existing])

  if (!isNew && !existing) {
    return (
      <div className="empty">
        <h1>Không tìm thấy bài để sửa</h1>
        <Link className="btn" to="/salon/admin/bai-viet">
          Về quản lý bài viết
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="pageTitle">
        <h1>{isNew ? 'Tạo bài viết Salon' : 'Sửa bài viết Salon'}</h1>
        <div className="muted">Lưu localStorage (demo)</div>
      </div>

      <div className="panel" style={{ padding: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <label>
            <div className="muted">Tiêu đề</div>
            <input className="search__input" value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <label>
            <div className="muted">Chuyên mục</div>
            <select
              className="search__input"
              value={categorySlug}
              onChange={(e) => setCategorySlug(e.target.value)}
            >
              {salonCategories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>

          <label style={{ gridColumn: '1 / -1' }}>
            <div className="muted">Mô tả ngắn</div>
            <input
              className="search__input"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
            />
          </label>

          <label style={{ gridColumn: '1 / -1' }}>
            <div className="muted">Ảnh cover (URL)</div>
            <input className="search__input" value={cover} onChange={(e) => setCover(e.target.value)} />
          </label>

          <label>
            <div className="muted">Thời gian đăng</div>
            <input
              className="search__input"
              type="datetime-local"
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
            />
          </label>
          <div />

          <label style={{ gridColumn: '1 / -1' }}>
            <div className="muted">Nội dung (mỗi dòng là 1 đoạn)</div>
            <textarea
              className="search__input"
              style={{ height: 220, paddingTop: 10, paddingBottom: 10 }}
              value={contentText}
              onChange={(e) => setContentText(e.target.value)}
            />
          </label>
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
          <button
            className="btn"
            type="button"
            onClick={() => {
              if (!title.trim()) return alert('Nhập tiêu đề')
              const postId = upsert({
                id: isNew ? undefined : existing.id,
                title,
                excerpt,
                cover,
                publishedAt: new Date(publishedAt).toISOString(),
                categorySlug,
                content: contentText.split('\n').map((l) => l.trim()).filter(Boolean),
              })
              nav(`/salon/bai-viet/${postId}`)
            }}
          >
            Lưu
          </button>
          <Link className="btn btn--ghost" to="/salon/admin/bai-viet">
            Huỷ
          </Link>
          {!isNew && (
            <Link className="btn btn--ghost" to={`/salon/bai-viet/${existing.id}`}>
              Xem bài
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

