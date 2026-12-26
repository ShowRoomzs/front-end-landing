import type { ReactNode } from "react"
import { Reveal } from "@/components/ui/Reveal"

/** 분홍으로 강조하는 말 */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-accent">{children}</span>
}

/** 제목 아래 한 줄 설명이 붙는 섹션 머리 */
export function SectionHead({
  title,
  lead,
}: {
  title: ReactNode
  lead: string
}) {
  return (
    <div className="flex flex-col gap-3.5">
      <SectionTitle>{title}</SectionTitle>
      <SectionLead>{lead}</SectionLead>
    </div>
  )
}

export function SectionLead({ children }: { children: ReactNode }) {
  return (
    <Reveal
      as="p"
      className="text-[18px] leading-[1.6] text-gray-7 max-pc:text-[16px]"
    >
      {children}
    </Reveal>
  )
}

/** 섹션 제목 — 두 줄이고 뒷줄이 분홍이다. */
export function SectionTitle({
  children,
  center = false,
}: {
  children: ReactNode
  center?: boolean
}) {
  return (
    <Reveal
      as="h2"
      className={`text-[clamp(30px,3.6vw,44px)] leading-[1.3] font-black tracking-[-0.03em] max-pc:text-[28px] ${center ? "text-center" : ""}`}
    >
      {children}
    </Reveal>
  )
}
