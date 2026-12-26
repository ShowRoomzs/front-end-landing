import { IMAGES } from "@/assets/images"
import { Done, Pill, Row, Tile } from "@/components/art/parts"
import { FormArt, OpenArt } from "@/components/art/StepArt"
import type { StepCard } from "@/components/sections/StepCards"

/** 신청부터 첫 공구까지 */
export const INFLUENCER_STEPS: StepCard[] = [
  {
    title: "스튜디오 신청",
    desc: "본인 확인과 SNS 채널로 신청하면 3영업일 이내에 결과를 안내합니다.",
    art: (
      <Tile>
        <FormArt label="SNS 채널" value="@daily_jiyoo" button="신청하기" />
      </Tile>
    ),
  },
  {
    title: "쇼룸 만들기",
    desc: "쇼룸명과 정산 계좌를 넣고, 프로필과 첫 게시물로 쇼룸을 채웁니다.",
    art: (
      <Tile row className="gap-2.5 p-3">
        <img
          src={IMAGES.avatarJiyoo}
          alt=""
          className="block size-10 flex-none rounded-full object-cover"
        />
        <div className="flex min-w-0 flex-col gap-[3px]">
          <b className="truncate text-ink">지유의 데일리 라이프</b>
          <span className="text-gray-6">@daily_jiyoo</span>
        </div>
      </Tile>
    ),
  },
  {
    title: "제안 수락",
    desc: "브랜드가 보낸 제안서를 읽고, 마음에 드는 제안만 수락합니다.",
    art: (
      <Tile>
        <b className="text-ink">퓨어블리의 제안</b>
        <Row label="리워드율" value="15%" tone="rose" />
        <div className="flex gap-1.5 pt-0.5">
          <Pill tone="gray">거절</Pill>
          <Pill tone="fill">수락</Pill>
        </div>
      </Tile>
    ),
  },
  {
    title: "계약 서명",
    desc: "리워드와 조건을 확인하고 링크에서 전자서명합니다.",
    art: (
      <Tile className="gap-[7px] px-3 py-2.5">
        <b className="text-ink">표준 계약서</b>
        <Done>내 서명</Done>
        <Done>브랜드 서명</Done>
      </Tile>
    ),
  },
  {
    title: "게시물 · 공구 오픈",
    desc: "공구 게시물이 승인되면 시작 일시에 내 쇼룸에서 판매가 열립니다.",
    art: (
      <Tile>
        <OpenArt done={<Done>게시물 승인</Done>} />
      </Tile>
    ),
  },
]
