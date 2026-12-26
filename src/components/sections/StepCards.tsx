import type { ReactNode } from "react"
import { Section } from "@/components/layout/Section"
import { Reveal } from "@/components/ui/Reveal"
import { SectionHead } from "@/components/ui/Typography"

export type StepCard = { title: string; desc: string; art: ReactNode }

/** 다음 카드로 가는 화살표 — 다섯 칸이 한 줄일 때만 */
function Arrow() {
  return (
    <span aria-hidden="true" className="max-[960px]:hidden">
      <span className="absolute top-[66px] -right-6 h-0.5 w-6 bg-accent" />
      <span className="absolute top-[61px] -right-6 border-y-6 border-l-8 border-y-transparent border-l-accent" />
    </span>
  )
}

/** 첫 공구까지 다섯 단계 — 누르는 동작이 없다. 모바일은 그림과 글이 옆으로 놓인다. */
export function StepCards({
  title,
  lead,
  steps,
}: {
  title: ReactNode
  lead: string
  steps: StepCard[]
}) {
  return (
    <Section>
      <SectionHead title={title} lead={lead} />
      <ol className="grid grid-cols-5 gap-x-6 gap-y-4 max-[960px]:grid-cols-1 max-pc:gap-y-3">
        {steps.map((step, i) => (
          <Reveal
            as="li"
            variant="card"
            key={step.title}
            className="relative flex flex-col rounded-2xl border border-gray-2 bg-white max-pc:flex-row max-pc:items-center max-pc:gap-3.5 max-pc:p-2.5"
          >
            {i < steps.length - 1 && <Arrow />}
            <div
              aria-hidden="true"
              className="mx-3 mt-3 box-border flex h-[120px] items-center justify-center rounded-xl bg-rose-bg p-3 text-[11px] text-gray-7 max-pc:m-0 max-pc:h-28 max-pc:w-32 max-pc:flex-none max-pc:px-2 max-pc:py-0"
            >
              <div className="w-full max-pc:[zoom:0.86]">{step.art}</div>
            </div>
            <div className="flex min-w-0 flex-col gap-1.5 px-4 pt-3.5 pb-5 max-pc:gap-[3px] max-pc:p-0">
              <span className="text-[13px] font-bold text-accent-text">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[18px] font-extrabold tracking-[-0.02em] max-pc:text-[17px]">
                {step.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-gray-7 max-pc:text-[14px] max-pc:leading-[1.5]">
                {step.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
