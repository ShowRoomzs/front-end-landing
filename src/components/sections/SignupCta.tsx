import type { ReactNode } from "react"
import { Section } from "@/components/layout/Section"
import { CtaLink } from "@/components/ui/CtaLink"
import { LARGE, PRIMARY } from "@/components/ui/buttons"
import { SectionLead, SectionTitle } from "@/components/ui/Typography"
import { InquiryButton } from "@/features/inquiry/InquiryButton"
import type { InquiryPage } from "@/features/inquiry/inquiry"

/** 신청 버튼 + 문의하기 — 첫 화면과 신청 안내가 같이 쓴다 */
export function SignupButtons({
  page,
  cta,
  className = "",
}: {
  page: InquiryPage
  cta: { label: string; to: string }
  className?: string
}) {
  return (
    <div
      className={`flex flex-wrap gap-3 max-pc:w-full max-pc:flex-nowrap max-pc:gap-2 ${className}`}
    >
      <CtaLink to={cta.to} className={`${PRIMARY} ${LARGE}`}>
        {cta.label}
      </CtaLink>
      <InquiryButton page={page} size="large" />
    </div>
  )
}

/** 신청 안내 — 연분홍 바탕 가운데 정렬 */
export function SignupCta({
  title,
  lead,
  page,
  cta,
}: {
  title: ReactNode
  lead: string
  page: InquiryPage
  cta: { label: string; to: string }
}) {
  return (
    <Section id="signup" rose className="items-center gap-5 text-center">
      <SectionTitle center>{title}</SectionTitle>
      <SectionLead>{lead}</SectionLead>
      <SignupButtons
        page={page}
        cta={cta}
        className="justify-center pt-3 max-pc:pt-2"
      />
    </Section>
  )
}
