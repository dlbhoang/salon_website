import { salonServices } from '../data/salonServices.js'
import { formatVnd } from '../utils/money.js'

export function SalonServicesPage() {
  return (
    <div>
      <div className="pageTitle">
        <h1>Dịch vụ salon</h1>
        <div className="muted">Giá tham khảo • Có thể thay đổi theo độ dài/chất tóc</div>
      </div>

      <div className="cards">
        {salonServices.map((s) => (
          <div key={s.id} className="card">
            <div className="card__body">
              <div className="pill pill--muted">{s.durationMin} phút</div>
              <div className="card__title">{s.name}</div>
              <div className="muted">{s.highlight}</div>
              <div className="card__price">Từ {formatVnd(s.priceFrom)}</div>
              <button className="btn btn--full" type="button" onClick={() => alert('Demo: đặt lịch')}>
                Đặt lịch
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

