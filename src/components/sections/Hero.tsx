import type { ReactNode } from "react"
import { PhoneDuo } from "@/components/phone/PhoneMockups"
import { Section } from "@/components/layout/Section"

/** 첫 화면 — PC는 글과 그림이 나란히, 모바일은 글 아래 그림이다. */
export function Hero({
  title,
  titleClass = "text-[clamp(36px,4.2vw,54px)] max-pc:text-[34px]",
  lead,
  actions,
  note,
  padding = "pt-24 pb-20 max-pc:py-12",
  picture,
  caption,
}: {
  title: ReactNode
  titleClass?: string
  lead: string
  actions: ReactNode
  note?: string
  padding?: string
  picture: ReactNode
  caption: string
}) {
  return (
    <Section padding={padding} className="gap-0">
      <div className="flex flex-wrap items-center gap-14 max-pc:gap-9">
        <div className="hero-in flex min-w-0 flex-[1_1_480px] flex-col gap-6 max-pc:flex-[1_1_100%]">
          <h1
            className={`leading-[1.2] font-black tracking-[-0.035em] ${titleClass}`}
          >
            {title}
          </h1>
          <p className="max-w-[560px] text-[19px] leading-[1.65] text-gray-7 max-pc:text-[17px]">
            {lead}
          </p>
          {actions}
          {note && <p className="text-[14px] text-gray-6">{note}</p>}
        </div>
        <figure className="hero-pic flex min-w-0 flex-[1_1_600px] flex-col items-center gap-3 max-pc:flex-[1_1_100%]">
          {picture}
          <figcaption className="text-[13px] text-gray-6">{caption}</figcaption>
        </figure>
      </div>
    </Section>
  )
}

/** 쇼룸 화면 아이폰 두 대 */
export function ShowroomPhones() {
  return (
    <div className="h-[780px] w-[600px] max-pc:[zoom:0.55]">
      <PhoneDuo />
    </div>
  )
}
