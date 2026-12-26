import { Footer } from "@/components/layout/Footer"
import { Header, HeaderLink } from "@/components/layout/Header"
import { MobileCtaBar } from "@/components/layout/MobileCtaBar"
import { Section } from "@/components/layout/Section"
import { Comparison } from "@/components/sections/Comparison"
import {
  BRAND_COMPARISON,
  INFLUENCER_COMPARISON,
} from "@/components/sections/comparisonRows"
import { Faq } from "@/components/sections/Faq"
import { FeatureGrid, type Feature } from "@/components/sections/FeatureGrid"
import { Hero, ShowroomPhones } from "@/components/sections/Hero"
import { PainPoints } from "@/components/sections/PainPoints"
import { ShowroomIntro } from "@/components/sections/ShowroomIntro"
import { PRIMARY } from "@/components/ui/buttons"
import { CtaLink } from "@/components/ui/CtaLink"
import { Reveal } from "@/components/ui/Reveal"
import { Accent, SectionTitle } from "@/components/ui/Typography"
import { ROUTES } from "@/config/links"
import { HomeFlow } from "@/features/home/HomeFlow"
import { InquiryButton } from "@/features/inquiry/InquiryButton"
import { usePageTitle } from "@/hooks/usePageTitle"

const START_CTAS = [
  { label: "브랜드로 시작하기", to: ROUTES.brand },
  { label: "인플루언서로 시작하기", to: ROUTES.influencer },
]

const PAINS = [
  {
    title: "인플루언서 섭외하느라 하루 종일 DM만 보내요",
    desc: "공구가와 리워드율을 매번 처음부터 설명하고, 누가 수락했는지 따로 표에 정리해요.",
    who: "브랜드 담당자",
  },
  {
    title: "공구 끝나고 정산하는 데만 며칠이 걸려요",
    desc: "주문 내역에서 취소 · 반품을 일일이 빼고, 리워드와 원천징수까지 직접 계산해요.",
    who: "브랜드 담당자",
  },
  {
    title: "공구 제안이 DM에 묻혀서 놓칠 때가 많아요",
    desc: "여러 브랜드 제안이 대화방 곳곳에 섞여서, 조건을 비교하기도 전에 답할 때를 놓쳐요.",
    who: "인플루언서",
  },
  {
    title: "팔로워 배송 · 반품 문의가 전부 제 DM으로 와요",
    desc: "결제는 외부몰에서 했는데, 언제 오느냐, 어떻게 반품하느냐는 질문은 제 계정으로 와요.",
    who: "인플루언서",
  },
]

const PARTNER = "파트너센터"
const STUDIO = "쇼룸 스튜디오"
const BOTH = `${PARTNER} · ${STUDIO}`

const FEATURES: Feature[] = [
  {
    art: "proposal",
    title: "제안서 제작 · 발송",
    desc: "제안서 한 장을 링크 · QR · PDF로 여러 인플루언서에게 보냅니다.",
    mobileDesc: "링크 · QR · PDF로 전달",
    service: PARTNER,
  },
  {
    art: "thread",
    title: "연결 · 소통 스레드",
    desc: "DM 대신 스레드에서 조건을 맞추고, 진행 소식은 자동으로 받습니다.",
    mobileDesc: "DM 대신 한 곳에서 협의",
    service: BOTH,
  },
  {
    art: "contract",
    title: "표준 계약 · 전자서명",
    desc: "제안 조건이 채워진 표준 계약서에 메일 · 문자 링크로 서명합니다.",
    mobileDesc: "메일 · 문자 링크로 서명",
    service: BOTH,
  },
  {
    art: "sell",
    title: "쇼룸 판매 · 게시물",
    desc: "게시물이 승인되면 내 쇼룸에 공구가 열리고, 앱 안에서 결제됩니다.",
    mobileDesc: "내 쇼룸에서 바로 결제",
    service: STUDIO,
  },
  {
    art: "orders",
    title: "주문 · 배송 · 문의 관리",
    desc: "새 주문, 송장, 취소, 문의를 단계별로 모아 처리합니다.",
    mobileDesc: "할 일을 단계별로 처리",
    service: PARTNER,
  },
  {
    art: "claims",
    title: "반품 · 교환 관리",
    desc: "회수부터 입고, 검수, 재발송까지 단계별로 처리합니다.",
    mobileDesc: "회수부터 재발송까지",
    service: PARTNER,
  },
  {
    art: "settlement",
    title: "정산 · 증빙",
    desc: "계약대로 계산되고, 확정 뒤 3영업일 이내에 지급됩니다.",
    mobileDesc: "확정 뒤 3영업일 내 지급",
    service: BOTH,
  },
  {
    art: "report",
    title: "성과 분석 · 보고서",
    desc: "전환율, 재구매율, 구매 연령대를 보고 PDF 보고서로 받습니다.",
    mobileDesc: "전환율부터 재구매까지",
    service: BOTH,
  },
]

