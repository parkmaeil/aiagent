import React, { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import SiteFrame, { useTitle } from "../components/SiteFrame.jsx";
import { useNoticeList, useNotice, noticeHref, dot } from "../lib/notices.js";

/* 공지사항 목록(/notice)과 상세(/notice/:slug). 글은 관리자 화면(/admin)에서 씁니다. */

const PER_PAGE = 10;

function PageHead({ children }) {
  return (
    <div className="bg-[#F4F9F8] border-b border-[#E2E8EC]">
      <div className="max-w-[960px] mx-auto px-5 md:px-8 pt-12 pb-10 md:pt-16 md:pb-12">
        <p className="m-0 flex items-center gap-2 text-[#2EC4B6] font-black" aria-hidden="true">
          <span>&lt;</span>
          <span className="h-[2px] w-8 bg-[#C9D3D1]" />
          <span>&gt;</span>
        </p>
        {children}
      </div>
    </div>
  );
}

function Go({ to, className, children }) {
  if (/^https?:/.test(to)) {
    return (
      <a href={to} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }
  if (to.startsWith("/#")) {
    return (
      <a href={to} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}

function Pin() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#E3F7F3] px-2.5 py-0.5 text-[12.5px] font-bold text-[#0F7A6F]">
      <svg width="11" height="11" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M6 2h4l-.5 4 2.5 2.5v1H4v-1L6.5 6 6 2zM8 9.5V14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      고정
    </span>
  );
}

export function NoticeList() {
  useTitle("공지사항 | 이츠코딩");
  const list = useNoticeList();
  const [sp, setSp] = useSearchParams();
  const pinned = (list || []).filter((n) => n.pinned);
  const rest = (list || []).filter((n) => !n.pinned);
  const pages = Math.max(1, Math.ceil(rest.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, parseInt(sp.get("page") || "1", 10) || 1));
  const shown = rest.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const go = (p) => {
    setSp(p === 1 ? {} : { page: String(p) });
    window.scrollTo({ top: 0 });
  };

  const Row = ({ n, no }) => {
    const href = noticeHref(n);
    const inner = (
      <>
        <span className="hidden md:flex w-[72px] shrink-0 justify-center text-[14px] tabular-nums text-[#8A98A8]">{n.pinned ? <Pin /> : no}</span>
        <span className="min-w-0 flex-1">
          {n.pinned && (
            <span className="md:hidden mr-2 align-[2px]">
              <Pin />
            </span>
          )}
          <span className="text-[16px] md:text-[17px] font-semibold text-[#0B1A2A] group-hover:text-[#0F7A6F] group-hover:underline underline-offset-4 decoration-[#5EDBC4]">
            {n.title}
          </span>
          {n.excerpt && n.hasBody && <span className="mt-1 hidden md:block truncate text-[14.5px] text-[#6B7685]">{n.excerpt}</span>}
          <span className="mt-1 block md:hidden text-[13.5px] tabular-nums text-[#8A98A8]">{dot(n.date)}</span>
        </span>
        <span className="hidden md:block w-[110px] shrink-0 text-right text-[14.5px] tabular-nums text-[#6B7685]">{dot(n.date)}</span>
      </>
    );
    const cls = `group flex items-center gap-4 md:gap-6 px-1 md:px-2 py-5 ${n.pinned ? "bg-[#FAFDFC]" : ""}`;
    return (
      <li className="border-b border-[#E2E8EC]">
        {href ? (
          <Go to={href} className={`${cls} focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2EC4B6]`}>
            {inner}
          </Go>
        ) : (
          <div className={cls}>{inner}</div>
        )}
      </li>
    );
  };

  return (
    <SiteFrame>
      <PageHead>
        <h1 className="mt-4 text-[34px] md:text-[44px] font-black tracking-[-0.03em]">공지사항</h1>
        <p className="mt-3 text-[16px] md:text-[17px] text-[#4A5566]">교육 개강과 일정 변경, 이츠코딩의 새 소식을 알려 드립니다.</p>
      </PageHead>

      <div className="max-w-[960px] mx-auto px-5 md:px-8 py-10 md:py-14">
        <div className="flex items-end justify-between gap-4">
          <p className="text-[14.5px] text-[#5B6676]">
            전체 <strong className="text-[#0B1A2A]">{list ? list.length : "-"}</strong>건
          </p>
          <a href="https://pf.kakao.com/_xccHmG" target="_blank" rel="noreferrer" className="text-[14px] font-semibold text-[#0F7A6F] hover:text-[#0B1A2A]">
            카카오톡 채널로 소식 받기
          </a>
        </div>

        <div className="mt-4 border-t-2 border-[#0B1A2A]">
          <div className="hidden md:flex items-center gap-6 px-2 py-3 border-b border-[#D5DDE3] text-[13.5px] font-bold text-[#5B6676]">
            <span className="w-[72px] text-center">번호</span>
            <span className="flex-1">제목</span>
            <span className="w-[110px] text-right">작성일</span>
          </div>
          {list === null ? (
            <p className="py-16 text-center text-[15px] text-[#8A98A8]">공지를 불러오는 중입니다.</p>
          ) : list.length === 0 ? (
            <p className="py-16 text-center text-[15px] text-[#5B6676]">아직 올라온 공지가 없습니다.</p>
          ) : (
            <ul className="m-0 p-0">
              {page === 1 && pinned.map((n) => <Row key={n.slug} n={n} />)}
              {shown.map((n, k) => (
                <Row key={n.slug} n={n} no={rest.length - ((page - 1) * PER_PAGE + k)} />
              ))}
            </ul>
          )}
        </div>

        {pages > 1 && (
          <nav className="mt-10 flex items-center justify-center gap-1.5" aria-label="공지 페이지">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => go(page - 1)}
              className="h-10 px-3 rounded-md text-[14px] font-semibold text-[#4A5566] hover:bg-[#EEF2F1] disabled:opacity-35 disabled:hover:bg-transparent"
            >
              이전
            </button>
            {Array.from({ length: pages }, (_, k) => k + 1).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => go(p)}
                aria-current={p === page ? "page" : undefined}
                className={`h-10 min-w-10 px-2 rounded-md text-[14.5px] font-bold tabular-nums ${
                  p === page ? "bg-[#0B1A2A] text-white" : "text-[#4A5566] hover:bg-[#EEF2F1]"
                }`}
              >
                {p}
              </button>
            ))}
            <button
              type="button"
              disabled={page === pages}
              onClick={() => go(page + 1)}
              className="h-10 px-3 rounded-md text-[14px] font-semibold text-[#4A5566] hover:bg-[#EEF2F1] disabled:opacity-35 disabled:hover:bg-transparent"
            >
              다음
            </button>
          </nav>
        )}
      </div>
    </SiteFrame>
  );
}

