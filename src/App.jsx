import { useCallback, useMemo, useState } from 'react'
import { CATEGORIES, PLACES, REGIONS } from './data/places'
import { PlaceCard } from './components/PlaceCard'
import { PlaceModal } from './components/PlaceModal'
import './App.css'

const FAVORITES_STORAGE_KEY = 'weekend-korea:favorites:v1'

function loadFavoriteIds() {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed)
      ? parsed.filter((item) => typeof item === 'string')
      : []
  } catch {
    return []
  }
}

function saveFavoriteIds(ids) {
  try {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // Ignore storage quota or private-mode write failures
  }
}

function App() {
  const [selectedRegion, setSelectedRegion] = useState('전체')
  const [selectedCategory, setSelectedCategory] = useState('전체')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState('all')
  const [selectedPlace, setSelectedPlace] = useState(null)
  const [favoriteIds, setFavoriteIds] = useState(() => loadFavoriteIds())

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds])

  const handleToggleFavorite = useCallback((placeId) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(placeId)
      const next = exists
        ? prev.filter((id) => id !== placeId)
        : [...prev, placeId]
      saveFavoriteIds(next)
      return next
    })
  }, [])

  const handleResetFilters = useCallback(() => {
    setSelectedRegion('전체')
    setSelectedCategory('전체')
    setSearchQuery('')
  }, [])

  const handleCloseModal = useCallback(() => {
    setSelectedPlace(null)
  }, [])

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const hasActiveFilters =
    selectedRegion !== '전체' ||
    selectedCategory !== '전체' ||
    normalizedQuery.length > 0

  const filteredPlaces = useMemo(() => {
    return PLACES.filter((place) => {
      if (viewMode === 'favorites' && !favoriteSet.has(place.id)) {
        return false
      }
      if (selectedRegion !== '전체' && place.region !== selectedRegion) {
        return false
      }
      if (selectedCategory !== '전체' && place.category !== selectedCategory) {
        return false
      }
      if (normalizedQuery.length > 0) {
        const searchableText = [
          place.name,
          place.region,
          place.category,
          place.summary,
          place.supportBadge,
          place.supportOrg,
          place.tags.join(' '),
        ]
          .join(' ')
          .toLowerCase()

        if (!searchableText.includes(normalizedQuery)) {
          return false
        }
      }
      return true
    })
  }, [viewMode, favoriteSet, selectedRegion, selectedCategory, normalizedQuery])

  const isEmptyFavoritesWithoutFilter =
    viewMode === 'favorites' && favoriteIds.length === 0 && !hasActiveFilters

  return (
    <div className="app-shell">
      <header className="hero-header">
        <div className="container">
          <div className="hero-top-row">
            <span className="gov-kicker">
              🇰🇷 문체부 · 한국관광공사 · 지자체 여행 지원 혜택 큐레이션
            </span>
          </div>

          <div className="hero-main">
            <div className="hero-copy">
              <h1 className="hero-title">주말나들이 콕</h1>
              <p className="hero-subtitle">
                흩어져 있는 <strong>정부·지자체 여행 지원 혜택</strong>을 한곳에 모았어요.
                연인·친구와 가볍게 떠나기 좋은 주말 국내 관광지를 골라 찜해 보세요.
              </p>
            </div>

            <nav className="view-tabs" aria-label="목록 보기 전환">
              <button
                type="button"
                className={`view-tab ${viewMode === 'all' ? 'is-active' : ''}`}
                onClick={() => setViewMode('all')}
              >
                전체 여행지 <span className="tab-count">{PLACES.length}</span>
              </button>
              <button
                type="button"
                className={`view-tab ${viewMode === 'favorites' ? 'is-active' : ''}`}
                onClick={() => setViewMode('favorites')}
              >
                ♥ 찜한 여행지 <span className="tab-count">{favoriteIds.length}</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="container main-content">
        <section className="filter-panel" aria-label="여행지 검색 및 필터">
          <div className="search-box">
            <span className="search-icon" aria-hidden="true">
              🔍
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="여행지명, 지역, 지원 혜택으로 검색 (예: 관광주민증, 무료, 야경, 경주)"
              aria-label="여행지 및 정부 지원 혜택 검색"
              className="search-input"
            />
            {searchQuery.length > 0 ? (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="검색어 지우기"
              >
                ✕
              </button>
            ) : null}
          </div>

          <div className="filter-group">
            <span className="filter-label">권역별</span>
            <div className="chip-row" role="group" aria-label="지역 필터">
              {REGIONS.map((region) => (
                <button
                  key={region}
                  type="button"
                  className={`filter-chip ${selectedRegion === region ? 'is-selected' : ''}`}
                  onClick={() => setSelectedRegion(region)}
                  aria-pressed={selectedRegion === region}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-label">감성 테마</span>
            <div className="chip-row" role="group" aria-label="감성 테마 카테고리 필터">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-chip ${selectedCategory === category ? 'is-selected' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={selectedCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="results-bar">
          <p className="results-count">
            {viewMode === 'favorites' ? '찜한 후보지 중 ' : '조건에 맞는 지원 여행지 '}
            <strong>{filteredPlaces.length}곳</strong>
          </p>
          {hasActiveFilters ? (
            <button
              type="button"
              className="reset-link-btn"
              onClick={handleResetFilters}
            >
              필터·검색 초기화 ↺
            </button>
          ) : null}
        </div>

        {filteredPlaces.length > 0 ? (
          <section className="places-grid" aria-label="관광지 추천 목록">
            {filteredPlaces.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                isFavorite={favoriteSet.has(place.id)}
                onToggleFavorite={handleToggleFavorite}
                onSelectPlace={setSelectedPlace}
              />
            ))}
          </section>
        ) : (
          <section className="empty-state" aria-live="polite">
            <div className="empty-icon" aria-hidden="true">
              {isEmptyFavoritesWithoutFilter ? '💌' : '🧭'}
            </div>
            <h2 className="empty-title">
              {isEmptyFavoritesWithoutFilter
                ? '아직 찜한 관심 여행지가 없어요'
                : '조건에 맞는 주말 여행지가 없어요'}
            </h2>
            <p className="empty-desc">
              {isEmptyFavoritesWithoutFilter
                ? '마음에 드는 여행지 카드의 하트(♡)를 눌러 연인·친구와 함께 볼 후보지를 모아 보세요.'
                : '다른 지역이나 감성 테마를 선택하거나 검색어를 초기화해 다시 찾아보세요.'}
            </p>
            {isEmptyFavoritesWithoutFilter ? (
              <button
                type="button"
                className="empty-action-btn"
                onClick={() => setViewMode('all')}
              >
                전체 여행지 둘러보기
              </button>
            ) : (
              <button
                type="button"
                className="empty-action-btn"
                onClick={handleResetFilters}
              >
                필터 초기화
              </button>
            )}
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>
            주말나들이 콕 · 정부·지자체 여행 지원 혜택 안내 서비스 (방문 전 각 기관·앱의 최신 운영 기간을 확인해 주세요)
          </p>
        </div>
      </footer>

      {selectedPlace !== null ? (
        <PlaceModal
          place={selectedPlace}
          isFavorite={favoriteSet.has(selectedPlace.id)}
          onToggleFavorite={handleToggleFavorite}
          onClose={handleCloseModal}
        />
      ) : null}
    </div>
  )
}

export default App
