import { PlaceImage } from './PlaceImage'

export function PlaceCard({ place, isFavorite, onToggleFavorite, onSelectPlace }) {
  const handleCardKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelectPlace(place)
    }
  }

  const handleFavoriteClick = (event) => {
    event.stopPropagation()
    onToggleFavorite(place.id)
  }

  return (
    <article
      className="place-card"
      onClick={() => onSelectPlace(place)}
      onKeyDown={handleCardKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`${place.name} 상세 혜택 보기`}
    >
      <div className="card-media">
        <PlaceImage
          imageUrl={place.imageUrl}
          name={place.name}
          category={place.category}
        />
        <div className="card-top-badges">
          <span className="badge-region">{place.region}</span>
          <span className="badge-category">{place.category}</span>
        </div>
        <button
          type="button"
          className={`favorite-btn ${isFavorite ? 'is-active' : ''}`}
          onClick={handleFavoriteClick}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite ? `${place.name} 관심 여행지 해제` : `${place.name} 관심 여행지 찜하기`
          }
        >
          <span aria-hidden="true">{isFavorite ? '♥' : '♡'}</span>
        </button>
      </div>

      <div className="card-body">
        <div className="support-badge" title={place.supportBadge}>
          <span className="support-icon" aria-hidden="true">
            🎁
          </span>
          <span>{place.supportBadge}</span>
        </div>

        <h3 className="card-title">{place.name}</h3>
        <p className="card-summary">{place.summary}</p>

        <div className="card-tags" aria-label="관련 키워드">
          {place.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="tag-chip">
              #{tag}
            </span>
          ))}
        </div>

        <div className="card-footer">
          <span className="card-org">{place.supportOrg}</span>
          <span className="card-more">혜택·상세 보기 →</span>
        </div>
      </div>
    </article>
  )
}
