import { Done, Pill, ProductPhoto, Row, Tile } from "@/components/art/parts"
import { FormArt, OpenArt } from "@/components/art/StepArt"
import type { StepCard } from "@/components/sections/StepCards"

/** 입점부터 첫 공구까지 */
export const BRAND_STEPS: StepCard[] = [
  {
    title: "입점 신청",
    desc: "사업자 정보로 신청하면 운영팀 확인 뒤 가입을 안내합니다.",
    art: (
      <Tile>
        <FormArt
          label="사업자등록번호"
          value="000-00-00000"
          button="입점 신청"
        />
      </Tile>
    ),
  },
  {
    title: "기본 정보",
    desc: "배송비, 정산 계좌, 브랜드 프로필을 한 번만 적어 둡니다.",
    art: (
      <Tile className="gap-[7px] px-3 py-2.5">
        <Row plainLabel label="배송비" value="3,000원" />
        <Row plainLabel label="정산 계좌" value={<Done>등록</Done>} />
        <Row plainLabel label="브랜드 프로필" value={<Done>등록</Done>} />
      </Tile>
    ),
  },
  {
    title: "상품 등록",
    desc: "카테고리를 고르면 맞는 고시 양식이 자동으로 정해집니다.",
    art: (
      <Tile row className="gap-2 p-2">
        <ProductPhoto className="size-13 rounded-md" />
        <div className="flex min-w-0 flex-col gap-[3px]">
          <span className="truncate text-ink">진정 3종 세트</span>
          <span className="text-gray-6">스킨케어 › 세트</span>
          <b className="text-accent-text">고시 양식 자동</b>
        </div>
      </Tile>
    ),
  },
  {
    title: "제안서 보내기",
    desc: "입점 인플루언서에게는 연결 요청, 미가입 인플루언서에게는 링크 · QR로 보냅니다.",
    art: (
      <div className="flex w-full flex-col gap-1.5">
        <Pill tone="fill" className="py-[7px]">
          연결 요청
        </Pill>
        <div className="flex gap-1.5">
          <Pill tone="white" className="flex-1 py-[7px]">
            링크
          </Pill>
          <Pill tone="white" className="flex-1 py-[7px]">
            PDF · QR
          </Pill>
        </div>
      </div>
    ),
  },
  {
    title: "계약 · 공구 오픈",
    desc: "양측이 서명하면 공구가 만들어지고, 시작 일시에 열립니다.",
    art: (
      <Tile>
        <OpenArt done={<Done>양측 서명 완료</Done>} />
      </Tile>
    ),
  },
]
