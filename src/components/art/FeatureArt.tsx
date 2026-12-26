// 기능 카드 위 그림 — PC(132px)와 모바일(88 · 100px)은 담는 내용이 다르다(전달본 5장).
import type { ReactNode } from "react"
import {
  Bars,
  Bubble,
  Done,
  Pill,
  ProductPhoto,
  Row,
  Stages,
  Tile,
} from "./parts"

type Art = { pc: ReactNode; mobile: ReactNode }

const M_TILE = "gap-1 px-3 py-2.5"

function Metric({
  label,
  value,
  hot = false,
  mobile = false,
}: {
  label: string
  value: string
  hot?: boolean
  mobile?: boolean
}) {
  return (
    <div
      className={`flex flex-1 flex-col bg-white text-center shadow-tile ${
        mobile
          ? "gap-0.5 rounded-[10px] py-2.5"
          : "gap-1 rounded-lg px-1.5 py-2.5"
      }`}
    >
      <span className="text-gray-6">{label}</span>
      <b
        className={`text-[20px] ${mobile ? "leading-[1.3]" : ""} ${hot ? "text-accent-text" : "text-ink"}`}
      >
        {value}
      </b>
    </div>
  )
}

function AgeBar({
  age,
  width,
  hot = false,
  mobile = false,
}: {
  age: string
  width: number
  hot?: boolean
  mobile?: boolean
}) {
  return (
    <span className="flex items-center gap-2">
      <span className={`flex-none text-gray-6 ${mobile ? "" : "w-7"}`}>
        {age}
      </span>
      <span
        className={`rounded ${mobile ? "h-2" : "h-[7px]"} ${hot ? "bg-accent" : "bg-rose-bar"}`}
        style={{ width: `${width}%` }}
      />
    </span>
  )
}

const signed: Art = {
  pc: (
    <Tile>
      <b className="text-[13px] text-ink">공동구매 표준 계약서</b>
      <span className="h-[5px] rounded-[3px] bg-gray-1" />
      <span className="h-[5px] w-[70%] rounded-[3px] bg-gray-1" />
      <div className="flex gap-2.5 pt-1">
        <Done>브랜드 서명</Done>
        <Done>인플루언서 서명</Done>
      </div>
    </Tile>
  ),
  mobile: (
    <Tile soft className={`${M_TILE} tracking-[-0.04em]`}>
      <Done>브랜드 서명</Done>
      <Done>인플루언서 서명</Done>
    </Tile>
  ),
}

