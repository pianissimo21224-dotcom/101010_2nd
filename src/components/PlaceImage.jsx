import { useState } from 'react'

const CONTENT_TYPE_THEMES = {
  '12': {
    gradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 52%, #bae6fd 100%)',
    accent: '#047857',
    icon: '⛰️',
    label: '관광지',
  },
  '14': {
    gradient: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 52%, #fed7aa 100%)',
    accent: '#b45309',
    icon: '🏛️',
    label: '문화시설',
  },
  '15': {
    gradient: 'linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 52%, #ddd6fe 100%)',
    accent: '#4338ca',
    icon: '🏮',
    label: '축제공연행사',
  },
  '39': {
    gradient: 'linear-gradient(135deg, #ffe4e6 0%, #fecdd3 52%, #fde68a 100%)',
    accent: '#be123c',
    icon: '🍜',
    label: '음식점',
  },
}

const DEFAULT_THEME = {
  gradient: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
  accent: '#334155',
  icon: '📷',
  label: '국내 여행지',
}

export function PlaceImage({
  imageUrl,
  title,
  contenttypeid,
  contentTypeName,
  className = '',
}) {
  const [failedSrc, setFailedSrc] = useState(null)
  const trimmedUrl = typeof imageUrl === 'string' ? imageUrl.trim() : ''
  const showFallback = !trimmedUrl || failedSrc === trimmedUrl
  const theme = CONTENT_TYPE_THEMES[contenttypeid] || DEFAULT_THEME
  const categoryLabel = contentTypeName || theme.label

  if (showFallback) {
    return (
      <div
        className={`place-image-fallback ${className}`}
        style={{ background: theme.gradient, color: theme.accent }}
        role="img"
        aria-label={`${title} 기본 대체 이미지`}
        data-testid="image-fallback"
      >
        <div className="fallback-illustration" aria-hidden="true">
          {theme.icon}
        </div>
        <span className="fallback-theme-tag">{categoryLabel} 기본 프리뷰</span>
        <span className="fallback-caption">대표 이미지 준비 중 (TourAPI 이미지 미제공)</span>
      </div>
    )
  }

  return (
    <img
      src={trimmedUrl}
      alt={title}
      className={`place-image ${className}`}
      loading="lazy"
      onError={() => setFailedSrc(trimmedUrl)}
    />
  )
}
