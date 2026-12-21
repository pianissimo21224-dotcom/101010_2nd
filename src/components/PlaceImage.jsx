import { useState } from 'react'

const CATEGORY_THEMES = {
  '자연·힐링': {
    gradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 50%, #bae6fd 100%)',
    accent: '#047857',
    iconLabel: '숲과 바다 힐링',
  },
  '감성·포토스팟': {
    gradient: 'linear-gradient(135deg, #ffedd5 0%, #fed7aa 50%, #fecdd3 100%)',
    accent: '#c2410c',
    iconLabel: '감성 포토스팟',
  },
  '야경·데이트': {
    gradient: 'linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 50%, #ddd6fe 100%)',
    accent: '#4338ca',
    iconLabel: '달빛 야경 데이트',
  },
  '문화·체험': {
    gradient: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 50%, #fed7aa 100%)',
    accent: '#b45309',
    iconLabel: '문화·전통 체험',
  },
  '로컬·미식': {
    gradient: 'linear-gradient(135deg, #ffe4e6 0%, #fecdd3 50%, #fde68a 100%)',
    accent: '#be123c',
    iconLabel: '로컬 미식·야간 산책',
  },
}

const DEFAULT_THEME = {
  gradient: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
  accent: '#334155',
  iconLabel: '국내 추천 여행지',
}

export function PlaceImage({ imageUrl, name, category, className = '' }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const trimmedUrl = typeof imageUrl === 'string' ? imageUrl.trim() : ''
  const showFallback = !trimmedUrl || failedSrc === trimmedUrl
  const theme = CATEGORY_THEMES[category] || DEFAULT_THEME

  if (showFallback) {
    return (
      <div
        className={`place-image-fallback ${className}`}
        style={{ background: theme.gradient, color: theme.accent }}
        role="img"
        aria-label={`${name} 기본 대체 이미지`}
        data-testid="image-fallback"
      >
        <div className="fallback-illustration" aria-hidden="true">
          <svg
            width="44"
            height="44"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
            <circle cx="12" cy="13" r="3.2" />
          </svg>
        </div>
        <span className="fallback-theme-tag">{theme.iconLabel}</span>
        <span className="fallback-caption">대표 이미지 준비 중 · 기본 테마 프리뷰</span>
      </div>
    )
  }

  return (
    <img
      src={trimmedUrl}
      alt={name}
      className={`place-image ${className}`}
      loading="lazy"
      onError={() => setFailedSrc(trimmedUrl)}
    />
  )
}
