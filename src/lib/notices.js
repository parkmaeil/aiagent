import { useEffect, useState } from "react";

/*
  공지사항 데이터. 글은 관리자 화면(/admin)에서 쓰고, 파일은 content/notices/*.md 에 저장됩니다.
  빌드할 때 scripts/notices.mjs 가 public/notices/index.json 과 글마다 <글주소>.json 을 만듭니다.
  작성 방법은 NOTICE.md 를 보세요.
*/

let cache = null;
function loadIndex() {
  if (!cache) {
    cache = fetch("/notices/index.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => (Array.isArray(d) ? d.filter((x) => x && typeof x.slug === "string" && typeof x.title === "string") : []))
      .catch(() => []);
  }
  return cache;
}

/* 공지 한 건이 어디로 이어지는지: 본문이 있으면 상세 페이지, 없으면 연결 주소 */
export function noticeHref(n) {
  if (n.hasBody) return `/notice/${n.slug}`;
  return n.link || "";
}

/* 전체 공지 목록 (고정 공지 먼저, 최신순). 읽는 중에는 null */
export function useNoticeList() {
  const [list, setList] = useState(null);
  useEffect(() => {
    let off = false;
    loadIndex().then((l) => !off && setList(l));
    return () => {
      off = true;
    };
  }, []);
  return list;
}

/* 메인 공지 띠·맨 위 한 줄 공지용 (예전 notice.json 모양으로 바꿔 줍니다) */
export function useNotices() {
  const list = useNoticeList() || [];
  return list.map((n) => ({
    id: n.slug,
    text: n.title,
    short: n.short,
    date: n.date,
    until: n.until,
    bar: n.bar,
    tone: n.tone,
    href: noticeHref(n),
    cta: n.hasBody ? "자세히 보기" : n.cta || "바로가기",
  }));
}

/* 공지 한 건 (본문 포함). 읽는 중 undefined, 없으면 null */
export function useNotice(slug) {
  const [n, setN] = useState(undefined);
  useEffect(() => {
    let off = false;
    setN(undefined);
    if (!/^[a-z0-9-]+$/.test(slug || "")) {
      setN(null);
      return;
    }
    fetch(`/notices/${slug}.json`, { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => !off && setN(d && d.slug === slug ? d : null))
      .catch(() => !off && setN(null));
    return () => {
      off = true;
    };
  }, [slug]);
  return n;
}

export function todaySeoul() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" });
}

export const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v || "");
export const dot = (d) => (d || "").replaceAll("-", ".");
