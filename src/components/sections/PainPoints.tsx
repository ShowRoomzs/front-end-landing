import type { ReactNode } from "react"
import { Section } from "@/components/layout/Section"
import { Reveal } from "@/components/ui/Reveal"
import { SectionTitle } from "@/components/ui/Typography"

export type PainPoint = { title: string; desc: string; who: string }

function QuoteMark({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`font-[Georgia,serif] text-accent ${className}`}
    >
      “
    </span>
  )
}

/** 고민 카드 4장 — 모바일은 제목만 보이고 설명은 없다. */
export function PainPoints({
  title,
  items,
  closing,
  whoOnMobile = false,
}: {
  title: ReactNode
  items: PainPoint[]
  closing: ReactNode
  /** 브랜드와 인플루언서가 섞인 소개 페이지만 모바일에서도 누구의 고민인지 적는다 */
  whoOnMobile?: boolean
}) {
  return (
    <Section rose padding="py-28 max-pc:py-14" className="gap-12 max-pc:gap-7">
      <SectionTitle center>{title}</SectionTitle>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] gap-4 max-pc:gap-2.5">
        {items.map(item => (
          <Reveal
            as="li"
            variant="card"
            key={item.title}
            className="box-border flex flex-col gap-3.5 rounded-[20px] bg-white p-9 shadow-[0_8px_28px_rgba(169,51,83,0.08)] max-pc:flex-row max-pc:items-start max-pc:gap-3 max-pc:rounded-2xl max-pc:px-[18px] max-pc:py-4 max-pc:shadow-[0_6px_20px_rgba(169,51,83,0.07)]"
          >
            <QuoteMark className="h-6 text-[56px] leading-[0.6] max-pc:w-5 max-pc:flex-none max-pc:text-[44px] max-pc:leading-[40px]" />
            <div className="flex min-w-0 flex-1 flex-col gap-3.5 max-pc:gap-1">
              <h3 className="text-[21px] leading-[1.45] font-extrabold max-pc:text-[16px] max-pc:leading-[1.5] max-pc:font-bold max-pc:text-balance">
                {item.title}
              </h3>
              <p className="text-[16px] leading-[1.7] text-gray-7 max-pc:hidden">
                {item.desc}
              </p>
              <p
                className={`mt-auto pt-2 text-[14px] font-bold text-gray-6 max-pc:mt-0 max-pc:pt-0 max-pc:text-[13px] ${whoOnMobile ? "" : "max-pc:hidden"}`}
              >
                {item.who}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
      <Reveal
        as="p"
        className="text-center text-[22px] leading-[1.6] font-extrabold max-pc:text-[19px] max-pc:leading-[1.5]"
      >
        {closing}
      </Reveal>
    </Section>
  )
}
