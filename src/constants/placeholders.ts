// Placeholder copy from the design, shown as-is until the real text is
// decided. Replace a value here and every page that uses it updates.

export const PLACEHOLDER = {
  // Footer — business information not yet issued (the rest is in business.ts)
  legalNotice: "[법률 검토 후 확정 문구]",

  // FAQ answers
  feePolicy: "정식 오픈 후 거래 수수료 2%", // 2026-12-16 대표
  launchSchedule: "2027년 1월 정식 오픈 예정", // 2026-12-16 대표
  // 12-19 대표: 신청 조건 · 정산 · 세무 문구 · 예시 카드는 약관(파트너센터 v1.3 · 쇼룸스튜디오 v1.3) 기준으로 채운다.
  // 연결 방식 · 모집 기간 · 신청 대상 · 초기 혜택은 정해질 때까지 「[...]」로 두고 화면에서 숨긴다(decided).
  brandReviewCriteria:
    "유효한 사업자등록이 있는 법인 · 개인사업자 · 간이과세자라면 신청할 수 있고, 운영팀 심사 후 승인됩니다.", // 파트너센터 약관 제7조②
  brandMatching: "[베타 기간 인플루언서 연결 방식 입력]",
  // 쇼룸스튜디오 약관 제7조② · 제9조
  influencerEligibility:
    "팔로워 수 기준은 따로 없습니다. 만 19세 이상으로 본인확인을 마치면 신청할 수 있고, 운영팀 심사 후 승인됩니다.",
  // 쇼룸스튜디오 약관 제20조① · 제21조②
  influencerSettlement:
    "공동구매가 끝나고 모든 주문이 마무리되면 정산서가 만들어집니다. 3영업일 동안 금액을 확인한 뒤 확정되고, 확정일부터 3영업일 안에 등록한 계좌로 입금됩니다.",
  // 쇼룸스튜디오 약관 제6조⑤ · 제21조⑤ · 현금영수증 제출 기한(12.22 대표 결정 S-4)
  influencerTax:
    "네, 참여할 수 있습니다. 사업자가 아니면 리워드에서 소득세 · 지방소득세 3.3%를 원천징수한 뒤 지급하고 원천징수영수증을 발급합니다. 사업자라면 리워드 전액을 받고 세금계산서를 발행해 제출합니다. 세금계산서를 발행할 수 없는 간이과세자는 입금 후 5일 안에 현금영수증을 제출합니다. 리워드를 반복해서 받으면 사업자등록 의무가 생길 수 있습니다.",

  // Hero / bottom CTA lines
  influencerTarget: "[신청 대상 한 줄 — 예: 인스타그램 뷰티 인플루언서]",
  brandBetaPeriod: "[베타 모집 기간 입력]",
  influencerBetaLine: "[모집 기간 · 초기 혜택 등 한 줄]",
} as const

/** A value still in its "[...]" placeholder form is left off the page until it is decided. */
export function decided(value: string) {
  return !value.startsWith("[")
}

/**
 * Stepper example cards — sample numbers for one 45,900원 공구 (100개 판매, 리워드 10%).
 * 정산 흐름은 약관 기준: 정산 확인 3영업일 → 확정 후 3영업일 안에 지급.
 */
export const EXAMPLE = {
  period: "12.01 ~ 12.07",
  price: "45,900원",
  priceQuantity: "45,900원 · 300개",
  rewardTerms: "판매 리워드 10%",
  settlementDate: "확정 후 3영업일 안에 입금",
  brandSettlement: "거래액 − 리워드 − 수수료",
  salesReward: "459,000원",
  fixedFee: "300,000원",
  totalReward: "759,000원",
} as const

/**
 * 성과 예시의 「콘텐츠 성과」(파트너센터 16 · 스튜디오 09) — 게시물을 본 뒤 주문까지.
 * 같은 예시 공구 기준: 주문 128건 = 상품 상세 이동 1,196회의 10.7%, 구매확정 93%.
 */
export const EXAMPLE_POST_FUNNEL: [
  label: string,
  percent: string,
  value: string,
][] = [
  ["게시물 조회", "100%", "2,140회"],
  ["상품 상세 이동", "55.9%", "1,196회"],
  ["주문", "6%", "128건"],
]
