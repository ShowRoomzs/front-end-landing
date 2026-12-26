// Business information shown in the footer (사업자등록증명 2026.10.01 발급 기준).
// 카드사 본인인증(KCP) 심사가 사이트 하단의 상호 · 사업자등록번호 · 대표자명 · 대표연락처를 확인한다.

export const BUSINESS = {
  companyName: "쇼룸즈",
  ceoName: "소병서",
  businessNumber: "791-12-03353",
  // 통신판매업신고증(용인시 수지구청, 2026.11.25 발급) 번호
  mailOrderNumber: "제2026-용인수지-3777호",
  phone: "010-3325-6416",
  // 고객센터 메일 — 푸터 문의 · 계정 삭제 요청 창구. 2026-12-16 대표 요청으로 회사 도메인 메일로 교체
  // (AWS Activate 심사가 Gmail 같은 무료 메일이 있으면 반려한다)
  email: "contact@showroomz.co.kr",
  // 대표 요청 표기 — 「죽전동, 단국대학교」(12-16) · 「글로컬산학협력단」(12-26) 뺌
  address: "경기도 용인시 수지구 죽전로 152, B211-3호",
  // 민원 책임 고지 — 중개위탁판매라 거래 책임과 배송 · 교환 · 환불 · 민원 처리를 쇼룸즈가 진다 (2026-11-20 지시 문구).
  // 민원담당자 이름 · 연락처는 12-26 요청으로 뺐다.
  // 소비자 앱 · 웹(front-end BUSINESS_INFO.responsibilityNotice)는 아직 이름 · 연락처가 붙어 있다.
  responsibilityNotice:
    '"쇼룸즈"는 모든 거래에 대한 책임과 배송/교환/환불/민원 등의 처리는 "쇼룸즈"에서 진행합니다.',
} as const
