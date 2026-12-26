import type { ReactNode } from "react"
import { Container } from "@/components/layout/Container"

/** 섹션 한 칸 — 위아래 PC 96 · 모바일 56, 좌우 PC 24 · 모바일 20. 배경은 흰색과 연분홍 두 가지다. */
export function Section({
  id,
  rose = false,
  narrow = false,
  className = "gap-10 max-pc:gap-7",
  padding = "py-24 max-pc:py-14",
  children,
}: {
  id?: string
  rose?: boolean
  narrow?: boolean
  className?: string
  padding?: string
  children: ReactNode
}) {
  return (
    <section id={id} className={rose ? "bg-rose-bg" : ""}>
      <Container
        narrow={narrow}
        className={`flex flex-col max-pc:px-5 ${padding} ${className}`}
      >
        {children}
      </Container>
    </section>
  )
}
