import { Footer } from "@/components/layout/Footer"
import { MobileCtaBar } from "@/components/layout/MobileCtaBar"
import { ServiceHeader } from "@/components/layout/ServiceHeader"
import { Comparison } from "@/components/sections/Comparison"
import { BRAND_COMPARISON } from "@/components/sections/comparisonRows"
import { Faq } from "@/components/sections/Faq"
import { FeatureGrid, type Feature } from "@/components/sections/FeatureGrid"
import { Hero } from "@/components/sections/Hero"
import { PainPoints } from "@/components/sections/PainPoints"
import { SignupButtons, SignupCta } from "@/components/sections/SignupCta"
import { StepCards } from "@/components/sections/StepCards"
import { Accent } from "@/components/ui/Typography"
import { PARTNER_CENTER_LOGIN_URL } from "@/config/links"
import { BrandHeroPicture } from "@/features/brand/BrandHeroPicture"
import { BRAND_STEPS } from "@/features/brand/brandSteps"
import { usePageTitle } from "@/hooks/usePageTitle"

const CTA = { label: "브랜드 입점 신청하기", to: PARTNER_CENTER_LOGIN_URL }
const BETA_FEE = "베타 기간 거래 수수료 0% (PG 결제 수수료 별도)"

const PAINS = [
  {
    title: "인플루언서 섭외하느라 하루 종일 DM만 보내요",
    desc: "공구가와 리워드율을 매번 처음부터 설명하고, 누가 수락했는지 따로 표에 정리해요.",
    who: "브랜드 담당자",
  },
  {
    title: "조건 협의부터 계약서까지, 며칠이 걸려요",
    desc: "공구가와 일정을 DM으로 몇 번씩 주고받고, 겨우 맞춘 조건을 계약서에 다시 옮겨 서명받아요.",
    who: "브랜드 담당자",
  },
  {
    title: "게시물 올렸는지, 언제 여는지 매번 물어봐요",
    desc: "공구 날짜가 다가오면 인플루언서마다 DM으로 게시물과 오픈 준비를 하나씩 확인해요.",
    who: "브랜드 담당자",
  },
  {
    title: "공구 끝나고 정산하는 데만 며칠이 걸려요",
    desc: "주문 내역에서 취소 · 반품을 일일이 빼고, 리워드와 원천징수까지 직접 계산해요.",
    who: "브랜드 담당자",
  },
]

const FEATURES: Feature[] = [
  {
    art: "proposal",
    title: "제안서 제작 · 발송",
    desc: "제안서 한 장을 링크 · QR · PDF로 여러 인플루언서에게 보냅니다.",
  },
  {
    art: "thread",
    title: "연결 · 소통 스레드",
    desc: "수락한 인플루언서와 스레드에서 조건을 맞추고, 진행 소식은 자동으로 받습니다.",
  },
  {
    art: "contract",
    title: "표준 계약 · 전자서명",
    desc: "제안 조건이 채워진 표준 계약서에 메일 · 문자 링크로 서명합니다.",
  },
  {
    art: "open",
    title: "공구 오픈 · 진행 관리",
    desc: "물량 확보, 게시물, 오픈 승인이 끝나면 시작 일시에 자동으로 열립니다.",
  },
  {
    art: "orders",
    title: "주문 · 배송 · 문의 관리",
    desc: "새 주문, 송장, 취소, 문의를 단계별로 모아 처리합니다.",
  },
  {
    art: "claims",
    title: "반품 · 교환 관리",
    desc: "회수부터 입고, 검수, 재발송까지 단계별로 처리합니다.",
  },
  {
    art: "settlement",
    title: "정산 · 증빙",
    desc: "계약대로 계산되고, 확정 뒤 3영업일 이내에 지급됩니다.",
  },
  {
    art: "report",
    title: "성과 분석 · 보고서",
    desc: "전환율, 재구매율, 원가 뒤 남는 금액까지 보고 PDF로 받습니다.",
  },
]

