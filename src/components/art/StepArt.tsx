import type { ReactNode } from "react"
import { Pill } from "./parts"

/** 단계 카드의 입력칸 + 버튼 */
export function FormArt({
  label,
  value,
  button,
}: {
  label: string
  value: string
  button: string
}) {
  return (
    <>
      <span className="text-gray-6">{label}</span>
      <span className="rounded-md border border-gray-2 px-2 py-1.5">
        {value}
      </span>
      <Pill tone="fill" className="py-[5px]">
        {button}
      </Pill>
    </>
  )
}

/** 마지막 단계 — 공구가 열리는 시각 */
export function OpenArt({ done }: { done: ReactNode }) {
  return (
    <>
      {done}
      <span className="text-gray-6">공구 오픈</span>
      <b className="text-[15px] text-accent-text">12.28 오전 10:00</b>
    </>
  )
}
