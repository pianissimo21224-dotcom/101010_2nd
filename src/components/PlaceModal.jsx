import { useEffect } from 'react'
import { PlaceImage } from './PlaceImage'

export function PlaceModal({ place, isFavorite, onToggleFavorite, onClose }) {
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

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="presentation"
    >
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
            imageUrl={place.imageUrl}
            name={place.name}
            category={place.category}
            className="modal-image"
          />
          <div className="card-top-badges">
            <span className="badge-region">{place.region}</span>
            <span className="badge-category">{place.category}</span>
          </div>
        </div>

        <div className="modal-content">
          <h2 id="modal-place-title" className="modal-title">
            {place.name}
          </h2>
          <p className="modal-summary">{place.summary}</p>

          <section className="modal-support-box" aria-label="정부 및 지자체 여행 지원 혜택">
            <div className="support-box-header">
              <span className="support-pill">정부·지자체 여행 지원 혜택</span>
              <span className="support-org">{place.supportOrg}</span>
            </div>
            <p className="support-highlight">🎁 {place.supportBadge}</p>
            <p className="support-detail">{place.supportDetail}</p>
            <div className="support-howto">
              <strong>이용 방법:</strong> {place.supportHowTo}
            </div>
          </section>

          <section className="modal-info-list" aria-label="나들이 이용 정보">
            <div className="info-row">
              <span className="info-label">📍 위치 안내</span>
              <span className="info-value">{place.address}</span>
            </div>
            <div className="info-row">
              <span className="info-label">🕒 운영 시간</span>
              <span className="info-value">{place.hours}</span>
            </div>
            <div className="info-row">
              <span className="info-label">💑 커플·친구 팁</span>
              <span className="info-value">{place.coupleTip}</span>
            </div>
          </section>

          <div className="card-tags modal-tags">
            {place.tags.map((tag) => (
              <span key={tag} className="tag-chip">
                #{tag}
              </span>
            ))}
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className={`modal-favorite-btn ${isFavorite ? 'is-active' : ''}`}
              onClick={() => onToggleFavorite(place.id)}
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
