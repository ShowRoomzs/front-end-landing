// 버튼 모양 — 브랜드 · 인플루언서 모두 같은 분홍이다(검정 버튼은 쓰지 않는다).

const BASE = "flex items-center justify-center whitespace-nowrap"

export const PRIMARY = `btn-primary ${BASE} bg-accent font-bold text-white`
export const OUTLINE = `btn-outline ${BASE} border border-gray-3 bg-white text-ink`

/** 첫 화면 · 신청 안내의 큰 버튼 */
export const LARGE =
  "box-border min-h-14 font-bold rounded-xl px-8 text-[17px] max-pc:min-h-[54px] max-pc:flex-[1_1_auto] max-pc:px-5 max-[374px]:px-3 max-[374px]:text-[15px]"
/** 헤더 오른쪽 버튼 */
export const HEADER =
  "box-border min-h-11 rounded-[10px] text-[15px] max-pc:min-h-10"
