import type { ReactNode } from "react"
import { Bars, Paper, Tick } from "@/components/art/parts"
import { Section } from "@/components/layout/Section"
import { Reveal } from "@/components/ui/Reveal"
import { Accent, SectionHead } from "@/components/ui/Typography"
import { useIsMobile } from "@/hooks/useIsMobile"

type FlowStep = {
  label: string
  title: string
  desc: ReactNode
  brand: string
  influencer: string
  art: ReactNode
}

function Signature({ who, line = false }: { who: string; line?: boolean }) {
  return (
    <div
      className={`flex justify-between py-[3px] text-[10px] text-gray-7 ${line ? "border-t border-gray-1" : ""}`}
    >
      {who} 서명
      <span className="text-accent">
        <Tick />
      </span>
    </div>
  )
}

const STEPS: FlowStep[] = [
  {
    label: "제안 · 연결",
    title: "제안서를 수락하면",
    desc: "소통 스레드가 바로 열립니다",
    brand: "제안서를 작성해 전달합니다",
    influencer: "제안서를 보고 수락합니다",
    art: (
      <Paper>
        <div className="text-[11px] font-extrabold">공구 제안서</div>
        <div className="mt-[5px] h-1.5 w-[90%] rounded-[3px] bg-gray-2" />
        <div className="mt-[5px] h-1.5 w-[60%] rounded-[3px] bg-gray-2" />
        <div className="mt-[9px] flex gap-1 text-center text-[10px]">
          <span className="flex-1 rounded-md border border-gray-3 py-1 text-gray-6">
            거절
          </span>
          <span className="flex-1 rounded-md bg-accent py-1 font-bold text-white">
            수락
          </span>
        </div>
      </Paper>
    ),
  },
  {
    label: "계약 · 서명",
    title: "스레드에서 조건이 맞으면",
    desc: "브랜드의 계약 작성으로 넘어갑니다",
    brand: "계약서를 쓰고 서명합니다",
    influencer: "조건을 확인하고 서명합니다",
    art: (
      <div className="flex w-full flex-col gap-1.5 text-[10px] leading-[1.4]">
        <span className="max-w-[86%] self-start rounded-[10px_10px_10px_2px] bg-white px-2 py-1.5 text-gray-8 shadow-tile-ink">
          지급비 조정 가능할까요?
        </span>
        <span className="max-w-[86%] self-end rounded-[10px_10px_2px_10px] bg-accent px-2 py-1.5 text-white">
          네, 계약에 반영할게요
        </span>
      </div>
    ),
  },
  {
    label: "공구 오픈",
    title: "전자서명이 끝나면",
    desc: "공구가 등록되고, 시작 시각에 쇼룸에 열립니다",
    brand: "판매할 물량을 준비합니다",
    influencer: "공구 게시물을 작성합니다",
    art: (
      <Paper>
        <div className="mb-1.5 text-[11px] font-extrabold">공구 계약서</div>
        <Signature who="브랜드" />
        <Signature who="인플루언서" line />
      </Paper>
    ),
  },
  {
    label: "판매",
    title: "쇼룸에서 결제하면",
    desc: "주문이 브랜드 파트너센터로 들어갑니다",
    brand: "주문 · 배송 · 반품을 처리합니다",
    influencer: "판매 현황과 예상 리워드를 봅니다",
    art: (
      <Paper>
        <div className="text-[10px] text-gray-6">새 주문</div>
        <div className="text-[26px] leading-[1.2] font-black text-accent">
          +3<span className="text-[12px] font-bold text-ink"> 건</span>
        </div>
        <div className="text-[10px] text-gray-6">판매 관리</div>
      </Paper>
    ),
  },
  {
    label: "정산",
    title: "주문이 마무리되면",
    desc: "계약 조건대로 정산 금액이 계산됩니다",
    brand: "정산 금액을 확인합니다",
    influencer: "리워드 내역을 확인합니다",
    art: (
      <Paper>
        <div className="text-[10px] text-gray-6">정산 예정 금액</div>
        <div className="mt-0.5 text-[16px] font-black">1,284,000원</div>
        <div className="mt-1 text-[10px] font-bold text-accent-text">
          계약 조건대로 계산
        </div>
      </Paper>
    ),
  },
  {
    label: "성과",
    title: "정산이 확정되면",
    desc: (
      <>
        3영업일 이내에 지급되고, <br className="max-pc:hidden" />
        성과 보고서가 만들어집니다
      </>
    ),
    brand: "성과 보고서를 받습니다",
    influencer: "성과 보고서를 받습니다",
    art: (
      <Paper>
        <Bars
          heights={[40, 62, 50, 92]}
          className="h-[42px] gap-[5px]"
          faint="bg-rose-line"
          round="rounded-t-[3px]"
        />
        <div className="mt-1.5 text-[10px] font-bold text-gray-7">
          성과 보고서.pdf
        </div>
      </Paper>
    ),
  },
]

const CLOSING = (
  <>
    성과는 <span className="text-accent-text">다음 공구 제안</span>의 근거가
    됩니다
  </>
)

function RowLabel({
  row,
  name,
  service,
}: {
  row: number
  name: string
  service?: string
}) {
  return (
    <div
      className="flex flex-col justify-center gap-0.5"
      style={{ gridColumn: 1, gridRow: row }}
    >
      <b className={`text-[17px] ${service ? "text-ink" : "text-accent-text"}`}>
        {name}
      </b>
      {service && <span className="text-[13px] text-gray-6">{service}</span>}
    </div>
  )
}

