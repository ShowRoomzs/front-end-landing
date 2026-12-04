// 약관 · 정책 원문 — 서버의 시행 중인 버전만 받는다(GET /v1/common/terms, 백엔드 e316f423).
// 시행 예정 버전은 시행일 00:00 배치가 전환하기 전까지 내려오지 않는다. 그래서 목록이 비면 「시행 전」이다.

const API_BASE = "https://api.showroomz.co.kr/v1"

export type TermsType = "TERMS_OF_SERVICE" | "PRIVACY_POLICY"

type TermsTarget = "ALL" | "USER" | "BRAND" | "INFLUENCER"

type TermsDocument = {
  documentId: number
  name: string
  target: TermsTarget
  version: string
  effectiveDate: string
}

export type TermsDocumentDetail = TermsDocument & {
  content: string
  /** 본문 형식(백엔드 bbdaec6a · V238) — 그 전 서버는 이 값을 주지 않는다 */
  contentFormat?: "TEXT" | "HTML" | null
}

async function getJson<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, { signal })
  if (!response.ok) throw new Error(`terms ${response.status}`)
  return (await response.json()) as T
}

/**
 * 소비자(USER) 문서를 먼저 고르고, 없으면 전체(ALL) 문서를 쓴다 — 소비자 앱 뷰어와 같은 규칙.
 * 시행 중인 문서가 없으면 null.
 */
export async function getEffectiveTerms(
  type: TermsType,
  signal: AbortSignal
): Promise<TermsDocumentDetail | null> {
  const list = await getJson<TermsDocument[]>(
    `/common/terms?type=${type}&target=USER`,
    signal
  )
  const picked =
    list.find(doc => doc.target === "USER") ??
    list.find(doc => doc.target === "ALL")
  if (!picked) return null
  return getJson<TermsDocumentDetail>(
    `/common/terms/${picked.documentId}`,
    signal
  )
}

/** 조 제목 — 「제1조 (목적)」처럼 시작하는 줄 */
const ARTICLE_HEADING = /^제\s*\d+\s*조/

/** 원문은 빈 줄로 조를 나눈 평문이다. 블록 첫 줄이 조 제목이면 떼어 낸다. */
export function splitArticles(content: string) {
  return content
    .split(/\n\s*\n/)
    .map(block => block.trim())
    .filter(Boolean)
    .map(block => {
      const [first, ...rest] = block.split("\n")
      return ARTICLE_HEADING.test(first.trim())
        ? { heading: first.trim(), body: rest.join("\n").trim() }
        : { heading: null, body: block }
    })
}

/** "2026-11-27" → "2026.11.27" */
export function formatDate(date: string) {
  return date.replaceAll("-", ".")
}

/*
 * 본문 HTML(2026-12-03 요청서 D) — 처리방침 표 8개를 살리려고 본문을 HTML로 저장한다.
 * 서버(D-1 · D-2)가 아직 평문만 저장하는 동안에도 깨지지 않게, 본문이 HTML일 때만 이 경로를 탄다.
 * 서버가 본문 형식 값(TEXT / HTML)을 주기 시작하면 그 값을 우선한다.
 */
const HTML_BLOCK = /<(p|h[1-4]|ul|table|br|strong)[\s>/]/i

/** 서버 형식 값을 우선하고, 없으면 본문 모양으로 가린다 */
export function isHtmlDocument(doc: TermsDocumentDetail) {
  if (doc.contentFormat) return doc.contentFormat === "HTML"
  return isHtmlContent(doc.content)
}

export function isHtmlContent(content: string) {
  const trimmed = content.trim()
  return trimmed.startsWith("<") && HTML_BLOCK.test(trimmed)
}

const ALLOWED_TAGS = [
  "h1",
  "h2",
  "h3",
  "h4",
  "p",
  "ul",
  "li",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "br",
  "strong",
]

/**
 * 서버도 sanitize하지만 화면에서 한 번 더 거른다 — 허용 태그 · colspan · rowspan만 남기고
 * 링크 · 스타일 · 이벤트 속성은 버린다. 표는 가로 스크롤 상자로 감싼다(5열 표).
 */
export async function sanitizeTermsHtml(content: string) {
  const { default: DOMPurify } = await import("dompurify")
  const clean = DOMPurify.sanitize(content, {
    ALLOWED_TAGS,
    ALLOWED_ATTR: ["colspan", "rowspan"],
  })
  const doc = new DOMParser().parseFromString(clean, "text/html")
  doc.querySelectorAll("table").forEach(table => {
    const box = doc.createElement("div")
    box.className = "terms-table"
    table.replaceWith(box)
    box.appendChild(table)
  })
  return doc.body.innerHTML
}