const AUDIENCES = [
  {
    label: "브랜드 · 파트너센터",
    title: "제안부터 계약, 정산까지 한 곳에서",
    desc: "엑셀과 DM 없이, 공구 한 건을 처음부터 끝까지 파트너센터에서 끝냅니다.",
    cta: "브랜드 입점 알아보기",
    to: ROUTES.brand,
  },
  {
    label: "인플루언서 · 쇼룸 스튜디오",
    title: "혼자서도 쉽고 안전하게 공동구매",
    desc: "브랜드 제안을 받고, 계약부터 정산까지 쇼룸 스튜디오에서 확인합니다.",
    cta: "인플루언서 신청 알아보기",
    to: ROUTES.influencer,
  },
]

const FAQ = [
  {
    q: "이용 수수료와 정산 방식은 어떻게 되나요?",
    a: "베타 기간에는 거래 수수료가 0%입니다(PG 결제 수수료 별도). 정산 금액은 3영업일 확인 기간을 거쳐 확정되고, 확정 뒤 3영업일 이내에 지급됩니다. 정식 출시 뒤 수수료는 미리 공지해 드립니다.",
  },
  {
    q: "신청 조건이 있나요?",
    a: "브랜드는 사업자 정보로 입점을 신청하고, 인플루언서는 만 19세 이상, 본인 확인, 운영 중인 SNS 채널이 있으면 신청할 수 있습니다. 인플루언서는 신청 후 3영업일 이내에 심사 결과를 안내드립니다.",
  },
  {
    q: "아직 쇼룸즈에 가입하지 않은 인플루언서에게도 제안할 수 있나요?",
    a: "네. 파트너센터에서 만든 제안서를 전용 초대 링크나 QR이 담긴 PDF로 보내면, 인플루언서가 링크 · QR에서 제안을 먼저 확인하고, 쇼룸 스튜디오에 가입합니다.(가입하지 않아도 확인이나 거절할 수 있습니다.)",
  },
]

