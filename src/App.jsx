import { useCallback, useMemo, useState } from 'react'
import {
  AREA_OPTIONS,
  CONTENT_TYPE_OPTIONS,
  getTourItems,
} from './services/tourService'
import { PlaceCard } from './components/PlaceCard'
import { PlaceModal } from './components/PlaceModal'
import { DesignSystemView } from './components/DesignSystemView'
import './App.css'

const FAVORITES_STORAGE_KEY = 'weekend-korea:favorites:v2'
const TOUR_ITEMS = getTourItems()
const VALID_CONTENT_IDS = new Set(TOUR_ITEMS.map((item) => item.contentid))

function loadFavoriteIds() {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item) => typeof item === 'string' && VALID_CONTENT_IDS.has(item),
    )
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
  const [activePageTab, setActivePageTab] = useState('explore')
  const [selectedArea, setSelectedArea] = useState('ALL')
  const [selectedType, setSelectedType] = useState('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState('all')
  const [selectedTour, setSelectedTour] = useState(null)
  const [favoriteIds, setFavoriteIds] = useState(() => loadFavoriteIds())

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds])

  const handleToggleFavorite = useCallback((contentid) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(contentid)
      const next = exists
        ? prev.filter((id) => id !== contentid)
        : [...prev, contentid]
      saveFavoriteIds(next)
      return next
    })
  }, [])

  const handleResetFilters = useCallback(() => {
    setSelectedArea('ALL')
    setSelectedType('ALL')
    setSearchQuery('')
  }, [])

  const handleRunScenario = useCallback((scenario) => {
    setActivePageTab('explore')
    setViewMode('all')

    if (scenario === 'normal') {
      setSelectedArea('ALL')
      setSelectedType('ALL')
      setSearchQuery('')
    } else if (scenario === 'festival') {
      setSelectedArea('ALL')
      setSelectedType('15')
      setSearchQuery('')
    } else if (scenario === 'empty') {
      setSelectedArea('1')
      setSelectedType('39')
      setSearchQuery('')
    } else if (scenario === 'noTel') {
      setSelectedArea('ALL')
      setSelectedType('ALL')
      setSearchQuery('축제')
    }
  }, [])

  const handleCloseModal = useCallback(() => {
    setSelectedTour(null)
  }, [])

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const hasActiveFilters =
    selectedArea !== 'ALL' ||
    selectedType !== 'ALL' ||
    normalizedQuery.length > 0

  const filteredTours = useMemo(() => {
    return TOUR_ITEMS.filter((tour) => {
      if (viewMode === 'favorites' && !favoriteSet.has(tour.contentid)) {
        return false
      }
      if (selectedArea !== 'ALL' && tour.areacode !== selectedArea) {
        return false
      }
      if (selectedType !== 'ALL' && tour.contenttypeid !== selectedType) {
        return false
      }
      if (normalizedQuery.length > 0) {
        const searchableText = [
          tour.title,
          tour.areaName,
          tour.contentTypeName,
          tour.addr1,
          tour.tel,
          tour.overview,
        ]
          .join(' ')
          .toLowerCase()

        if (!searchableText.includes(normalizedQuery)) {
          return false
        }
      }
      return true
    })
  }, [viewMode, favoriteSet, selectedArea, selectedType, normalizedQuery])

  const isEmptyFavoritesWithoutFilter =
    viewMode === 'favorites' && favoriteIds.length === 0 && !hasActiveFilters

  return (
    <div className="app-shell">
      <div className="container page-wrapper">
        {/* Top Mode Bar */}
        <div className="top-mode-bar">
          <div className="top-mode-meta">
            <span className="skill-pill">TourAPI KorService2 표준 호환</span>
            <span className="meta-caption">
              데이터: src/data/mockTours.json · 기준 문서: PRD.md
            </span>
          </div>

          <div className="page-tab-switcher" role="tablist" aria-label="화면 모드 전환">
            <button
              type="button"
              role="tab"
              aria-selected={activePageTab === 'explore'}
              className={`page-tab-btn ${activePageTab === 'explore' ? 'is-active' : ''}`}
              onClick={() => setActivePageTab('explore')}
            >
              ✨ 인터랙티브 화면
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activePageTab === 'system'}
              className={`page-tab-btn ${activePageTab === 'system' ? 'is-active' : ''}`}
              onClick={() => setActivePageTab('system')}
            >
              🎨 디자인 시스템 · 연동 구조
            </button>
          </div>
        </div>

        {activePageTab === 'explore' ? (
          <main className="explore-content">
            {/* Editorial Hero Card */}
            <header className="editorial-hero">
              <div className="hero-main">
                <div className="hero-copy">
                  <div className="hero-kicker-row">
                    <span className="edition-badge">VOL.01 · 주말 큐레이션</span>
                    <span className="kicker-text">
                      한국관광공사 공공데이터(TourAPI) 표준 구조 기반
                    </span>
                  </div>
                  <h1 className="hero-title">주말나들이 콕</h1>
                  <p className="hero-subtitle">
                    서울·부산·강원·제주의{' '}
                    <strong className="hero-highlight">공공데이터 기반 국내 관광·문화·축제·맛집</strong>
                    을 한곳에 모았습니다. 연인·친구와 이번 주말 떠날 후보지를 비교하고 찜해 보세요.
                  </p>
                </div>

                <nav className="collection-switcher" aria-label="목록 보기 전환">
                  <button
                    type="button"
                    className={`collection-btn collection-all ${viewMode === 'all' ? 'is-active' : ''}`}
                    onClick={() => setViewMode('all')}
                  >
                    전체 여행지 <span className="collection-count">{TOUR_ITEMS.length}</span>
                  </button>
                  <button
                    type="button"
                    className={`collection-btn collection-fav ${viewMode === 'favorites' ? 'is-active' : ''}`}
                    onClick={() => setViewMode('favorites')}
                  >
                    ♥ 찜한 여행지 <span className="collection-count">{favoriteIds.length}</span>
                  </button>
                </nav>
              </div>

              {/* PRD Acceptance Criteria Quick Simulator */}
              <div className="scenario-strip">
                <span className="scenario-label">🧪 PRD 확인 기준 원클릭 시연:</span>
                <div className="scenario-buttons">
                  <button
                    type="button"
                    className="scenario-btn"
                    onClick={() => handleRunScenario('normal')}
                  >
                    ① 전체 12곳 보기
                  </button>
                  <button
                    type="button"
                    className="scenario-btn"
                    onClick={() => handleRunScenario('festival')}
                  >
                    ② 축제공연행사 필터
                  </button>
                  <button
                    type="button"
                    className="scenario-btn scenario-warn"
                    onClick={() => handleRunScenario('empty')}
                  >
                    ③ 결과 0건 예외 화면
                  </button>
                  <button
                    type="button"
                    className="scenario-btn scenario-rose"
                    onClick={() => handleRunScenario('noTel')}
                  >
                    ④ 전화번호 누락·이미지 대체 확인
                  </button>
                </div>
              </div>
            </header>

            {/* Filter & Search Panel */}
            <section className="filter-panel" aria-label="여행지 검색 및 필터">
              <div className="search-box">
                <span className="search-icon" aria-hidden="true">
                  🔍
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="장소명, 지역, 주소, 설명 키워드 검색 (예: 경복궁, 무료, 박물관, 축제, 제주)"
                  aria-label="여행지 검색"
                  className="search-input"
                />
                {searchQuery.length > 0 ? (
                  <button
                    type="button"
                    className="search-clear-btn"
                    onClick={() => setSearchQuery('')}
                    aria-label="검색어 지우기"
                  >
                    지우기
                  </button>
                ) : null}
              </div>

              <div className="filter-group">
                <span className="filter-label">지역별</span>
                <div className="chip-row" role="group" aria-label="지역 필터">
                  {AREA_OPTIONS.map((area) => (
                    <button
                      key={area.code}
                      type="button"
                      className={`filter-chip ${selectedArea === area.code ? 'is-selected' : ''}`}
                      onClick={() => setSelectedArea(area.code)}
                      aria-pressed={selectedArea === area.code}
                    >
                      {area.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <span className="filter-label">카테고리</span>
                <div className="chip-row" role="group" aria-label="카테고리 필터">
                  {CONTENT_TYPE_OPTIONS.map((type) => (
                    <button
                      key={type.code}
                      type="button"
                      className={`filter-chip ${selectedType === type.code ? 'is-selected' : ''}`}
                      onClick={() => setSelectedType(type.code)}
                      aria-pressed={selectedType === type.code}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Results Bar */}
            <div className="results-bar">
              <p className="results-count">
                {viewMode === 'favorites' ? '찜한 후보지 중 ' : '조건에 맞는 여행지 '}
                <strong>{filteredTours.length}곳</strong>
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

            {/* Cards Grid or Empty State */}
            {filteredTours.length > 0 ? (
              <section className="places-grid" aria-label="관광지 추천 목록">
                {filteredTours.map((tour) => (
                  <PlaceCard
                    key={tour.contentid}
                    tour={tour}
                    isFavorite={favoriteSet.has(tour.contentid)}
                    onToggleFavorite={handleToggleFavorite}
                    onSelectTour={setSelectedTour}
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
                    : '다른 지역이나 카테고리를 선택하거나 검색어를 초기화해 다시 찾아보세요.'}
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
        ) : (
          <main className="explore-content">
            <DesignSystemView />
          </main>
        )}
      </div>

      <footer className="site-footer">
        <div className="container">
          <p>
            주말나들이 콕 · 한국관광공사 TourAPI(KorService2) 표준 구조 기반 주말 국내 여행 탐색기
          </p>
        </div>
      </footer>

      {selectedTour !== null ? (
        <PlaceModal
          tour={selectedTour}
          isFavorite={favoriteSet.has(selectedTour.contentid)}
          onToggleFavorite={handleToggleFavorite}
          onClose={handleCloseModal}
        />
      ) : null}
    </div>
  )
}

export default App
