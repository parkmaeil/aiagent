import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { useNotices, todaySeoul, isDate } from "../lib/notices.js";

/*
  사이트 맨 위 한 줄 공지. 관리자 화면(/admin)에서 공지의 "사이트 맨 위 한 줄 공지로도 띄우기"를 켜고
  마감일을 넣으면, 마감일이 남은 것 중 맨 앞 하나가 보입니다. (메인 화면에는 빨강 공지만)
  데이터는 src/lib/notices.js 가 읽습니다. 작성 방법은 NOTICE.md 를 보세요.
*/

const KEY = "itscoding-notice-closed";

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
  const all = useNotices();
  useEffect(() => {
    setClosed(readClosed());
  }, []);
  // 메인 화면은 아래 공지사항 목록이 있어서, 중요 공지(tone: "alert")만 맨 위에 띄웁니다
  const list = all.filter((x) => isDate(x.until) && x.bar !== false && (pathname !== "/" || x.tone === "alert"));

  const t = todaySeoul();
  // 메인에는 공지사항 목록이 따로 있어 맨 위 한 줄 공지는 띄우지 않습니다

  // 공지사항 페이지에서는 목록에 이미 있으니 띄우지 않습니다
  const n = pathname.startsWith("/notice") ? null : list.find((x) => x.until >= t && !closed.includes(x.id) && (!x.href || x.href !== pathname));
  if (!n) return null;

  const alert = n.tone === "alert";
  const close = () => {
    const next = [...closed, n.id];
    setClosed(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  };

  const external = /^https?:/.test(n.href || "");
  const Tag = !n.href ? "p" : external ? "a" : Link;
  const linkProps = !n.href ? {} : external ? { href: n.href, target: "_blank", rel: "noreferrer" } : { to: n.href };
  const line = alert ? "decoration-[#FF8A80]/60 group-hover:decoration-[#FF8A80]" : "decoration-[#5EDBC4]/60 group-hover:decoration-[#5EDBC4]";

  return (
    <div role="region" aria-label="공지" className={`relative z-40 text-white [word-break:keep-all] ${alert ? "bg-[#241418]" : "bg-[#0B1A2A]"}`}>
      {alert && <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-[#C8372D]" />}
      <div className="max-w-[1160px] xl:max-w-[1240px] mx-auto pl-5 pr-12 md:px-12 min-h-11 py-2 flex items-center justify-center">
        <Tag
          {...linkProps}
          className="group m-0 flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-0.5 text-[14px] md:text-[14.5px] text-center rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5EDBC4]"
        >
          {n.label &&
            (alert ? (
              <span className="self-center rounded bg-[#C8372D] px-1.5 py-px text-[13px] font-bold text-white">{n.label}</span>
            ) : (
              <>
                <span className="font-bold text-[#5EDBC4]">{n.label}</span>
                <span className="text-[17px] leading-none font-black text-[#5EDBC4]" aria-hidden="true">/</span>
              </>
            ))}
          <span className="text-[#DCE5EE] hidden sm:inline">{n.text}</span>
          <span className="text-[#DCE5EE] sm:hidden">{n.short || n.text}</span>
          {n.href && <span className={`font-semibold underline underline-offset-4 ${line}`}>{n.cta || "자세히 보기"}</span>}
        </Tag>
      </div>
      <button
        type="button"
        onClick={close}
        aria-label="공지 닫기"
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 h-9 w-9 grid place-items-center rounded-md text-[#A9B8C7] hover:text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#5EDBC4]"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