const FAQ = [
  {
    q: "이용 수수료와 정산 방식은 어떻게 되나요?",
    a: "베타 기간에는 거래 수수료가 0%입니다(PG 결제 수수료 별도). 정산 금액은 3영업일 확인 기간을 거쳐 확정되고, 확정 뒤 3영업일 이내에 지급됩니다. 정식 출시 뒤 수수료는 미리 공지해 드립니다.",
  },
  {
    q: "함께할 인플루언서는 어떻게 찾나요?",
    a: "쇼룸즈에 입점한 인플루언서는 쇼룸명이나 @아이디로 찾아 제안서와 함께 연결 요청을 보냅니다. 아직 가입하지 않은 인플루언서에게는 전용 초대 링크나 QR이 담긴 PDF로 제안서를 보낼 수 있습니다.",
  },
  {
    q: "계약서는 직접 만들어야 하나요?",
    a: "아닙니다. 수락된 제안서의 상품, 공구가, 리워드율, 기간이 표준 계약서에 미리 채워집니다. 운영팀이 검토하면 양측이 메일 · 문자로 받은 링크에서 전자서명합니다.",
  },
  {
    q: "소비자 배송 · 반품 문의는 누가 받나요?",
    a: "소비자 문의는 쇼룸즈가 받아 처리합니다. 브랜드는 파트너센터에서 주문 확인, 송장 등록, 반품 검수만 하면 됩니다.",
  },
]

export function BrandPage() {
  usePageTitle("브랜드 입점 | 쇼룸즈")

  return (
    <>
      <ServiceHeader page="brand" cta={{ ...CTA, label: "입점 신청" }} />

      <main>
        <Hero
          title={
            <>
              인플루언서 공동구매,
              <br />
              <Accent>파트너센터 하나로</Accent>
            </>
          }
          lead="제안서 한 장으로 인플루언서를 만나고, 계약 · 주문 · 정산 · 성과까지 브랜드가 직접 운영합니다."
          actions={
            <SignupButtons
              page="brand"
              cta={CTA}
              className="pt-2 max-pc:pt-1"
            />
          }
          note={BETA_FEE}
          padding="py-24 max-pc:py-12"
          picture={<BrandHeroPicture />}
          caption="파트너센터 화면 예시"
        />

        <PainPoints
          title={
            <>
              공동구매 운영,
              <br />
              <Accent>혹시 이렇게 하고 계신가요?</Accent>
            </>
          }
          items={PAINS}
          closing={
            <>
              흩어져 있던 이 일들을, <br className="pc:hidden" />
              <Accent>파트너센터 하나로</Accent>&nbsp;정리했습니다.
            </>
          }
        />

        <Comparison
          title={
            <>
              파트너센터에서는
              <br />
              <Accent>이렇게 바뀝니다</Accent>
            </>
          }
          groups={[BRAND_COMPARISON]}
        />

        <FeatureGrid
          title={
            <>
              공구 한 건에 필요한 일을
              <br />
              <Accent>파트너센터 한 곳에</Accent>
            </>
          }
          items={FEATURES}
        />

        <StepCards
          title={
            <>
              입점부터 첫 공구까지,
              <br />
              <Accent>다섯 단계면 됩니다</Accent>
            </>
          }
          lead="가입하면 파트너센터 홈의 첫 공구 가이드가 지금 할 일을 순서대로 알려 줍니다."
          steps={BRAND_STEPS}
        />

        <SignupCta
          title={
            <>
              첫 공구,
              <br />
              <Accent>파트너센터에서 시작하세요</Accent>
            </>
          }
          lead={BETA_FEE}
          page="brand"
          cta={CTA}
        />

        <Faq items={FAQ} />
      </main>

      <Footer />
      <MobileCtaBar ctas={[CTA]} />
    </>
  )
}
