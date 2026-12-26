import type { ReactNode } from "react"
import { FEATURE_ART, type FeatureArtKey } from "@/components/art/FeatureArt"
import { Section } from "@/components/layout/Section"
import { Reveal } from "@/components/ui/Reveal"
import { SectionTitle } from "@/components/ui/Typography"
import { useIsMobile } from "@/hooks/useIsMobile"

export type Feature = {
  art: FeatureArtKey
  title: string
  desc: string
  /** 모바일에서만 다른 제목 · 설명 */
  mobileTitle?: string
  mobileDesc?: string
  /** 어느 서비스의 기능인가 — 소개 페이지 PC에서만 보인다 */
  service?: string
}

/** 기능 카드 8장 — PC 4칸, 모바일 2칸. `dense`는 설명이 한 줄인 소개 페이지 모바일이다. */
export function FeatureGrid({
  title,
  items,
  dense = false,
}: {
  title: ReactNode
  items: Feature[]
  dense?: boolean
}) {
  const isMobile = useIsMobile()
  return (
    <Section padding="pt-24 max-pc:pt-14">
      <SectionTitle>{title}</SectionTitle>
      <ul
        data-dense={dense || undefined}
        className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4 max-pc:grid-cols-2 max-pc:gap-2.5"
      >
        {items.map(item => (
          <Reveal
            as="li"
            variant="card"
            key={item.title}
            className={`box-border flex min-w-0 flex-col gap-2.5 rounded-2xl border border-gray-2 bg-white px-4 pt-4 pb-5 max-pc:gap-1.5 max-pc:px-2 max-pc:pt-2 ${dense ? "max-pc:pb-3" : "max-pc:pb-4"}`}
          >
            <div
              aria-hidden="true"
              className={`box-border flex h-[132px] flex-col justify-center gap-2 overflow-hidden rounded-xl bg-rose-bg p-4 text-[12px] text-gray-7 max-pc:gap-1.5 max-pc:text-[13px] max-pc:leading-[1.45] ${dense ? "max-pc:h-[88px] max-pc:px-2.5 max-pc:py-2" : "max-pc:h-[100px] max-pc:p-2.5"}`}
            >
              {FEATURE_ART[item.art][isMobile ? "mobile" : "pc"]}
            </div>
            <h3
              className={`mx-2 mt-1.5 text-[18px] font-extrabold max-pc:mx-1 max-pc:text-[15px] max-pc:tracking-[-0.03em] ${dense ? "max-pc:mt-1 max-pc:leading-[1.4]" : ""}`}
            >
              {(isMobile && item.mobileTitle) || item.title}
            </h3>
            <p
              className={`mx-2 text-[15px] leading-[1.6] text-gray-7 max-pc:mx-1 max-pc:text-[13px] ${dense ? "max-pc:-mt-1 max-pc:leading-[1.5] max-pc:tracking-[-0.02em]" : "max-pc:leading-[1.55]"}`}
            >
              {(isMobile && item.mobileDesc) || item.desc}
            </p>
            {item.service && !isMobile && (
              <p className="mx-2 mt-auto pt-1.5 text-[13px] font-bold text-accent-text">
                {item.service}
              </p>
            )}
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
