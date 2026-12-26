import { Section } from "@/components/layout/Section"
import { Reveal } from "@/components/ui/Reveal"

export type FaqItem = { q: string; a: string }

/** 자주 묻는 질문 — 답이 늘 펼쳐져 있다. */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <Section narrow className="gap-8">
      <Reveal
        as="h2"
        className="text-[clamp(28px,3.2vw,40px)] font-black tracking-[-0.03em] max-pc:text-[28px]"
      >
        자주 묻는 질문
      </Reveal>
      <div className="flex flex-col border-t border-gray-3">
        {items.map(item => (
          <Reveal
            key={item.q}
            className="flex flex-col gap-2 border-b border-gray-3 py-6"
          >
            <h3 className="text-[18px] font-bold max-pc:text-[17px] max-pc:leading-[1.45]">
              <span className="mr-2 text-accent">Q.</span>
              {item.q}
            </h3>
            <p className="text-[16px] leading-[1.7] text-gray-7 max-pc:text-[15px] max-pc:leading-[1.65]">
              {item.a}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
