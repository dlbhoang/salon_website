import { categories } from './categories.js'

function pick(slug) {
  return categories.find((c) => c.slug === slug)
}

export const articles = [
  {
    id: '1',
    title: '8 kiểu tóc uốn “ăn ảnh” cho mặt tròn (2026)',
    excerpt:
      'Gợi ý các kiểu uốn lơi, uốn layer và uốn sóng nước giúp gương mặt thon gọn hơn.',
    category: pick('toc-uon'),
    author: 'Biên tập Salon',
    publishedAt: '2026-03-12T06:30:00Z',
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=60',
    content: [
      'Mặt tròn hợp các kiểu có độ phồng vừa phải ở đỉnh và ôm nhẹ hai bên má.',
      'Uốn lơi + layer giúp tóc bồng bềnh nhưng vẫn tự nhiên, dễ chăm ở nhà.',
      'Nếu tóc mỏng, ưu tiên uốn chữ C hoặc uốn sóng lớn để tạo độ dày.',
    ],
  },
  {
    id: '2',
    title: 'Chọn oxy trợ nhuộm 3% / 6% / 9% sao cho đúng?',
    excerpt:
      'Hiểu đúng nồng độ oxy giúp màu lên chuẩn và hạn chế hư tổn cho tóc.',
    category: pick('toc-nhuom'),
    author: 'Kỹ thuật màu',
    publishedAt: '2026-03-11T02:15:00Z',
    image:
      'https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=1400&q=60',
    content: [
      'Oxy 3% phù hợp phủ màu nhẹ, lên tông tối hoặc phủ bạc cơ bản.',
      'Oxy 6% thường dùng cho nhuộm thời trang trên nền tóc đã sáng vừa.',
      'Oxy 9%–12% giúp nâng sáng mạnh hơn nhưng cần kỹ thuật và phục hồi kỹ.',
    ],
  },
  {
    id: '3',
    title: 'Routine chăm sóc tóc sau uốn: 7 ngày đầu cần làm gì?',
    excerpt:
      'Giữ nếp uốn bền và hạn chế khô xơ nhờ gội, ủ và sấy đúng cách.',
    category: pick('cham-soc'),
    author: 'Salon Care',
    publishedAt: '2026-03-10T09:00:00Z',
    image:
      'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1400&q=60',
    content: [
      '48 giờ đầu hạn chế buộc tóc quá chặt và tránh nước nóng.',
      'Dùng dầu xả/ủ phục hồi 1–2 lần/tuần và sấy theo chiều lọn.',
      'Nếu tóc khô, thêm serum dưỡng ngọn và xịt chống nhiệt trước khi tạo kiểu.',
    ],
  },
  {
    id: '4',
    title: 'Bảng màu nâu: nâu lạnh, nâu socola, nâu trà sữa khác nhau ra sao?',
    excerpt:
      'Tổng hợp đặc điểm từng tông nâu, gợi ý phù hợp tông da và nền tóc.',
    category: pick('bang-mau'),
    author: 'Color Team',
    publishedAt: '2026-03-09T04:20:00Z',
    image:
      'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1400&q=60',
    content: [
      'Nâu lạnh ít ánh đỏ, hợp da trung tính và style tối giản.',
      'Nâu socola dễ lên, phù hợp nhiều nền tóc và ít cần tẩy.',
      'Nâu trà sữa sáng hơn, có thể cần nâng nền để màu trong và đều.',
    ],
  },
  {
    id: '5',
    title: 'Review: găng tay nhuộm nitrile có đáng mua không?',
    excerpt:
      'So sánh nitrile và latex, ưu điểm khi pha thuốc và thao tác hoá chất.',
    category: pick('review-san-pham'),
    author: 'Salon Lab',
    publishedAt: '2026-03-08T12:00:00Z',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=60',
    content: [
      'Nitrile ít gây dị ứng, bám tay tốt và chịu hoá chất ổn.',
      'Khi nhuộm/uốn, găng tay giúp thao tác sạch và bảo vệ da tay.',
      'Chọn size vừa tay để không bị tuột khi gội/xả và massage.',
    ],
  },
]

