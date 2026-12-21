import mockToursData from '../data/mockTours.json'

export const AREA_OPTIONS = [
  { code: 'ALL', label: '전체' },
  { code: '1', label: '서울' },
  { code: '6', label: '부산' },
  { code: '32', label: '강원' },
  { code: '39', label: '제주' },
]

export const CONTENT_TYPE_OPTIONS = [
  { code: 'ALL', label: '전체' },
  { code: '12', label: '관광지' },
  { code: '14', label: '문화시설' },
  { code: '15', label: '축제공연행사' },
  { code: '39', label: '음식점' },
]

export const AREA_LABELS = {
  '1': '서울',
  '6': '부산',
  '32': '강원',
  '39': '제주',
}

export const CONTENT_TYPE_LABELS = {
  '12': '관광지',
  '14': '문화시설',
  '15': '축제공연행사',
  '39': '음식점',
}

export function normalizeTourItem(raw) {
  const contentid = String(raw.contentid ?? '').trim()
  const areacode = String(raw.areacode ?? '').trim()
  const contenttypeid = String(raw.contenttypeid ?? '').trim()

  return {
    contentid,
    contenttypeid,
    areacode,
    areaName: AREA_LABELS[areacode] || '기타 지역',
    contentTypeName: CONTENT_TYPE_LABELS[contenttypeid] || '기타',
    title: String(raw.title ?? '').trim(),
    addr1: String(raw.addr1 ?? '').trim(),
    tel: String(raw.tel ?? '').trim(),
    mapx: String(raw.mapx ?? '').trim(),
    mapy: String(raw.mapy ?? '').trim(),
    firstimage: String(raw.firstimage ?? '').trim(),
    overview: String(raw.overview ?? '').trim(),
  }
}

/**
 * 내일 실제 한국관광공사 TourAPI(KorService2)를 연동할 때
 * 이 함수 내부만 API fetch 호출로 교체하면 화면 컴포넌트는 그대로 동작합니다.
 */
export function getTourItems() {
  const rawItems = Array.isArray(mockToursData?.items) ? mockToursData.items : []
  return rawItems.map(normalizeTourItem)
}
