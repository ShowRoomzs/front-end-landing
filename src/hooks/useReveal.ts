import { useCallback, useState } from "react"

const callbacks = new WeakMap<Element, () => void>()
let observer: IntersectionObserver | null = null

/** 화면에 12% 들어오면 한 번만 알린다 — 페이지 전체가 관찰자 하나를 같이 쓴다. */
function observe(el: Element, onShow: () => void) {
  observer ??= new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          callbacks.get(entry.target)?.()
          observer?.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  )
  callbacks.set(el, onShow)
  observer.observe(el)
  return () => observer?.unobserve(el)
}

/** 스크롤 등장 — `ref`를 단 요소가 화면에 들어오면 `shown`이 켜진다. */
export function useReveal() {
  const [shown, setShown] = useState(false)
  const ref = useCallback((el: HTMLElement | null) => {
    if (el) {
      return observe(el, () => setShown(true))
    }
  }, [])
  return { ref, shown }
}
