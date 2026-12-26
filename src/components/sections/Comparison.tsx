import { useState, type KeyboardEvent, type ReactNode } from "react"
import { Section } from "@/components/layout/Section"
import type {
  ComparisonGroup,
  ComparisonRow,
} from "@/components/sections/comparisonRows"
import { Reveal } from "@/components/ui/Reveal"
import { SectionTitle } from "@/components/ui/Typography"
import { useIsMobile } from "@/hooks/useIsMobile"

const GRID =
  "grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] max-pc:grid-cols-1"
const ICON = "flex size-7 flex-none items-center justify-center rounded-full"

function Icon({
  d,
  size,
  color,
  weight,
}: {
  d: string
  size: number
  color: string
  weight: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  )
}

function Row({ row, still }: { row: ComparisonRow; still: boolean }) {
  const cells = (
    <>
      <div className="flex items-center gap-3.5 border-t border-[#e2e5e9] bg-gray-1 px-10 py-7 max-pc:px-5 max-pc:py-3">
        <span aria-hidden="true" className={`${ICON} bg-gray-3`}>
          <Icon
            d="M6 6l12 12M18 6L6 18"
            size={14}
            color="#6C757D"
            weight={2.6}
          />
        </span>
        <p className="text-[17px] leading-[1.6] text-gray-7 max-pc:text-[15px]">
          {row.pain}
        </p>
      </div>
      <div className="flex items-start gap-3.5 border-t border-rose-line bg-rose-bg px-10 py-7 max-pc:border-t-0 max-pc:px-5 max-pc:pt-3.5 max-pc:pb-[18px]">
        <span aria-hidden="true" className={`${ICON} bg-accent`}>
          <Icon
            d="M5 12.5l4.5 4.5L19 7.5"
            size={15}
            color="#FFFFFF"
            weight={2.8}
          />
        </span>
        <div className="flex min-w-0 flex-col gap-1.5">
          <b className="text-[20px] leading-[1.4] font-extrabold max-pc:text-[18px]">
            {row.title}
          </b>
          <span className="text-[15px] leading-[1.6] text-gray-7 max-pc:tracking-[-0.02em]">
            {row.desc}
          </span>
        </div>
      </div>
    </>
  )
  // 옆으로 넘어와 보이는 두 번째 판은 등장 효과 없이 바로 보인다
  return still ? (
    <div className={GRID}>{cells}</div>
  ) : (
    <Reveal variant="row" className={GRID}>
      {cells}
    </Reveal>
  )
}

function Pane({
  group,
  expanded,
  isMobile,
  still = false,
}: {
  group: ComparisonGroup
  expanded: boolean
  isMobile: boolean
  still?: boolean
}) {
  const { mobile, mobileFirst } = group
  const rows = isMobile
    ? [
        ...mobileFirst.map(i => mobile[i]),
        ...(expanded ? mobile.filter((_, i) => !mobileFirst.includes(i)) : []),
      ]
    : group.pc
  return (
    <>
      <div className={`${GRID} text-[15px] font-extrabold`}>
        <div className="bg-gray-2 px-10 py-5 text-gray-7 max-pc:hidden">
          지금은
        </div>
        <div className="flex items-center justify-between gap-3 bg-accent px-10 py-5 text-white max-pc:px-5 max-pc:py-4">
          <span>쇼룸즈에서는</span>
          <span className="text-[13px] font-bold text-rose-pale">
            {group.service}
          </span>
        </div>
      </div>
      {rows.map(row => (
        <Row key={row.pain} row={row} still={still} />
      ))}
    </>
  )
}

/** 비교판 — 묶음이 둘이면 탭이 생기고 판이 좌우로 넘어간다. 모바일은 3줄만 먼저 보인다. */
export function Comparison({
  title,
  groups,
}: {
  title: ReactNode
  groups: ComparisonGroup[]
}) {
  const [current, setCurrent] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const isMobile = useIsMobile()
  const tabbed = groups.length > 1

  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      const next = 1 - current
      setCurrent(next)
      e.currentTarget.querySelectorAll("button")[next].focus()
    }
  }

  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionTitle>{title}</SectionTitle>
        {tabbed && (
          <div
            role="tablist"
            aria-label="대상 선택"
            onKeyDown={onTabKey}
            className="relative flex gap-2 border-b border-gray-2 max-pc:w-full max-pc:gap-0"
          >
            {groups.map((group, i) => (
              <button
                key={group.key}
                type="button"
                role="tab"
                id={`compare-tab-${group.key}`}
                aria-selected={i === current}
                aria-controls={`compare-panel-${group.key}`}
                tabIndex={i === current ? 0 : -1}
                onClick={() => setCurrent(i)}
                className={`min-h-12 w-28 px-1 text-[18px] font-extrabold transition-colors hover:text-ink max-pc:w-1/2 ${i === current ? "text-ink" : "text-gray-5"}`}
              >
                {group.label}
              </button>
            ))}
            <span
              aria-hidden="true"
              className={`absolute -bottom-px left-0 h-[3px] w-28 rounded-sm bg-accent transition-transform duration-400 ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none max-pc:w-1/2 ${
                current === 1
                  ? "translate-x-[120px] max-pc:translate-x-full"
                  : ""
              }`}
            />
          </div>
        )}
      </div>
      <Reveal
        variant="zoom"
        className="overflow-hidden rounded-3xl shadow-[0_20px_48px_rgba(169,51,83,0.12)]"
      >
        {tabbed ? (
          <div
            className={`flex w-[200%] items-start transition-transform duration-550 ease-[cubic-bezier(.65,0,.35,1)] motion-reduce:transition-none ${current === 1 ? "-translate-x-1/2" : ""}`}
          >
            {groups.map((group, i) => (
              <div
                key={group.key}
                role="tabpanel"
                id={`compare-panel-${group.key}`}
                aria-labelledby={`compare-tab-${group.key}`}
                aria-hidden={i !== current}
                className="w-1/2 flex-none"
              >
                <Pane
                  group={group}
                  expanded={expanded}
                  isMobile={isMobile}
                  still={i > 0}
                />
              </div>
            ))}
          </div>
        ) : (
          <Pane group={groups[0]} expanded={expanded} isMobile={isMobile} />
        )}
        {isMobile && (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded(open => !open)}
            className="min-h-[54px] w-full border-t border-rose-line bg-white px-5 text-[15px] font-bold text-accent-text"
          >
            {expanded ? "접기" : "달라지는 점 2가지 더 보기"}
          </button>
        )}
      </Reveal>
    </Section>
  )
}
