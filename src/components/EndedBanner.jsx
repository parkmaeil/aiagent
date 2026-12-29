import React, { useState } from "react";
import { Link } from "react-router";

/* 모집이 끝난 과정 페이지 아래에 고정되는 안내 띠 */
export default function EndedBanner({ to = "/rag", label = "비용 없는 사내망 RAG 구축 1기" }) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] px-3 pb-3 font-['Pretendard',sans-serif] [word-break:keep-all]" role="region" aria-label="모집 종료 안내">
      <div className="mx-auto max-w-[920px] flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl bg-[#0B1A2A] px-5 py-4 text-white shadow-[0_20px_50px_-15px_rgba(0,0,0,.6)]">
        <p className="flex-1 text-[14.5px] leading-[1.6]">
          <span className="mr-2 rounded-md bg-white/15 px-2 py-0.5 text-[12.5px] font-bold">모집 종료</span>
          이 과정은 모집이 끝났습니다. 지금은 <b className="text-[#5EDBC4]">{label}</b>을 모집하고 있습니다.
        </p>
        <div className="flex items-center gap-2">
          <Link to={to} className="rounded-md bg-[#5EDBC4] px-4 py-2.5 text-[14.5px] font-bold text-[#0B1A2A] hover:bg-[#7EE6D2]">
            모집 중인 과정 보기
          </Link>
          <Link to="/" className="rounded-md border border-white/25 px-4 py-2.5 text-[14.5px] text-white hover:bg-white/10">
            메인
          </Link>
          <button type="button" onClick={() => setOpen(false)} className="ml-1 px-2 text-[20px] leading-none text-white/60 hover:text-white" aria-label="안내 닫기">
            ×
          </button>
        </div>
      </div>
    </div>
  );
}