export const FEATURE_ART = {
  proposal: {
    pc: (
      <>
        <Tile>
          <b className="text-[13px] text-ink">공구 제안서</b>
          <Row label="공구가" value="29,000원" />
          <Row label="리워드율" value="15%" tone="rose" />
        </Tile>
        <div className="flex gap-1.5">
          <Pill tone="fill">링크</Pill>
          <Pill tone="white">QR</Pill>
          <Pill tone="white">PDF</Pill>
        </div>
      </>
    ),
    mobile: (
      <Tile soft className={M_TILE}>
        <Row label="공구가" value="29,000원" />
        <Row label="리워드율" value="15%" tone="rose" />
      </Tile>
    ),
  },
  review: {
    pc: (
      <Tile className="gap-[5px] px-3 py-2.5">
        <b className="text-[13px] text-ink">공구 제안서</b>
        <Row label="공구가" value="45,900원" />
        <Row label="리워드율" value="15%" tone="rose" />
        <div className="flex gap-1.5 pt-0.5">
          <Pill tone="gray">거절</Pill>
          <Pill tone="fill">수락</Pill>
        </div>
      </Tile>
    ),
    mobile: (
      <>
        <Tile soft className={M_TILE}>
          <Row label="리워드율" value="15%" tone="rose" />
        </Tile>
        <div className="flex gap-1.5">
          <b className="flex-1 rounded-lg bg-white py-1.5 text-center">거절</b>
          <b className="flex-1 rounded-lg bg-accent py-1.5 text-center text-white">
            수락
          </b>
        </div>
      </>
    ),
  },
  thread: {
    pc: (
      <>
        <Bubble>샘플은 언제 받을 수 있나요?</Bubble>
        <Bubble mine>12일에 보내드릴게요</Bubble>
        <div className="self-center text-[11px] text-gray-6">
          계약서가 도착했어요
        </div>
      </>
    ),
    mobile: (
      <>
        <Bubble>샘플 언제 받나요?</Bubble>
        <Bubble mine>12일에 보낼게요</Bubble>
      </>
    ),
  },
  contract: signed,
  sell: {
    pc: (
      <Tile row className="gap-2.5 p-2">
        <ProductPhoto className="size-[72px] rounded-md" />
        <div className="flex min-w-0 flex-col gap-[3px]">
          <b className="text-accent-text">공동구매 D-3</b>
          <span className="truncate text-[#2e2e2e]">
            퓨어블리 티트리 진정 3종 세트
          </span>
          <b className="text-[13px] text-ink">
            <span className="text-accent">32%</span> 45,900원
          </b>
        </div>
      </Tile>
    ),
    mobile: (
      <Tile soft row className="gap-2.5 p-2">
        <ProductPhoto className="h-14 w-[42px] rounded-lg" />
        <div className="flex min-w-0 flex-col gap-0.5">
          <b className="text-[15px] text-accent">32%</b>
          <b className="text-[14px] tracking-[-0.04em] whitespace-nowrap text-ink">
            45,900원
          </b>
        </div>
      </Tile>
    ),
  },
  open: {
    pc: (
      <Tile>
        <b className="text-[13px] text-ink">오픈까지 확인할 것</b>
        <Row
          plainLabel
          label="최소 물량 확보"
          value={<Done>완료</Done>}
          tone="done"
        />
        <Row
          plainLabel
          label="게시물 등록"
          value={<Done>완료</Done>}
          tone="done"
        />
        <Row plainLabel label="오픈 승인" value="확인 중" tone="rose" />
      </Tile>
    ),
    mobile: (
      <Tile soft className={`${M_TILE} tracking-[-0.04em]`}>
        <Done>게시물 등록</Done>
        <Done>물량 확보</Done>
      </Tile>
    ),
  },
  orders: {
    pc: (
      <div className="flex gap-1.5">
        <Metric label="신규 주문" value="3" hot />
        <Metric label="발송 준비" value="5" />
        <Metric label="취소 요청" value="1" />
      </div>
    ),
    mobile: (
      <div className="flex gap-1.5">
        <Metric mobile label="새 주문" value="3" hot />
        <Metric mobile label="발송 전" value="5" />
      </div>
    ),
  },
  claims: {
    pc: (
      <Stages
        items={[
          { label: "회수", tone: "rose" },
          { label: "입고", tone: "rose" },
          { label: "검수", tone: "ink" },
          { label: "완료", tone: "wait" },
        ]}
      />
    ),
    mobile: (
      <Stages
        items={[
          { label: "회수", tone: "rose" },
          { label: "입고", tone: "rose" },
          { label: "검수", tone: "wait" },
        ]}
      />
    ),
  },
  settlement: {
    pc: (
      <Tile className="gap-1 p-3">
        <span className="text-gray-6">지급 예정 금액</span>
        <b className="text-[22px] tracking-[-0.02em] text-ink">1,284,000원</b>
        <b className="text-accent-text">확정 뒤 3영업일 이내 지급</b>
      </Tile>
    ),
    mobile: (
      <Tile soft className={M_TILE}>
        <span className="text-gray-6">지급 예정</span>
        <b className="text-[19px] leading-[1.3] tracking-[-0.03em] text-ink">
          1,284,000원
        </b>
      </Tile>
    ),
  },
  live: {
    pc: (
      <>
        <Tile className="gap-[3px] px-3 py-2.5">
          <span className="text-gray-6">예상 리워드</span>
          <b className="text-[18px] tracking-[-0.02em] text-accent-text">
            327,600원
          </b>
        </Tile>
        <div className="flex gap-1.5">
          <Tile className="flex-1 px-2.5 py-1.5">
            <Row label="판매" value="218만" />
          </Tile>
          <Tile className="flex-1 px-2.5 py-1.5">
            <Row label="주문" value="78건" />
          </Tile>
        </div>
      </>
    ),
    mobile: (
      <Tile soft className={M_TILE}>
        <span className="text-gray-6">예상 리워드</span>
        <b className="text-[19px] leading-[1.3] tracking-[-0.03em] text-accent-text">
          327,600원
        </b>
      </Tile>
    ),
  },
  followers: {
    pc: (
      <Tile className="gap-[7px] px-3 py-2.5">
        <b className="text-[13px] text-ink">팔로워 연령대</b>
        <AgeBar age="20대" width={62} hot />
        <AgeBar age="30대" width={40} />
        <AgeBar age="40대" width={18} />
      </Tile>
    ),
    mobile: (
      <Tile soft className="gap-1 px-3 py-2">
        <AgeBar mobile age="20대" width={60} hot />
        <AgeBar mobile age="30대" width={38} />
        <AgeBar mobile age="40대" width={18} />
      </Tile>
    ),
  },
  report: {
    pc: (
      <>
        <Bars heights={[35, 55, 45, 70, 95]} className="h-16 gap-2" />
        <Row label="구매 전환율" value="4.8%" tone="rose" />
      </>
    ),
    mobile: (
      <>
        <Bars
          heights={[40, 55, 70, 100]}
          className="h-[46px] gap-2 in-data-dense:h-[38px]"
        />
        <Row label="전환율" value="4.8%" tone="rose" />
      </>
    ),
  },
} satisfies Record<string, Art>

export type FeatureArtKey = keyof typeof FEATURE_ART
