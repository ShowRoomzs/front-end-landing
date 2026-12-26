import { IMAGES } from "@/assets/images"
import { ProductPhoto } from "@/components/art/parts"

/** 파트너센터 홈 화면 위에 제안서 카드가 떠 있는 그림 — 모바일은 화면을 확대해 왼쪽만 보인다. */
export function BrandHeroPicture() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full max-w-[680px] pb-14 max-pc:pb-[92px]"
    >
      <div className="overflow-hidden rounded-[14px] border border-gray-2 bg-white shadow-[0_24px_60px_rgba(26,27,31,0.10)]">
        <div className="flex h-[30px] items-center gap-1.5 border-b border-gray-2 bg-gray-0 px-3">
          <span className="size-[9px] rounded-full bg-gray-3" />
          <span className="size-[9px] rounded-full bg-gray-3" />
          <span className="size-[9px] rounded-full bg-gray-3" />
          <span className="ml-2.5 text-[11px] text-gray-6">
            파트너센터 · 홈
          </span>
        </div>
        <img
          src={IMAGES.partnerHome}
          alt=""
          className="block h-auto w-full max-pc:w-[165%]"
        />
      </div>
      <div className="absolute bottom-0 -left-10 box-border flex w-[300px] flex-col gap-3 rounded-2xl border border-gray-2 bg-white p-4 shadow-[0_16px_40px_rgba(169,51,83,0.16)] max-[1300px]:left-0 max-pc:-right-1 max-pc:left-auto max-pc:w-[264px]">
        <div className="flex items-baseline justify-between">
          <b className="text-[14px]">진정 라인 공구 제안서</b>
          <span className="text-[11px] text-gray-6">보낸 사람 3명</span>
        </div>
        <div className="flex items-center gap-2.5">
          <ProductPhoto className="size-13 rounded-lg" />
          <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-[3px] text-[12px]">
            <span className="text-gray-6">공구가</span>
            <b>45,900원</b>
            <span className="text-gray-6">리워드율</span>
            <b className="text-accent-text">15%</b>
          </div>
        </div>
        <div className="flex gap-1.5 text-[12px] font-bold">
          <span className="rounded-md bg-done-bg px-2.5 py-[5px] text-done">
            수락 2
          </span>
          <span className="rounded-md bg-gray-1 px-2.5 py-[5px] text-gray-7">
            기다리는 중 1
          </span>
        </div>
      </div>
    </div>
  )
}
