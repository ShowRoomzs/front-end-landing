// 기능 카드 · 단계 카드 속 작은 화면 예시를 이루는 조각들.
import type { ReactNode } from "react"
import { IMAGES } from "@/assets/images"

/** 흰 종이 한 장 */
export function Tile({
  children,
  className = "px-3 py-2.5 gap-1.5",
  row = false,
  soft = false,
}: {
  children: ReactNode
  className?: string
  row?: boolean
  /** 모서리 10px — 모바일 기능 카드 */
  soft?: boolean
}) {
  return (
    <div
      className={`box-border flex w-full bg-white shadow-tile ${soft ? "rounded-[10px]" : "rounded-lg"} ${row ? "items-center" : "flex-col"} ${className}`}
    >
      {children}
    </div>
  )
}

/** 진행 흐름 · 쇼룸 소개에 쓰는 종이 — 그림자가 회색이다 */
export function Paper({ children }: { children: ReactNode }) {
  return (
    <div className="box-border w-full rounded-[10px] bg-white p-2.5 shadow-tile-ink">
      {children}
    </div>
  )
}

/** 「공구가 29,000원」 같은 한 줄 */
export function Row({
  label,
  value,
  tone = "ink",
  plainLabel = false,
}: {
  label: string
  value: ReactNode
  tone?: "ink" | "rose" | "done"
  plainLabel?: boolean
}) {
  const color = { ink: "text-ink", rose: "text-accent-text", done: "text-done" }
  return (
    <span className="flex justify-between gap-1.5">
      <span className={plainLabel ? "" : "text-gray-6"}>{label}</span>
      <b className={color[tone]}>{value}</b>
    </span>
  )
}

/** ✓ — 이 글자는 Pretendard SemiBold(600)에만 있어 굵기를 맞춘다(pretendard-extra.css) */
export function Tick() {
  return <span className="font-semibold">✓</span>
}

export function Done({ children }: { children: ReactNode }) {
  return (
    <b className="whitespace-nowrap text-done">
      <Tick /> {children}
    </b>
  )
}

/** 누르는 버튼 모양의 글자 칸 */
export function Pill({
  children,
  tone,
  className = "flex-1 py-[5px]",
}: {
  children: ReactNode
  tone: "fill" | "white" | "gray"
  className?: string
}) {
  const color = {
    fill: "bg-accent text-white",
    white: "bg-white text-accent-text",
    gray: "bg-gray-1 text-gray-7",
  }
  return (
    <span
      className={`rounded-md text-center font-bold ${color[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

export function Bubble({
  mine = false,
  children,
}: {
  mine?: boolean
  children: ReactNode
}) {
  return (
    <div
      className={`max-w-[85%] px-2.5 py-[7px] max-pc:max-w-none max-pc:tracking-[-0.03em] max-pc:whitespace-nowrap ${
        mine
          ? "self-end rounded-[10px_10px_2px_10px] bg-accent text-white"
          : "self-start rounded-[10px_10px_10px_2px] bg-white shadow-tile"
      }`}
    >
      {children}
    </div>
  )
}

/** 막대그래프 — 마지막 막대만 진하다 */
export function Bars({
  heights,
  className,
  faint = "bg-rose-bar",
  round = "rounded-t",
}: {
  heights: number[]
  className: string
  faint?: string
  round?: string
}) {
  return (
    <div className={`flex items-end ${className}`}>
      {heights.map((height, i) => (
        <span
          key={i}
          className={`flex-1 ${round} ${i === heights.length - 1 ? "bg-accent" : faint}`}
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  )
}

const STAGE_TONE = {
  rose: "text-accent-text",
  ink: "text-ink",
  wait: "text-gray-5 max-pc:text-gray-6",
}

/** 회수 → 입고 → 검수 → 완료 — `wait` 앞까지 분홍 점과 선이다 */
export function Stages({
  items,
}: {
  items: { label: string; tone: keyof typeof STAGE_TONE }[]
}) {
  const edge = 50 / items.length
  const reached = items.filter(item => item.tone !== "wait").length - 1
  return (
    <div
      className="relative grid px-0.5"
      style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}
    >
      <span
        className="absolute top-1.5 h-0.5 bg-gray-3"
        style={{ left: `${edge}%`, right: `${edge}%` }}
      />
      <span
        className="absolute top-1.5 h-0.5 bg-accent"
        style={{ left: `${edge}%`, width: `${edge * 2 * reached}%` }}
      />
      {items.map(({ label, tone }) => (
        <div key={label} className="relative flex flex-col items-center gap-2">
          <span
            className={`size-3.5 rounded-full shadow-[0_0_0_3px_var(--color-rose-bg)] ${tone === "wait" ? "bg-gray-3" : "bg-accent"}`}
          />
          <b className={STAGE_TONE[tone]}>{label}</b>
        </div>
      ))}
    </div>
  )
}

export function ProductPhoto({ className }: { className: string }) {
  return (
    <img
      src={IMAGES.productSet}
      alt=""
      className={`block flex-none object-cover ${className}`}
    />
  )
}