export function HomePage() {
  usePageTitle("쇼룸즈 | 인플루언서 공동구매 통합 운영 플랫폼")

  return (
    <>
      <Header small>
        <nav className="flex items-center gap-1 max-pc:gap-0">
          <HeaderLink to={ROUTES.brand}>브랜드</HeaderLink>
          <HeaderLink to={ROUTES.influencer}>인플루언서</HeaderLink>
          <InquiryButton
            page="main"
            className="max-pc:ml-1 max-pc:text-[14px]"
          />
        </nav>
      </Header>

      <main>
        <Hero
          title={
            <>
              공구 제안부터 정산까지,
              <br />
              <Accent>쇼룸즈 하나로</Accent>
            </>
          }
          titleClass="text-[clamp(38px,5.2vw,66px)] max-pc:text-[32px]"
          lead="브랜드는 제안서 한 장으로 인플루언서를 만나고, 인플루언서는 내 쇼룸에서 바로 판매합니다. 계약부터 정산까지 쇼룸즈가 연결합니다."
          actions={
            <div className="flex flex-wrap gap-3 pt-2 max-pc:flex-nowrap max-pc:gap-2 max-pc:pt-1">
              {START_CTAS.map(cta => (
                <CtaLink
                  key={cta.to}
                  to={cta.to}
                  className={`${PRIMARY} min-h-14 max-w-[260px] flex-[1_1_200px] rounded-xl text-[17px] max-pc:min-h-[54px] max-pc:max-w-none max-pc:min-w-0 max-pc:flex-[1_1_auto] max-pc:text-[15px] max-pc:tracking-[-0.02em]`}
                >
                  {cta.label}
                </CtaLink>
              ))}
            </div>
          }
          picture={<ShowroomPhones />}
          caption="쇼룸 화면 예시"
        />

        <PainPoints
          title={
            <>
              공동구매, 혹시
              <br />
              <Accent>이렇게 하고 계신가요?</Accent>
            </>
          }
          items={PAINS}
          closing={
            <>
              흩어져 있던 이 일들을, <br className="pc:hidden" />
              <Accent>하나로</Accent>&nbsp;통합했습니다.
            </>
          }
          whoOnMobile
        />

        <Comparison
          title={
            <>
              쇼룸즈에서는
              <br />
              <Accent>이렇게 바뀝니다</Accent>
            </>
          }
          groups={[BRAND_COMPARISON, INFLUENCER_COMPARISON]}
        />

        <FeatureGrid
          title={
            <>
              공동구매에 필요한 기능을
              <br />
              <Accent>한 곳에</Accent> 모았습니다
            </>
          }
          items={FEATURES}
          dense
        />

        <HomeFlow />

        <ShowroomIntro
          title={
            <>
              외부몰 이동 없는,
              <br />
              <Accent>인플루언서 개인 쇼룸</Accent>
            </>
          }
          desc="쇼룸은 쇼룸즈 앱 안에 있는 인플루언서의 개인 페이지입니다. 인플루언서 한 명이 쇼룸 하나로 여러 브랜드의 공구를 진행하고, 브랜드는 쇼룸을 확인하고 연결 요청을 보낼 수 있습니다."
          howTitle="팔로워는 쇼룸에서 이렇게 삽니다"
          dmOwner="인플루언서"
        />

        <Section rose>
          <SectionTitle>
            인플루언서 공동구매,
            <br />
            <Accent>쇼룸즈에서 시작하세요</Accent>
          </SectionTitle>
          <div className="flex flex-wrap gap-5">
            {AUDIENCES.map(card => (
              <Reveal
                variant="card"
                key={card.label}
                className="box-border flex min-w-0 flex-[1_1_340px] flex-col rounded-[20px] bg-white p-10 shadow-[0_8px_28px_rgba(169,51,83,0.10)] max-pc:flex-[1_1_100%] max-pc:px-6 max-pc:py-7"
              >
                <p className="mb-2 text-[15px] font-bold text-accent-text">
                  {card.label}
                </p>
                <h3 className="text-[28px] leading-[1.35] font-bold max-pc:text-[22px]">
                  {card.title}
                </h3>
                <p className="mt-3 text-[16px] leading-[1.7] text-gray-7 max-pc:text-[15px] max-pc:leading-[1.65]">
                  {card.desc}
                </p>
                <div className="mt-8 flex max-pc:mt-6">
                  <CtaLink
                    to={card.to}
                    className={`${PRIMARY} min-h-[52px] rounded-xl px-7 text-[16px] max-pc:flex-1 max-pc:px-5`}
                  >
                    {card.cta}
                  </CtaLink>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Faq items={FAQ} />
      </main>

      <Footer />
      <MobileCtaBar ctas={START_CTAS} />
    </>
  )
}
