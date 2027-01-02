import React, { useEffect } from "react";
import { Link, NavLink } from "react-router";
import { YOUTUBE_CHANNEL } from "./YouTube.jsx";

/* 서브 페이지(공지사항 등)가 함께 쓰는 머리글과 바닥글. 메인과 같은 색과 폭을 씁니다. */

const KAKAO_CHANNEL_URL = "https://pf.kakao.com/_xccHmG";
const NAV = [
  ["사업 분야", "/#business"],
  ["컨설팅 교육", "/rag"],
  ["주요 실적", "/#works"],
  ["공지사항", "/notice"],
  ["기업 문의", "/#inquiry-form"],
];

export function useTitle(title) {
  useEffect(() => {
    if (title) document.title = title;
  }, [title]);
}

export default function SiteFrame({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1A2A] font-['Pretendard',sans-serif] [word-break:keep-all]">
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-[#E2E8EC]">
        <div className="max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" aria-label="이츠코딩 홈">
            <img src="/itscoding-logo.svg" alt="이츠코딩" className="h-8 w-auto" />
          </Link>
          <nav className="flex items-center gap-5 md:gap-6 text-[14px]" aria-label="주 메뉴">
            {NAV.map(([t, h]) =>
              h.startsWith("/#") ? (
                <a key={t} href={h} className="hidden md:inline text-[#5B6676] hover:text-[#0B1A2A]">
                  {t}
                </a>
              ) : (
                <NavLink
                  key={t}
                  to={h}
                  className={({ isActive }) =>
                    `${h === "/notice" ? "" : "hidden md:inline"} ${isActive ? "font-bold text-[#0B1A2A]" : "text-[#5B6676] hover:text-[#0B1A2A]"}`
                  }
                >
                  {t}
                </NavLink>
              )
            )}
            <Link to="/" className="md:hidden text-[#5B6676] hover:text-[#0B1A2A]">
              홈
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#08131F] text-[#8FA3B7]">
        <div className="max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 py-10 flex flex-col md:flex-row md:items-start md:justify-between gap-6 text-[14px] leading-[1.8]">
          <div>
            <img src="/itscoding-logo-white.svg" alt="이츠코딩" className="h-7 w-auto mb-4" />
            <p>상호명 이츠코딩, 대표 박매일, 사업자등록번호 485-42-01156</p>
            <p>광주 서구 금호동 1110, 010-7504-1975, bitcocom@empas.com</p>
            <p className="mt-3 text-[14px] font-semibold text-[#C9F2E8]">영향력 있는 개발자, AI로 일하는 기업</p>
            <p className="mt-1 text-[13px] text-[#5F7286]">Copyright ⓒ 2022 IT'S CODING. All Rights Reserved.</p>
          </div>
          <div className="flex flex-wrap md:flex-col gap-x-4 gap-y-2 md:gap-2 md:text-right">
            <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noreferrer" className="text-white hover:underline">
              카카오톡 상담
            </a>
            <a href="/#inquiry-form" className="text-white hover:underline">
              기업 문의
            </a>
            <a href="mailto:bitcocom@empas.com" className="text-white hover:underline">
              이메일 문의
            </a>
            <a href={YOUTUBE_CHANNEL} target="_blank" rel="noreferrer" className="text-white hover:underline">
              유튜브
            </a>
            <a href="/card" className="text-white hover:underline">
              디지털 명함
            </a>
            <a href="/privacy" className="text-white hover:underline font-semibold">
              개인정보처리방침
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
