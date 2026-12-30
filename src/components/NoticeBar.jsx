import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

/*
  사이트 맨 위 한 줄 공지.
  - 새 공지는 NOTICES 맨 앞에 넣습니다. id는 공지마다 새로 정해 주세요(닫기 기록이 id로 남습니다).
  - until 날짜(그날 포함)가 지나면 저절로 사라집니다.
  - short는 휴대폰에서 한 줄에 들어가게 줄인 문구입니다.
  - href가 지금 보고 있는 페이지와 같으면 띄우지 않습니다.
*/
const NOTICES = [
  {
    id: "rag-1-open",
    label: "모집 중",
    text: "비용 없는 사내망 RAG 구축 1기, 2027년 1월 12일 개강",
    short: "RAG 구축 1기, 1월 12일 개강",
    cta: "자세히 보기",
    href: "/rag",
    until: "2027-01-12",
  },
];

const KEY = "itscoding-notice-closed";

function today() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" });
}
function readClosed() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export default function NoticeBar() {
  const { pathname } = useLocation();
  const [closed, setClosed] = useState([]);
  useEffect(() => setClosed(readClosed()), []);

  const t = today();
  const n = NOTICES.find((x) => x.until >= t && !closed.includes(x.id) && x.href !== pathname);
  if (!n) return null;

  const close = () => {
    const next = [...closed, n.id];
    setClosed(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  };
  const external = /^https?:/.test(n.href);
  const Tag = external ? "a" : Link;
  const linkProps = external ? { href: n.href, target: "_blank", rel: "noreferrer" } : { to: n.href };

  return (
    <div role="region" aria-label="공지" className="relative z-40 bg-[#0B1A2A] text-white [word-break:keep-all]">
      <div className="max-w-[1160px] xl:max-w-[1240px] mx-auto pl-5 pr-12 md:px-8 min-h-11 py-2 flex items-center justify-center">
        <Tag
          {...linkProps}
          className="group flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-0.5 text-[14px] md:text-[14.5px] text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5EDBC4] rounded"
        >
          <span className="font-bold text-[#5EDBC4]">{n.label}</span>
          <span className="text-[17px] leading-none font-black text-[#5EDBC4]" aria-hidden="true">/</span>
          <span className="text-[#DCE5EE] hidden sm:inline">{n.text}</span>
          <span className="text-[#DCE5EE] sm:hidden">{n.short || n.text}</span>
          <span className="font-semibold underline underline-offset-4 decoration-[#5EDBC4]/60 group-hover:decoration-[#5EDBC4]">{n.cta}</span>
        </Tag>
      </div>
      <button
        type="button"
        onClick={close}
        aria-label="공지 닫기"
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 h-9 w-9 grid place-items-center rounded-md text-[#A9B8C7] hover:text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#5EDBC4]"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
    </div>
  );
}
