import type { ElementType, ReactNode } from "react"
import { useReveal } from "@/hooks/useReveal"

const VARIANT = { text: "rv", card: "rv-card", zoom: "rv-zoom", row: "rv-row" }

/** 스크롤하면 나타나는 요소. 모양은 index.css의 .rv 계열이 정한다. */
export function Reveal({
  as: Tag = "div",
  variant = "text",
  className = "",
  children,
}: {
  as?: ElementType
  variant?: keyof typeof VARIANT
  className?: string
  children: ReactNode
}) {
  const { ref, shown } = useReveal()
  return (
    <Tag
      ref={ref}
      className={`${VARIANT[variant]} ${shown ? "is-shown" : ""} ${className}`}
    >
      {children}
    </Tag>
  )
}