export function NoticeDetail() {
  const { slug } = useParams();
  const n = useNotice(slug);
  const [copied, setCopied] = useState(false);
  useTitle(n ? `${n.title} | 이츠코딩 공지사항` : "공지사항 | 이츠코딩");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* 복사를 막은 브라우저에서는 아무 일도 하지 않습니다 */
    }
  };

  if (n === undefined) {
    return (
      <SiteFrame>
        <p className="py-32 text-center text-[15px] text-[#8A98A8]">공지를 불러오는 중입니다.</p>
      </SiteFrame>
    );
  }
  if (n === null) return <NotFound />;

  return (
    <SiteFrame>
      <PageHead>
        <p className="mt-4 text-[14.5px] font-bold text-[#0F7A6F]">
          <Link to="/notice" className="hover:underline underline-offset-4">
            공지사항
          </Link>
        </p>
        <h1 className="mt-2 text-[28px] md:text-[38px] leading-[1.3] font-black tracking-[-0.03em]">{n.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14.5px] text-[#5B6676]">
          <time dateTime={n.date} className="tabular-nums">
            {dot(n.date)}
          </time>
          <span className="h-3 w-px bg-[#C9D3D1]" aria-hidden="true" />
          <span>이츠코딩</span>
          <button type="button" onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-[#D5DDE3] bg-white px-3.5 h-9 text-[13.5px] font-bold text-[#0B1A2A] hover:border-[#0B1A2A]">
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M6.5 9.5l3-3M7 4.5l1-1a2.8 2.8 0 014 4l-1 1M9 11.5l-1 1a2.8 2.8 0 01-4-4l1-1" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            <span aria-live="polite">{copied ? "주소를 복사했습니다" : "링크 복사"}</span>
          </button>
        </div>
      </PageHead>

      <article className="max-w-[960px] mx-auto px-5 md:px-8 py-10 md:py-14">
        {n.image && <img src={n.image} alt="" className="mb-8 w-full max-w-[720px] rounded-xl border border-[#E2E8EC]" />}
        {n.html ? (
          <div className="ic-prose" dangerouslySetInnerHTML={{ __html: n.html }} />
        ) : (
          <p className="text-[17px] text-[#3B4656]">{n.title}</p>
        )}
        {n.link && (
          <div className="mt-10">
            <Go to={n.link} className="inline-flex items-center gap-1.5 rounded-md bg-[#0B1A2A] px-6 h-12 text-[15.5px] font-bold text-white hover:bg-[#13263A]">
              {n.cta || "자세히 보기"}
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Go>
          </div>
        )}

        <nav className="mt-14 border-t-2 border-[#0B1A2A]" aria-label="다른 공지">
          {[
            ["이전 글", n.older],
            ["다음 글", n.newer],
          ].map(([label, x]) => (
            <div key={label} className="flex items-center gap-5 border-b border-[#E2E8EC] px-1 md:px-2 py-4 text-[15px]">
              <span className="w-[56px] shrink-0 font-bold text-[#5B6676]">{label}</span>
              {x ? (
                <Link to={`/notice/${x.slug}`} className="min-w-0 flex-1 truncate font-semibold text-[#0B1A2A] hover:text-[#0F7A6F] hover:underline underline-offset-4">
                  {x.title}
                </Link>
              ) : (
                <span className="flex-1 text-[#8A98A8]">{label === "이전 글" ? "이전 글이 없습니다." : "다음 글이 없습니다."}</span>
              )}
              {x && <span className="hidden sm:block shrink-0 text-[14px] tabular-nums text-[#8A98A8]">{dot(x.date)}</span>}
            </div>
          ))}
        </nav>
        <div className="mt-8 text-center">
          <Link to="/notice" className="inline-flex items-center rounded-md border border-[#C9D3D1] px-7 h-12 text-[15px] font-bold text-[#0B1A2A] hover:border-[#0B1A2A]">
            목록으로
          </Link>
        </div>
      </article>
    </SiteFrame>
  );
}

export function NotFound() {
  useTitle("페이지를 찾을 수 없습니다 | 이츠코딩");
  return (
    <SiteFrame>
      <div className="max-w-[960px] mx-auto px-5 md:px-8 py-28 text-center">
        <p className="text-[15px] font-bold text-[#0F7A6F]">찾는 페이지가 없습니다</p>
        <h1 className="mt-3 text-[28px] md:text-[34px] font-black tracking-[-0.03em]">주소가 바뀌었거나 내려간 글입니다</h1>
        <p className="mt-4 text-[16px] text-[#4A5566]">공지사항 목록이나 홈에서 다시 찾아 주세요.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/notice" className="inline-flex items-center rounded-md bg-[#0B1A2A] px-6 h-12 text-[15px] font-bold text-white">
            공지사항 목록
          </Link>
          <Link to="/" className="inline-flex items-center rounded-md border border-[#C9D3D1] px-6 h-12 text-[15px] font-bold text-[#0B1A2A] hover:border-[#0B1A2A]">
            홈으로
          </Link>
        </div>
      </div>
    </SiteFrame>
  );
}
