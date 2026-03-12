import { useEffect, useMemo, useState } from 'react'
import { salonCategories, salonPostsSeed } from '../../data/salonPosts.js'

const STORAGE_KEY = 'salon.posts.v1'

function safeParse(json) {
  try {
    return JSON.parse(json)
  } catch {
    return null
  }
}

function normalizePost(raw) {
  const catSlug = raw?.categorySlug ?? raw?.category?.slug ?? salonCategories[0].slug
  const category = salonCategories.find((c) => c.slug === catSlug) ?? salonCategories[0]
  const content =
    Array.isArray(raw?.content) ? raw.content : String(raw?.content ?? '').split('\n').filter(Boolean)

  return {
    id: String(raw?.id ?? crypto.randomUUID()),
    title: String(raw?.title ?? '').trim(),
    excerpt: String(raw?.excerpt ?? '').trim(),
    cover: String(raw?.cover ?? '').trim(),
    publishedAt: raw?.publishedAt ? String(raw.publishedAt) : new Date().toISOString(),
    category,
    content,
  }
}

function loadPosts() {
  const fromStorage = safeParse(localStorage.getItem(STORAGE_KEY) ?? '')
  if (Array.isArray(fromStorage) && fromStorage.length > 0) {
    return fromStorage.map(normalizePost)
  }
  return salonPostsSeed.map((p) => normalizePost({ ...p, categorySlug: p.category?.slug }))
}

function persist(posts) {
  const slim = posts.map((p) => ({
    id: p.id,
    title: p.title,
    excerpt: p.excerpt,
    cover: p.cover,
    publishedAt: p.publishedAt,
    categorySlug: p.category?.slug,
    content: p.content,
  }))
  localStorage.setItem(STORAGE_KEY, JSON.stringify(slim))
}

export function useSalonPosts() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    setPosts(loadPosts())
  }, [])

  const api = useMemo(() => {
    return {
      posts,
      getById: (id) => posts.find((p) => p.id === id),
      upsert: (raw) => {
        const next = normalizePost(raw)
        setPosts((prev) => {
          const idx = prev.findIndex((p) => p.id === next.id)
          const updated = idx >= 0 ? prev.map((p) => (p.id === next.id ? next : p)) : [next, ...prev]
          persist(updated)
          return updated
        })
        return next.id
      },
      remove: (id) => {
        setPosts((prev) => {
          const updated = prev.filter((p) => p.id !== id)
          persist(updated)
          return updated
        })
      },
      resetToSeed: () => {
        const seeded = salonPostsSeed.map((p) => normalizePost({ ...p, categorySlug: p.category?.slug }))
        setPosts(seeded)
        persist(seeded)
      },
    }
  }, [posts])

  return api
}

