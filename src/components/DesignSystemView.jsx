export function DesignSystemView() {
  return (
    <div className="design-system-view">
      <section className="ds-card">
        <h2 className="ds-heading">1. 컨셉 &amp; 시각적 방향성 (Editorial Travel Curation)</h2>
        <p className="ds-lead">
          한국관광공사 공공데이터(<strong>TourAPI KorService2</strong>) 표준 구조의 정보를
          대학생·커플이 주말 나들이를 고르듯 편하게 탐색할 수 있도록{' '}
          <strong>&lsquo;에디토리얼 여행 매거진 + 공공 정보 티켓&rsquo;</strong> 스타일로
          설계했습니다. 신뢰감을 주는 <strong>에메랄드 틸</strong>과 관심 후보지를 표시하는{' '}
          <strong>코랄 로즈</strong> 두 가지 포인트 컬러만 절제해 사용합니다.
        </p>

        <div className="ds-token-grid">
          <div className="ds-token-box">
            <div className="ds-token-title">
              <span className="ds-swatch ds-swatch-primary" aria-hidden="true" />
              <span>Primary · 공공 정보 (#059669)</span>
            </div>
            <p className="ds-token-desc">
              TourAPI 분류 배지, 선택된 지역·카테고리 필터 칩, 상세 모달의 점선 티켓 박스에 사용
            </p>
          </div>

          <div className="ds-token-box">
            <div className="ds-token-title">
              <span className="ds-swatch ds-swatch-accent" aria-hidden="true" />
              <span>Accent · 관심 찜하기 (#E11D48)</span>
            </div>
            <p className="ds-token-desc">
              카드 우측 상단 하트 버튼 및 상단 &lsquo;찜한 여행지&rsquo; 모아보기 카운트에 사용
            </p>
          </div>

          <div className="ds-token-box">
            <div className="ds-token-title">
              <span className="ds-swatch ds-swatch-typo" aria-hidden="true" />
              <span>TourAPI 코드 매핑 계층</span>
            </div>
            <p className="ds-token-desc">
              <code>areacode</code>(1·6·32·39)와 <code>contenttypeid</code>(12·14·15·39)를{' '}
              <code>tourService.js</code>에서 한글 라벨로 변환
            </p>
          </div>
        </div>
      </section>

      <div className="ds-two-col">
        <section className="ds-card">
          <h3 className="ds-subheading">2. TourAPI 표준 데이터 연동 구조</h3>
          <ul className="ds-list">
            <li>
              <strong>데이터 분리 계층:</strong> <code>src/services/tourService.js</code>가{' '}
              <code>src/data/mockTours.json</code>을 불러와 정규화하므로, 내일 실제 공공 API 연동 시
              서비스 파일 1곳만 교체하면 됩니다.
            </li>
            <li>
              <strong>4개 지역 · 4개 카테고리:</strong> 서울(1), 부산(6), 강원(32), 제주(39) 각
              3곳씩 총 12곳을 관광지(12), 문화시설(14), 축제공연행사(15), 음식점(39)으로 균등
              구성했습니다.
            </li>
            <li>
              <strong>표준 필드 10종:</strong> <code>contentid</code>, <code>contenttypeid</code>,{' '}
              <code>areacode</code>, <code>title</code>, <code>addr1</code>, <code>tel</code>,{' '}
              <code>mapx</code>, <code>mapy</code>, <code>firstimage</code>, <code>overview</code>
            </li>
          </ul>
        </section>

        <section className="ds-card">
          <h3 className="ds-subheading">3. 빈 값·예외 상태 UX 규칙</h3>
          <ul className="ds-list">
            <li>
              <strong>검색·필터 결과 0건:</strong> 빈 화면(백지) 대신{' '}
              <code>&quot;조건에 맞는 주말 여행지가 없어요&quot;</code> 안내 문구와 원클릭{' '}
              <code>필터 초기화</code> 버튼 제공
            </li>
            <li>
              <strong>이미지 누락 (<code>firstimage: &quot;&quot;</code>):</strong> 깨진 아이콘 대신
              TourAPI 4개 카테고리별 전용 색상·아이콘 프리뷰 카드를 자동 표시
            </li>
            <li>
              <strong>전화번호 누락 (<code>tel: &quot;&quot;</code>):</strong> 빈 칸이나 깨진 전화
              링크 대신 <code>전화번호 정보 없음</code> 안내 라벨을 안전하게 표시
            </li>
          </ul>
        </section>
      </div>
    </div>
  )
}
