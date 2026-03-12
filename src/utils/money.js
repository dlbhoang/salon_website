export function formatVnd(value) {
  const v = Number(value ?? 0)
  return v.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })
}

