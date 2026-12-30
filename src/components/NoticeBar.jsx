import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

/*
  사이트 맨 위 한 줄 공지. 문구는 public/notice.json 에서 고칩니다.
  (GitHub 웹에서 파일을 열고 연필 버튼으로 수정 → Commit changes → 1분쯤 뒤 반영)

  notice.json 은 공지 배열이고, 기한이 남은 것 중 맨 앞 하나만 보입니다.
  - id     : 공지마다 새로 정합니다. 닫기 기록이 id로 남습니다.
  - tone   : "normal"(민트, 좋은 소식) 또는 "alert"(빨강, 휴강·일정 변경·마감 임박)
  - label  : 앞에 붙는 짧은 말 (예: 모집 중, 일정 변경)
  - text   : 공지 문구
  - short  : 휴대폰용 짧은 문구 (선택)
  - cta    : 링크 글자 (선택, 기본 "자세히 보기")
  - href   : 누르면 갈 주소 (선택, 예: /rag 또는 https://...)
  - until  : YYYY-MM-DD, 그날까지 보입니다
  JSON이 잘못되면 공지바만 안 보이고 사이트는 그대로입니다.
*/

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
function valid(x) {
  return x && typeof x.id === "string" && typeof x.text === "string" && /^\d{4}-\d{2}-\d{2}$/.test(x.until || "");
}

export default function NoticeBar() {
  const { pathname } = useLocation();
  const [closed, setClosed] = useState([]);
  const [list, setList] = useState([]);

  useEffect(() => {
    setClosed(readClosed());
    let off = false;
    fetch("/notice.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => {
        if (off) return;
        const arr = Array.isArray(d) ? d : d ? [d] : [];
        setList(arr.filter(valid));
      })
      .catch(() => {});
    return () => {
      off = true;
    };
  }, []);

  const t = today();
  const n = list.find((x) => x.until >= t && !closed.includes(x.id) && (!x.href || x.href !== pathname));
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
