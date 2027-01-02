import React, { useState } from "react";
import { Link } from "react-router";

/* 디지털 명함: 연락처 저장(vCard) + 명함 이미지 내려받기 */
const PAGE_URL = "https://itscoding.kr/card";
const VCF = "/card/itscoding-parkmaeil.vcf";
const SIDES = [
  { src: "/card/itscoding-card-front.png", file: "이츠코딩-명함-앞면.png", label: "앞면", alt: "이츠코딩 명함 앞면: IT'S CODING 로고와 슬로건 영향력 있는 개발자, AI로 일하는 기업" },
  { src: "/card/itscoding-card-back.png", file: "이츠코딩-명함-뒷면.png", label: "뒷면", alt: "이츠코딩 명함 뒷면: 박매일, 이츠코딩 대표, 연락처" },
];
const CONTACTS = [
  ["M", "010-7504-1975", "tel:01075041975"],
  ["E", "bitcocom@empas.com", "mailto:bitcocom@empas.com"],
  ["W", "itscoding.kr", "/"],
  ["Y", "youtube.com/@itiscoding", "https://www.youtube.com/@itiscoding"],
];

export default function Card() {
  const [msg, setMsg] = useState("");
  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: "박매일 · 이츠코딩 대표", url: PAGE_URL });
        return;
      }
      await navigator.clipboard.writeText(PAGE_URL);
      setMsg("명함 주소를 복사했습니다.");
    } catch (e) {
      if (e && e.name === "AbortError") return;
      setMsg(`주소를 길게 눌러 복사하세요: ${PAGE_URL}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1A2A] text-white [word-break:keep-all] relative overflow-hidden">
      <svg aria-hidden="true" viewBox="0 0 720 480" className="pointer-events-none absolute left-1/2 top-24 w-[720px] -translate-x-1/2 opacity-[0.09]" fill="none">
        <rect x="6" y="6" width="708" height="468" rx="234" stroke="#5EDBC4" strokeWidth="2" />
        <g stroke="#5EDBC4" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
          <path d="M246 148 L134 240 L246 332" />
          <path d="M408 108 L312 372" />
          <path d="M474 148 L586 240 L474 332" />
        </g>
      </svg>

      <header className="relative max-w-[560px] mx-auto px-5 h-16 flex items-center justify-between">
        <Link to="/" aria-label="이츠코딩 홈">
          <img src="/itscoding-logo-white.svg" alt="이츠코딩" className="h-7 w-auto" />
        </Link>
        <Link to="/" className="text-[14px] text-[#A9B8C7] hover:text-white">홈페이지</Link>
      </header>

      <main className="relative max-w-[560px] mx-auto px-5 pt-6 pb-16">
        <h1 className="text-[40px] leading-none font-black tracking-[0.02em]">박매일</h1>
        <p className="mt-3 text-[17px] font-bold text-[#5EDBC4]">이츠코딩 대표</p>
        <p className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[15px] font-semibold text-[#DCE5EE]">
          <span>온라인 콘텐츠 개발·공급</span>
          <span className="text-[20px] leading-none font-black text-[#5EDBC4]" aria-hidden="true">/</span>
          <span>기업 컨설팅</span>
          <span className="text-[20px] leading-none font-black text-[#5EDBC4]" aria-hidden="true">/</span>
          <span>기업 교육</span>
        </p>

        <ul className="mt-7 border-t border-white/10">
          {CONTACTS.map(([k, v, href]) => (
            <li key={k} className="border-b border-white/10">
              <a href={href} className="flex items-center gap-4 py-3.5 text-[17px] hover:text-[#5EDBC4] focus-visible:outline-2 focus-visible:outline-[#5EDBC4]">
                <span className="w-5 font-black text-[#2EC4B6]">{k}</span>
                <span>{v}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-7 grid gap-3">
          <a
            href={VCF}
            download="itscoding-parkmaeil.vcf"
            className="inline-flex items-center justify-center h-14 rounded-xl bg-[#5EDBC4] text-[#0B1A2A] text-[17px] font-bold hover:bg-[#7EE6D2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            연락처 저장
          </a>
          <button
            type="button"
            onClick={share}
            className="inline-flex items-center justify-center h-12 rounded-xl border border-white/25 text-[16px] font-semibold hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            명함 주소 보내기
          </button>
          <p className="min-h-[20px] text-center text-[14px] text-[#A9B8C7]" aria-live="polite">{msg}</p>
        </div>

        <section className="mt-6" aria-label="명함 이미지">
          <h2 className="text-[15px] font-bold text-[#A9B8C7]">명함 이미지</h2>
          <div className="mt-3 grid gap-5">
            {SIDES.map((s) => (
              <figure key={s.src} className="m-0">
                <img src={s.src} alt={s.alt} className="w-full rounded-xl shadow-[0_30px_60px_-25px_rgba(0,0,0,.8)] ring-1 ring-white/10" />
                <figcaption className="mt-2.5 flex items-center justify-between text-[14px]">
                  <span className="text-[#A9B8C7]">{s.label}</span>
                  <a href={s.src} download={s.file} className="font-semibold text-[#5EDBC4] hover:underline">
                    {s.label} 내려받기
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative max-w-[560px] mx-auto px-5 pb-10 text-[13px] text-[#5F7286]">
        영향력 있는 개발자, AI로 일하는 기업 · <Link to="/" className="underline underline-offset-2">itscoding.kr</Link>
      </footer>
    </div>
  );
}
