# 🇰🇷 주말나들이 콕 (Weekend Korea)

> **한국관광공사 공공데이터(TourAPI KorService2) 표준 구조 기반 주말 국내 관광지 추천·탐색 웹 서비스**

서울·부산·강원·제주의 국내 대표 관광지·문화시설·축제공연행사·음식점 정보를 한곳에서 필터·검색하고, 상세 정보 확인 및 관심 후보지 찜하기를 지원하는 React + Vite 프론트엔드 웹 애플리케이션입니다.

- **배포 주소 (Cloudflare Workers):** https://101010-2nd.pianissimo21224.workers.dev
- **제품 기획서(PRD):** [PRD.md](./PRD.md)
- **디자인 스킬:** [.agents/skills/frontend-design/SKILL.md](./.agents/skills/frontend-design/SKILL.md)

---

## ✨ 주요 기능 (MVP)

1. **TourAPI 표준 지역·카테고리 필터 및 실시간 검색**
   - 지역(`areacode`): `전체`, `서울(1)`, `부산(6)`, `강원(32)`, `제주(39)`
   - 카테고리(`contenttypeid`): `전체`, `관광지(12)`, `문화시설(14)`, `축제공연행사(15)`, `음식점(39)`
   - 장소명·지역·주소·전화번호·설명 통합 실시간 키워드 검색
2. **상세 정보 모달 (티켓형 TourAPI 메타 박스)**
   - 카드 클릭 시 소개(`overview`), 콘텐츠 ID·지역코드·유형코드, 주소(`addr1`), 전화번호(`tel`), 좌표(`mapy`·`mapx`) 표시 (`✕`, 배경 클릭, `ESC` 닫기)
3. **관심 여행지 찜하기 (`localStorage` 영구 저장)**
   - 하트(`♥`) 토글 및 상단 `♥ 찜한 여행지` 탭 모아보기 (`weekend-korea:favorites:v2`)
4. **빈 값·예외 상태 완벽 대응**
   - 검색·필터 결과 0건 시 `"조건에 맞는 주말 여행지가 없어요"` 안내 및 **`필터 초기화`** 버튼 제공
   - 이미지 누락(`firstimage: ""`)·오류 시 4대 카테고리별 기본 대체 프리뷰 자동 표시
   - 전화번호 누락(`tel: ""`) 시 **`전화번호 정보 없음`** 안전 표시

---

## 🛠️ 기술 스택 및 프로젝트 구조

- **Frontend:** React 19, Vite 8 (JavaScript)
- **Lint:** Oxlint
- **Storage:** Browser `localStorage` (`weekend-korea:favorites:v2`)

```text
101010_2nd/
├── PRD.md                                  # 1페이지 제품 기획서 (현재 코드 기준 현행화)
├── README.md                               # 프로젝트 소개 및 실행 안내
├── .agents/skills/frontend-design/SKILL.md # 에디토리얼 UI 디자인 스킬
├── index.html                              # 웹페이지 진입점
└── src/
    ├── App.jsx                             # 필터·검색·탭 전환·찜 상태·원클릭 시연
    ├── App.css                             # 에디토리얼 매거진 및 반응형 스타일
    ├── index.css                           # 전역 디자인 토큰 및 한글 타이포그래피
    ├── data/
    │   └── mockTours.json                  # TourAPI KorService2 표준 가상 데이터 12건
    ├── services/
    │   └── tourService.js                  # 코드 매핑·정규화 및 데이터 로드 계층
    └── components/
        ├── PlaceCard.jsx                   # 관광지 카드 (주소·전화번호 빈 값 처리)
        ├── PlaceModal.jsx                  # TourAPI 상세 정보 티켓 모달
        ├── PlaceImage.jsx                  # 4대 카테고리별 이미지 대체(Fallback) UI
        └── DesignSystemView.jsx            # 디자인 시스템 및 연동 구조 안내 탭
```

---

## 🚀 로컬 실행 및 빌드 방법

```bash
# 1. 패키지 설치
npm install

# 2. 로컬 개발 서버 실행 (http://localhost:5173)
npm run dev

# 3. 코드 검사 및 배포용 빌드 (dist 폴더 생성)
npm run lint
npm run build
```
