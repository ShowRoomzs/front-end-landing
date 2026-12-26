import type { ReactNode } from "react"
import { Paper, ProductPhoto } from "@/components/art/parts"
import { Section } from "@/components/layout/Section"
import { PhoneSingle } from "@/components/phone/PhoneMockups"
import { Reveal } from "@/components/ui/Reveal"
import { SectionTitle } from "@/components/ui/Typography"

function DeliveryStep({
  label,
  state,
}: {
  label: string
  state: "done" | "wait"
}) {
  const done = state === "done"
  return (
    <div className="relative flex flex-col items-center gap-1">
      <span
        className={`size-2.5 rounded-full ${done ? "bg-accent" : "bg-rose-line"}`}
      />
      <span
        className={`text-[10px] ${done ? "font-bold text-ink" : "font-medium text-gray-6"}`}
      >
        {label}
      </span>
    </div>
  )
}

const ART = {
  follow: (
    <Paper>
      <div className="flex items-center gap-2">
        <span className="size-2 flex-none rounded-full bg-accent" />
        <div className="min-w-0">
          <div className="text-[11px] font-extrabold">지유의 데일리 라이프</div>
          <div className="mt-0.5 text-[10px] text-gray-7">
            새 공구가 열렸어요
          </div>
        </div>
      </div>
    </Paper>
  ),
  buy: (
    <Paper>
      <div className="flex items-center gap-2">
        <ProductPhoto className="size-[38px] rounded-md" />
        <div className="min-w-0 flex-1">
          <div className="text-[10px] text-gray-7">퓨어블리 3종 세트</div>
          <div className="text-[12px] font-extrabold">
            <span className="text-accent">32%</span> 45,900원
          </div>
        </div>
      </div>
      <div className="mt-[7px] rounded-md bg-accent py-[5px] text-center text-[10px] font-bold text-white">
        구매하기
      </div>
    </Paper>
  ),
  track: (
    <Paper>
      <div className="mb-2 text-[10px] text-gray-6">주문 1건 · 배송 조회</div>
      <div className="relative grid grid-cols-3">
        <span className="absolute inset-x-[16.6%] top-1 h-0.5 bg-rose-line" />
        <span className="absolute top-1 left-[16.6%] h-0.5 w-[33.4%] bg-accent" />
        <DeliveryStep label="결제" state="done" />
        <DeliveryStep label="배송중" state="done" />
        <DeliveryStep label="도착" state="wait" />
      </div>
    </Paper>
  ),
}

/** 쇼룸 소개 — 아이폰 한 대와 팔로워가 사는 과정 세 가지. 모바일은 글이 먼저다. */
export function ShowroomIntro({
  title,
  desc,
  howTitle,
  dmOwner,
}: {
  title: ReactNode
  desc: string
  howTitle: string
  /** 「○○ DM 대신 앱에서」 — 소개 페이지는 인플루언서, 인플루언서 페이지는 내 */
  dmOwner: string
}) {
  const points = [
    {
      art: ART.follow,
      title: "팔로우하고, 공구 소식을 알림으로",
      desc: "새 공구가 열리면 바로 알림이 갑니다.",
    },
    {
      art: ART.buy,
      title: "외부몰로 넘어가지 않고 바로 결제",
      desc: "게시물에서 본 상품을 쇼룸 안에서 그대로 삽니다.",
    },
    {
      art: ART.track,
      title: "배송 조회와 반품 신청도 앱에서",
      desc: `주문 뒤 문의도 ${dmOwner} DM 대신 앱에서 합니다.`,
    },
  ]
  return (
    <Section className="gap-0">
      <div className="flex flex-wrap items-center gap-14 max-pc:gap-9">
        <div className="flex min-w-0 flex-[1_1_420px] justify-center max-pc:order-2 max-pc:flex-[1_1_100%]">
          <div className="h-[760px] w-[420px] max-pc:[zoom:0.75]">
            <PhoneSingle />
          </div>
        </div>
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-5 max-pc:flex-[1_1_100%]">
          <SectionTitle>{title}</SectionTitle>
          <p className="text-[17px] leading-[1.7] text-gray-7">{desc}</p>
          <p className="mt-3 text-[15px] font-bold">{howTitle}</p>
          <ul className="flex flex-col gap-3">
            {points.map(point => (
              <Reveal
                as="li"
                variant="card"
                key={point.title}
                className="flex items-center gap-5 rounded-2xl border-[1.5px] border-gray-2 bg-white p-2.5 max-pc:gap-3.5"
              >
                <div
                  aria-hidden="true"
                  className="box-border flex h-28 w-44 flex-none items-center justify-center rounded-xl bg-rose-bg px-3.5 max-pc:h-[108px] max-pc:w-32 max-pc:px-2"
                >
                  <div className="w-full max-pc:[zoom:0.8]">{point.art}</div>
                </div>
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="text-[17px] font-bold tracking-[-0.02em] max-pc:text-[16px] max-pc:leading-[1.4]">
                    {point.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-gray-7 max-pc:text-[14px] max-pc:leading-[1.5]">
                    {point.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
