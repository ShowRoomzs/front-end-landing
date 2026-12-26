import { Footer } from "@/components/layout/Footer"
import { MobileCtaBar } from "@/components/layout/MobileCtaBar"
import { ServiceHeader } from "@/components/layout/ServiceHeader"
import { Comparison } from "@/components/sections/Comparison"
import { INFLUENCER_COMPARISON } from "@/components/sections/comparisonRows"
import { Faq } from "@/components/sections/Faq"
import { FeatureGrid, type Feature } from "@/components/sections/FeatureGrid"
import { Hero, ShowroomPhones } from "@/components/sections/Hero"
import { PainPoints } from "@/components/sections/PainPoints"
import { ShowroomIntro } from "@/components/sections/ShowroomIntro"
import { SignupButtons, SignupCta } from "@/components/sections/SignupCta"
import { StepCards } from "@/components/sections/StepCards"
import { Accent } from "@/components/ui/Typography"
import { STUDIO_LOGIN_URL } from "@/config/links"
import { INFLUENCER_STEPS } from "@/features/influencer/influencerSteps"
import { usePageTitle } from "@/hooks/usePageTitle"

const CTA = { label: "인플루언서 신청하기", to: STUDIO_LOGIN_URL }

const PAINS = [
  {
    title: "공구 제안이 DM에 묻혀서 놓칠 때가 많아요",
    desc: "여러 브랜드 제안이 대화방 곳곳에 섞여서, 조건을 비교하기도 전에 답할 때를 놓쳐요.",
    who: "인플루언서",
  },
  {
    title: "브랜드마다 계약서가 달라서 볼 때마다 불안해요",
    desc: "어떤 조항을 봐야 하는지 몰라서, 맞는지 확신이 없는 채로 서명할 때가 있어요.",
    who: "인플루언서",
  },
  {
    title: "팔로워 배송 · 반품 문의가 전부 제 DM으로 와요",
    desc: "결제는 외부몰에서 했는데, 언제 오느냐, 어떻게 반품하느냐는 질문은 제 계정으로 와요.",
    who: "인플루언서",
  },
  {
    title: "외부몰 링크로 팔다 보니 제 기록이 안 남아요",
    desc: "몇 명이 보고 몇 명이 샀는지 브랜드가 알려 줘야만 알 수 있어서, 다음 공구도 감으로 골라요.",
    who: "인플루언서",
  },
]

const FEATURES: Feature[] = [
  {
    art: "review",
    title: "제안 확인 · 수락",
    desc: "같은 양식의 제안서로 조건을 보고, 수락이나 거절을 정합니다.",
  },
  {
    art: "thread",
    title: "연결 · 소통 스레드",
    desc: "DM 대신 스레드에서 조건을 맞추고, 진행 소식은 자동으로 받습니다.",
  },
  {
    art: "contract",
    title: "표준 계약 · 전자서명",
    desc: "리워드와 콘텐츠 조건을 확인하고, 메일 · 문자 링크로 서명합니다.",
  },
  {
    art: "sell",
    title: "쇼룸 판매 · 게시물",
    desc: "게시물이 승인되면 내 쇼룸에 공구가 열리고, 앱 안에서 결제됩니다.",
  },
  {
    art: "live",
    title: "판매 현황 · 예상 리워드",
    mobileTitle: "판매 · 예상 리워드",
    desc: "공구 중에도 판매 금액과 주문, 예상 리워드를 바로 확인합니다.",
  },
  {
    art: "followers",
    title: "쇼룸 · 팔로워 분석",
    desc: "팔로워가 누구인지, 언제 많이 오는지 보고 게시물을 올립니다.",
  },
  {
    art: "settlement",
    title: "정산 · 증빙",
    desc: "원천징수까지 계산된 금액을 확인하고, 확정 뒤 3영업일 이내에 받습니다.",
  },
  {
    art: "report",
    title: "성과 분석 · 보고서",
    desc: "구매 소비자의 연령대, 재구매, 게시물 반응을 PDF 보고서로 받습니다.",
  },
]

