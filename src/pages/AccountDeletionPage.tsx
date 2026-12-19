import type { ReactNode } from "react"
import { Container } from "@/components/layout/Container"
import { Footer } from "@/components/layout/Footer"
import { Header } from "@/components/layout/Header"
import { Link } from "react-router-dom"
import { ROUTES, WEB_WITHDRAWAL_URL } from "@/config/links"
import { BUSINESS as B } from "@/constants/business"
import { usePageTitle } from "@/hooks/usePageTitle"

/*
 * 계정 삭제 안내 — 구글 플레이 「계정 삭제 URL」로 등록하는 페이지.
 * 플레이 요건: 로그인 없이 열리고, 스토어의 앱 · 개발자 이름이 보이고, 삭제 요청 방법과
 * 삭제 · 보관되는 데이터를 적는다. 삭제 · 보관 문구는 앱의 탈퇴 확인 화면(C15-4)과 같게 둔다.
 */

/** 개인정보처리방침(2026-12-18 시행본) 4장 ② — 소비자 탈퇴 뒤 남는 기록 */
const RETAINED = [
  "계약 또는 청약철회 등에 관한 기록(주문자 · 수령인 정보, 주문 · 취소 · 교환 · 환불 정보): 5년 — 전자상거래법 시행령 제6조",
  "대금결제 및 재화 등의 공급에 관한 기록(결제 정보, 송장번호): 5년 — 같은 시행령 제6조",
  "소비자의 불만 또는 분쟁처리에 관한 기록(문의 내용, 상담 · 처리 기록): 3년 — 같은 시행령 제6조",
  "환불 계좌 정보: 환급 송금이 끝나면 바로 파기(결제 기록에 포함된 부분은 위 5년)",
  "로그인 기록: 3개월 — 통신비밀보호법 제15조의2",
  "방문자 식별값과 게시물 노출 · 쇼룸 방문 · 상품 상세 조회 기록: 수집일부터 1년 — 그 뒤에는 개인을 알아볼 수 없는 일자별 합계만 남김",
  "관계 법령 위반으로 수사 · 조사가 진행 중이면 끝날 때까지 보관",
]

const DELETED = [
  "닉네임 · 프로필 사진 등 회원 정보",
  "팔로잉 · 좋아요 · 장바구니 등 활동 기록",
  // 처리방침 v1.1 4장 — 저장한 배송지는 탈퇴 시 파기(주문에 쓴 수령인 정보는 거래기록으로 보관)
  "저장한 배송지",
  "최근 검색어",
  "앱 알림을 받기 위한 기기 식별값",
]

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 border-t border-gray-2 pt-8">
      <h2 className="text-[20px] font-bold tracking-[-0.02em]">{title}</h2>
      <div className="flex flex-col gap-2 text-[16px] leading-[1.75] text-gray-8">
        {children}
      </div>
    </section>
  )
}

export function AccountDeletionPage() {
  usePageTitle("SHOWROOMZ 계정 삭제 안내")

  return (
    <>
      <Header>
        <span />
      </Header>

      <main>
        <Container narrow className="flex flex-col gap-10 py-16 max-pc:py-10">
          <div className="flex flex-col gap-3">
            <h1 className="text-[clamp(28px,3.2vw,36px)] leading-[1.3] font-black tracking-[-0.03em]">
              쇼룸즈(SHOWROOMZ) 계정 삭제 안내
            </h1>
            <p className="text-[16px] leading-[1.75] text-gray-7">
              쇼룸즈 앱 계정과 관련 데이터를 삭제하는 방법입니다. 서비스 운영자:{" "}
              {B.companyName}
            </p>
          </div>

          <Section title="1. 앱에서 삭제하기">
            <ol className="list-decimal pl-5">
              <li>쇼룸즈 앱에 로그인합니다.</li>
              <li>하단의 [마이] → [설정] → [회원 탈퇴]를 누릅니다.</li>
              <li>
                탈퇴 사유를 고르고, 안내를 확인한 뒤 [탈퇴하기]를 누릅니다.
              </li>
            </ol>
          </Section>

          <Section title="2. 웹에서 삭제하기">
            <p>
              앱이 없어도 웹에서 같은 방법으로 삭제할 수 있습니다. 앱과 같은
              계정으로 로그인한 뒤 회원 탈퇴를 진행해 주세요.
            </p>
            <p>
              <a
                href={WEB_WITHDRAWAL_URL}
                className="font-bold text-accent-text underline"
              >
                웹에서 회원 탈퇴하기
              </a>
            </p>
          </Section>

          <Section title="3. 메일로 요청하기">
            <p>
              로그인할 수 없다면{" "}
              <a
                href={`mailto:${B.email}?subject=${encodeURIComponent("계정 삭제 요청")}`}
                className="font-bold text-ink underline"
              >
                {B.email}
              </a>
              로 「계정 삭제 요청」을 보내 주세요. 가입할 때 쓴 로그인
              방식(카카오 · 네이버 · 구글 · 애플)과 닉네임을 함께 적어 주시면
              본인 확인 후 삭제하고 결과를 메일로 알려 드립니다.
            </p>
          </Section>

          <Section title="삭제되는 데이터">
            <ul className="list-disc pl-5">
              {DELETED.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>삭제한 계정과 기록은 되돌릴 수 없습니다.</p>
          </Section>

          <Section title="보관되는 데이터">
            <p>
              탈퇴하면 회원 정보는 바로 파기합니다. 다만 아래 기록은 법령에 따라
              분리 보관한 뒤 기간이 지나면 파기합니다.
            </p>
            <ul className="list-disc pl-5">
              {RETAINED.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              보관 항목과 기간은{" "}
              <Link
                to={ROUTES.privacy}
                className="font-bold text-ink underline"
              >
                개인정보처리방침
              </Link>
              에서 확인할 수 있습니다.
            </p>
          </Section>

          <Section title="탈퇴 전에 확인해 주세요">
            <ul className="list-disc pl-5">
              <li>
                진행 중인 주문 · 반품, 결제하지 않은 재발송비, 송금 대기 중인
                환급금이 있으면 정리된 뒤에 탈퇴할 수 있습니다.
              </li>
              <li>
                같은 계정으로 다시 가입할 수 있지만, 이전 활동 기록은 복구되지
                않습니다.
              </li>
            </ul>
          </Section>
        </Container>
      </main>

      <Footer />
    </>
  )
}
