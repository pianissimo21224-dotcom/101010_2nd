import { PlaceImage } from './PlaceImage'

export function PlaceCard({ tour, isFavorite, onToggleFavorite, onSelectTour }) {
  const handleCardKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelectTour(tour)
    }
  }

  const handleFavoriteClick = (event) => {
    event.stopPropagation()
    onToggleFavorite(tour.contentid)
  }

  const hasTel = tour.tel.length > 0

  return (
    <article
      className="place-card"
      onClick={() => onSelectTour(tour)}
      onKeyDown={handleCardKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`${tour.title} 상세 정보 보기`}
    >
      <div className="card-media">
        <PlaceImage
          imageUrl={tour.firstimage}
          title={tour.title}
          contenttypeid={tour.contenttypeid}
          contentTypeName={tour.contentTypeName}
        />
        <div className="card-top-badges">
          <span className="badge-region">{tour.areaName}</span>
          <span className="badge-category">{tour.contentTypeName}</span>
        </div>
        <button
          type="button"
          className={`favorite-btn ${isFavorite ? 'is-active' : ''}`}
          onClick={handleFavoriteClick}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite ? `${tour.title} 관심 여행지 해제` : `${tour.title} 관심 여행지 찜하기`
          }
        >
          <span aria-hidden="true">{isFavorite ? '♥' : '♡'}</span>
        </button>
      </div>

      <div className="card-body">
        <div className="support-badge">
          <span aria-hidden="true">🏛️</span>
          <span>
            한국관광공사 TourAPI · #{tour.contentid}
          </span>
        </div>

        <h3 className="card-title">{tour.title}</h3>
        <p className="card-summary">{tour.overview}</p>

        <div className="card-meta-stack">
          <p className="card-meta-line" title={tour.addr1}>
            <span aria-hidden="true">📍</span>
            <span>{tour.addr1 || '주소 정보 없음'}</span>
          </p>
          <p
            className={`card-meta-line ${hasTel ? '' : 'is-empty-meta'}`}
            data-testid={hasTel ? 'card-tel' : 'card-tel-empty'}
          >
            <span aria-hidden="true">📞</span>
            <span>{hasTel ? tour.tel : '전화번호 정보 없음'}</span>
          </p>
        </div>

        <div className="card-footer">
          <span className="card-org">
            지역코드 {tour.areacode} · 유형 {tour.contenttypeid}
          </span>
          <span className="card-more">상세 정보 보기 →</span>
        </div>
      </div>
    </article>
  )
}
