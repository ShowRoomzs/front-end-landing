import { useState } from "react"
import { HEADER, LARGE, OUTLINE } from "@/components/ui/buttons"
import { InquiryModal } from "@/features/inquiry/InquiryModal"
import type { InquiryPage } from "@/features/inquiry/inquiry"

const SIZE = {
  /** 헤더 오른쪽 — 메뉴가 셋인 소개 페이지는 모바일 글자가 한 단계 작다 */
  header: `${HEADER} px-4 font-semibold max-pc:px-3`,
  /** 첫 화면 · 신청 안내에서 신청 버튼 옆 */
  large: LARGE,
}

/** [문의하기] 흰 버튼 + 문의 창 */
export function InquiryButton({
  page,
  size = "header",
  className = "",
}: {
  page: InquiryPage
  size?: keyof typeof SIZE
  className?: string
}) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`${OUTLINE} ${SIZE[size]} ${className}`}
      >
        문의하기
      </button>
      {open && <InquiryModal page={page} onClose={() => setOpen(false)} />}
    </>
  )
}