/** 카드 위아래로 이어지는 브랜드 · 인플루언서가 할 일 */
function Task({
  column,
  row,
  children,
}: {
  column: number
  row: 1 | 3
  children: string
}) {
  return (
    <Cell column={column} row={row}>
      <div className="relative box-border flex h-full min-h-12 items-center justify-center px-1.5 text-center text-[14px] leading-[1.5] font-medium text-gray-7">
        {children}
        <span
          className={`absolute left-1/2 h-3.5 w-0.5 bg-gray-2 ${row === 1 ? "-bottom-3.5" : "-top-3.5"}`}
        />
      </div>
    </Cell>
  )
}

function Cell({
  column,
  row,
  children,
}: {
  column: number
  row: number
  children: ReactNode
}) {
  return (
    <div style={{ gridColumn: column, gridRow: row }}>
      <Reveal variant="card" className="h-full">
        {children}
      </Reveal>
    </div>
  )
}

function DesktopFlow() {
  return (
    <div className="overflow-x-auto pb-1">
      <div className="grid min-w-[1160px] grid-cols-[124px_repeat(6,minmax(0,1fr))] gap-x-7 gap-y-3.5">
        <RowLabel row={1} name="브랜드" service="파트너센터" />
        <RowLabel row={2} name="쇼룸즈" />
        <RowLabel row={3} name="인플루언서" service="쇼룸 스튜디오" />
        {STEPS.map((step, i) => (
          <DesktopStep key={step.label} step={step} index={i} />
        ))}
        <div className="relative col-[2/8] row-4 mx-[calc((100%-140px)/12)] h-15">
          <div className="absolute inset-x-0 top-0 bottom-5 rounded-b-[20px] border-2 border-t-0 border-accent" />
          <span className="absolute -top-0.5 -left-[7px] border-x-8 border-b-10 border-x-transparent border-b-accent" />
          <span className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white px-4 text-[15px] font-bold whitespace-nowrap">
            {CLOSING}
          </span>
        </div>
      </div>
    </div>
  )
}

function DesktopStep({ step, index }: { step: FlowStep; index: number }) {
  const column = index + 2
  return (
    <>
      <Task column={column} row={1}>
        {step.brand}
      </Task>
      <Task column={column} row={3}>
        {step.influencer}
      </Task>
      <Cell column={column} row={2}>
        <div className="relative box-border flex h-full flex-col rounded-2xl border border-gray-2 bg-white">
          {index < STEPS.length - 1 && (
            <span aria-hidden="true">
              <span className="absolute top-[60px] -right-7 h-0.5 w-7 bg-accent" />
              <span className="absolute top-[55px] -right-7 border-y-6 border-l-8 border-y-transparent border-l-accent" />
            </span>
          )}
          <div
            aria-hidden="true"
            className="mx-3 mt-3 flex h-[120px] items-center justify-center rounded-xl bg-rose-bg px-2.5"
          >
            {step.art}
          </div>
          <div className="flex flex-col gap-1.5 px-3.5 pt-3.5 pb-[18px]">
            <StepText step={step} index={index} />
          </div>
        </div>
      </Cell>
    </>
  )
}

function StepText({ step, index }: { step: FlowStep; index: number }) {
  return (
    <>
      <span className="text-[13px] font-bold text-accent-text">
        {index + 1} · {step.label}
      </span>
      <h3 className="text-[17px] leading-[1.4] font-extrabold tracking-[-0.02em] max-pc:text-[16px]">
        {step.title}
      </h3>
      <p className="text-[15px] leading-[1.6] text-gray-7 max-pc:text-[14px] max-pc:leading-[1.5]">
        {step.desc}
      </p>
    </>
  )
}

function MobileFlow() {
  return (
    <div className="flex flex-col">
      <ol className="flex flex-col gap-6">
        {STEPS.map((step, i) => (
          <Reveal
            as="li"
            variant="card"
            key={step.label}
            className="relative rounded-2xl border border-gray-2 bg-white px-2.5 pt-2.5 pb-4"
          >
            <div className="flex items-center gap-3.5">
              <div
                aria-hidden="true"
                className="box-border flex h-28 w-32 flex-none items-center justify-center rounded-xl bg-rose-bg px-2"
              >
                <div className="w-full [zoom:0.95]">{step.art}</div>
              </div>
              <div className="flex min-w-0 flex-col gap-[3px]">
                <StepText step={step} index={i} />
              </div>
            </div>
            <div className="mx-2 mt-3.5 flex flex-col gap-1 text-[14px] leading-[1.5]">
              {[
                ["브랜드", step.brand],
                ["인플루언서", step.influencer],
              ].map(([who, task]) => (
                <p key={who} className="flex gap-1.5">
                  <b className="w-[72px] flex-none text-accent-text">{who}</b>
                  <span>{task}</span>
                </p>
              ))}
            </div>
            {i < STEPS.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute -bottom-[17px] left-1/2 -ml-[7px] border-x-7 border-t-9 border-x-transparent border-t-accent"
              />
            )}
          </Reveal>
        ))}
      </ol>
      <Reveal
        as="p"
        className="mt-6 rounded-2xl bg-rose-bg p-4 text-center text-[15px] font-bold"
      >
        {CLOSING}
      </Reveal>
    </div>
  )
}

/** 공구 한 건의 진행 흐름 6단계 — 누르는 동작이 없다. PC는 세 줄 표, 모바일은 세로 카드. */
export function HomeFlow() {
  const isMobile = useIsMobile()
  return (
    <Section>
      <SectionHead
        title={
          <>
            브랜드와 인플루언서,
            <br />
            <Accent>쇼룸즈가 연결합니다.</Accent>
          </>
        }
        lead="양쪽이 각자 할 일을 마치면, 쇼룸즈가 앞 단계의 결과를 다음 단계로 그대로 넘깁니다."
      />
      {isMobile ? <MobileFlow /> : <DesktopFlow />}
    </Section>
  )
}