const FAQ = [
  {
    q: "신청 조건이 있나요?",
    a: "만 19세 이상이고, 본인 확인을 마치고, 운영 중인 SNS 채널이 있으면 신청할 수 있습니다. 심사 결과는 3영업일 이내에 이메일로 안내드립니다.",
  },
  {
    q: "수수료를 내야 하나요?",
    a: "아닙니다. 플랫폼 수수료와 결제 수수료는 리워드에서 빠지지 않습니다. 리워드는 계약서에 적힌 리워드율대로 계산됩니다.",
  },
  {
    q: "리워드는 언제, 어떻게 받나요?",
    a: "공구가 끝나고 배송 · 반품까지 정리되면 정산이 만들어집니다. 3영업일 동안 금액을 확인하고, 확정 뒤 3영업일 이내에 등록한 계좌로 입금됩니다. 계약에 고정 지급비가 있다면 그 금액은 브랜드가 직접 지급합니다.",
  },
  {
    q: "사업자가 없어도 할 수 있나요?",
    a: "네. 사업자가 없으면 3.3%를 원천징수한 금액을 받고, 원천징수영수증을 내려받을 수 있습니다. 개인사업자는 원천징수 없이 받고, 과세유형에 따라 세금계산서나 현금영수증을 올립니다.",
  },
  {
    q: "제가 먼저 브랜드에 제안할 수 있나요?",
    a: "지금은 브랜드가 먼저 연결을 요청하는 방식입니다. 쇼룸을 채워 두고 쇼룸 주소를 SNS 프로필에 걸어 두면, 브랜드가 쇼룸을 보고 제안을 보낼 수 있습니다.",
  },
]

export function InfluencerPage() {
  usePageTitle("인플루언서 신청 | 쇼룸즈")

  return (
    <>
      <ServiceHeader page="influencer" cta={{ ...CTA, label: "신청하기" }} />

      <main>
        <Hero
          title={
            <>
              팔로워와 공동구매,
              <br />
              <Accent>내 쇼룸 하나로</Accent>
            </>
          }
          lead="브랜드 제안을 받아 내 쇼룸에서 바로 판매하고, 계약과 리워드는 쇼룸 스튜디오에서 확인합니다."
          actions={
            <SignupButtons
              page="influencer"
              cta={CTA}
              className="pt-2 max-pc:pt-1"
            />
          }
          note="플랫폼 · 결제 수수료는 리워드에서 빠지지 않습니다"
          picture={<ShowroomPhones />}
          caption="쇼룸 화면 예시"
        />

        <PainPoints
          title={
            <>
              공동구매 하면서,
              <br />
              <Accent>혹시 이런 적 있으신가요?</Accent>
            </>
          }
          items={PAINS}
          closing={
            <>
              혼자 챙기던 이 일들을, <br className="pc:hidden" />
              <Accent>쇼룸 스튜디오 하나로</Accent>&nbsp;정리했습니다.
            </>
          }
        />

        <Comparison
          title={
            <>
              쇼룸 스튜디오에서는
              <br />
              <Accent>이렇게 바뀝니다</Accent>
            </>
          }
          groups={[INFLUENCER_COMPARISON]}
        />

        <ShowroomIntro
          title={
            <>
              외부몰로 보내지 않는,
              <br />
              <Accent>나만의 쇼룸</Accent>
            </>
          }
          desc="쇼룸은 쇼룸즈 앱 안에 있는 내 페이지입니다. 쇼룸 하나로 여러 브랜드의 공구를 열고, 평소 게시물도 올립니다. 쇼룸을 채워 두면 브랜드가 보고 연결을 요청합니다."
          howTitle="팔로워는 내 쇼룸에서 이렇게 삽니다"
          dmOwner="내"
        />

        <FeatureGrid
          title={
            <>
              콘텐츠에만 집중하도록
              <br />
              <Accent>나머지는 쇼룸 스튜디오에서</Accent>
            </>
          }
          items={FEATURES}
        />

        <StepCards
          title={
            <>
              신청부터 첫 공구까지,
              <br />
              <Accent>다섯 단계면 됩니다</Accent>
            </>
          }
          lead="브랜드에게 제안 링크나 QR을 받았다면, 제안을 먼저 확인하고 신청할 수도 있습니다."
          steps={INFLUENCER_STEPS}
        />

        <SignupCta
          title={
            <>
              첫 공구,
              <br />
              <Accent>내 쇼룸에서 시작하세요</Accent>
            </>
          }
          lead="만 19세 이상, 운영 중인 SNS 채널이 있다면 신청할 수 있습니다."
          page="influencer"
          cta={CTA}
        />

        <Faq items={FAQ} />
      </main>

      <Footer />
      <MobileCtaBar ctas={[CTA]} />
    </>
  )
}
