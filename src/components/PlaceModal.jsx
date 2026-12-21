import { useEffect } from 'react'
import { PlaceImage } from './PlaceImage'

export function PlaceModal({ tour, isFavorite, onToggleFavorite, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const hasTel = tour.tel.length > 0
  const hasCoords = tour.mapx.length > 0 && tour.mapy.length > 0

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-place-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="상세 창 닫기"
        >
          ✕
        </button>

        <div className="modal-media">
          <PlaceImage
            imageUrl={tour.firstimage}
            title={tour.title}
            contenttypeid={tour.contenttypeid}
            contentTypeName={tour.contentTypeName}
            className="modal-image"
          />
          <div className="card-top-badges">
            <span className="badge-region">{tour.areaName}</span>
            <span className="badge-category">{tour.contentTypeName}</span>
          </div>
        </div>

        <div className="modal-content">
          <h2 id="modal-place-title" className="modal-title">
            {tour.title}
          </h2>
          <p className="modal-summary">{tour.overview}</p>

          <section className="modal-support-ticket" aria-label="한국관광공사 공공데이터 표준 정보">
            <div className="support-box-header">
              <span className="support-pill">TourAPI KorService2 표준 정보</span>
              <span className="support-org">콘텐츠 ID #{tour.contentid}</span>
            </div>

            <div className="ticket-meta-grid">
              <div className="ticket-meta-item">
                <span className="ticket-meta-label">지역 (areacode)</span>
                <span className="ticket-meta-value">
                  {tour.areaName} ({tour.areacode})
                </span>
              </div>
              <div className="ticket-meta-item">
                <span className="ticket-meta-label">분류 (contenttypeid)</span>
                <span className="ticket-meta-value">
                  {tour.contentTypeName} ({tour.contenttypeid})
                </span>
              </div>
            </div>

            <div className="support-howto">
              <strong>공공데이터 연동 안내:</strong> 현재 화면은 한국관광공사 TourAPI 표준 구조의
              가상 데이터(<code>mockTours.json</code>)로 동작 중이며, 실제 API 키 연결 시 최신
              사진·행사 정보가 자동 반영됩니다.
            </div>
          </section>

          <section className="modal-info-list" aria-label="이용 및 위치 정보">
            <div className="info-row">
              <span className="info-label">📍 주소</span>
              <span className="info-value">{tour.addr1 || '주소 정보 없음'}</span>
            </div>
            <div className="info-row">
              <span className="info-label">📞 전화번호</span>
              <span className="info-value">
                {hasTel ? (
                  <a href={`tel:${tour.tel}`} className="tel-link">
                    {tour.tel}
                  </a>
                ) : (
                  <span className="empty-field-badge" data-testid="modal-tel-empty">
                    전화번호 정보 없음
                  </span>
                )}
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">🗺️ 위치 좌표</span>
              <span className="info-value">
                {hasCoords
                  ? `위도 ${tour.mapy} · 경도 ${tour.mapx} (외부 지도 SDK 연동 예정)`
                  : '좌표 정보 없음'}
              </span>
            </div>
          </section>

          <div className="modal-actions">
            <button
              type="button"
              className={`modal-favorite-btn ${isFavorite ? 'is-active' : ''}`}
              onClick={() => onToggleFavorite(tour.contentid)}
              aria-pressed={isFavorite}
            >
              {isFavorite ? '♥ 찜한 여행지 (해제)' : '♡ 관심 여행지 찜하기'}
            </button>
            <button
              type="button"
              className="modal-secondary-btn"
              onClick={onClose}
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
