import { useSyncExternalStore } from "react"

const QUERY = "(max-width: 720px)"

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

/** 모바일 레이아웃(≤720px)인가 — PC와 문구 · 구성이 다른 자리에서만 쓴다(간격은 `max-pc:`로). */
export function useIsMobile() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches)
}
