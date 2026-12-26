import { Header, HeaderLink } from "@/components/layout/Header"
import { HEADER, PRIMARY } from "@/components/ui/buttons"
import { CtaLink } from "@/components/ui/CtaLink"
import { ROUTES } from "@/config/links"
import { InquiryButton } from "@/features/inquiry/InquiryButton"
import type { InquiryPage } from "@/features/inquiry/inquiry"

/** 브랜드 · 인플루언서 페이지 헤더 — 「쇼룸즈 소개」는 PC에서만 보인다 */
export function ServiceHeader({
  page,
  cta,
}: {
  page: InquiryPage
  cta: { label: string; to: string }
}) {
  return (
    <Header>
      <nav className="flex items-center gap-2">
        <HeaderLink to={ROUTES.home} className="max-pc:hidden">
          쇼룸즈 소개
        </HeaderLink>
        <InquiryButton page={page} />
        <CtaLink
          to={cta.to}
          className={`${PRIMARY} ${HEADER} px-[18px] max-pc:px-3.5`}
        >
          {cta.label}
        </CtaLink>
      </nav>
    </Header>
  )
}
