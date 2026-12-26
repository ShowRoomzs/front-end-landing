import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { ROUTES } from "@/config/links"

/** Sticky top bar: SHOWROOMZ wordmark on the left, `children` on the right. */
export function Header({
  small = false,
  children,
}: {
  /** 메뉴가 셋인 소개 페이지는 모바일 로고를 조금 줄인다 */
  small?: boolean
  children: ReactNode
}) {
  return (
    <header className="sticky top-0 z-10 border-b border-gray-2 bg-[rgba(255,255,255,0.94)]">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-6 max-pc:h-15 max-pc:gap-2 max-pc:px-4">
        <Link
          to={ROUTES.home}
          className={`font-logo text-[24px] font-semibold tracking-[0.01em] text-ink no-underline ${small ? "max-pc:text-[19px]" : "max-pc:text-[21px]"}`}
        >
          SHOWROOMZ
        </Link>
        {children}
      </div>
    </header>
  )
}

/** 헤더 글자 메뉴 */
export function HeaderLink({
  to,
  className = "",
  children,
}: {
  to: string
  className?: string
  children: ReactNode
}) {
  return (
    <Link
      to={to}
      className={`link-quiet px-3.5 py-3 text-[15px] font-medium whitespace-nowrap text-gray-7 no-underline max-pc:px-1.5 max-pc:py-2.5 max-pc:text-[14px] max-pc:tracking-[-0.02em] ${className}`}
    >
      {children}
    </Link>
  )
}
