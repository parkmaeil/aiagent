import React, { useState } from "react";
import { Link } from "react-router";

/* ------------------------------------------------------------------
 * 이츠코딩 메인 화면
 * 새 과정을 열면 OPEN 에, 끝난 과정은 PAST 에 한 줄씩 추가하면 됩니다.
 * ------------------------------------------------------------------ */
const KAKAO_CHANNEL_URL = "https://pf.kakao.com/_xccHmG";

const OPEN = [
  {
    to: "/rag",
    cohort: "1기 모집 중",
    title: "비용 없는 사내망 RAG 구축",
    summary: "외부 API 없이 사내 문서로 답하는 챗봇을 Spring AI와 전자정부 표준프레임워크로 내 PC에 직접 세웁니다.",
    tags: ["Spring AI 1.1.8", "전자정부 표준프레임워크 5.1.0", "Ollama", "Redis Stack"],
    facts: [
      ["기간", "2027년 1월 12일 – 2월 4일"],
      ["시간", "화, 목 저녁 8시 – 10시"],
      ["구성", "4주 8회, 총 16시간"],
      ["정원", "선착순 20명"],
    ],
    listPrice: "400,000원",
    price: "200,000원",
    priceNote: "1기 런칭가",
    goal: "4주 뒤, 실무 RAG 포트폴리오 완성",
  },
];

const PAST = [
  {
    to: "/aiagent",
    title: "5주 완성 AI 에이전트 부트캠프",
    summary: "Spring AI와 MCP로 현업 수준의 지능형 에이전트 시스템을 만드는 과정입니다.",
    period: "2026년 2월 23일 – 3월 30일, 주 3회 라이브",
    tags: ["Spring AI", "MCP", "Multi Agent", "RAG"],
  },
];

const VALUES = [
  ["<", "본질 (O)", "OPENING"],
  ["/", "지능 (I)", "INTELLIGENCE"],
  [">", "성장 (G)", "GROWTH"],
];

const CAREERS = [
  "패스트캠퍼스 백엔드 부트캠프 강의",
  "광주인공지능사관학교 강의",
  "한국전력공사 In-House 코딩교육",
  "소프트웨어마이스터고 산학협력교사",
  "스마트인재개발원 교육부장",
  "한양대학교 ERICA 온라인 강의",
  "대학 및 기업체 다수 강의",
  "인공지능·정보기술개발 직업능력개발훈련교사",
];

const HISTORY_STATS = [
  ["2004년", "첫 대학 강의"],
  ["12년", "IT 교육센터 운영"],
  ["14개", "인프런 온라인 강의"],
  ["5개", "국가 자격 (기사, 교원, 훈련교사)"],
];

const HISTORY = [
  {
    era: "이츠코딩",
    range: "2022 – 현재",
    items: [
      ["2027", "「비용 없는 사내망 RAG 구축」 라이브 1기 개강"],
      ["2026", "5주 완성 AI 에이전트 부트캠프 운영"],
      ["2026", "전북인공지능고등학교 산학협력교사, 인공지능·디지털트윈 직업능력개발훈련교사 자격 취득"],
      ["2025", "인프런 Spring AI 실전 시리즈 공개 (AI 에이전트, Multi Agent, 코드 리뷰 에이전트, PlayMCP)"],
      ["2023", "패스트캠퍼스 백엔드 부트캠프 프로젝트 강사"],
      ["2022", "이츠코딩 설립, 온라인 콘텐츠 개발과 기업 컨설팅 시작"],
    ],
  },
  {
    era: "학교와 기관으로",
    range: "2019 – 2025",
    items: [
      ["2020", "조선대학교 신산업융합학부 초빙객원교수, 스마트인재개발원 인공지능사관학교 강의"],
      ["2019", "광주소프트웨어마이스터고 산학협력교사 (SW 강의와 프로젝트 실습, 2025년까지)"],
      ["2019", "한국전력공사 디지털변환 In-house 코딩교육 수행"],
      ["2019", "인프런 지식공유자 시작 (Java, Spring, MVC 프레임워크 강의)"],
    ],
  },
  {
    era: "비트소프트웨어교육센터",
    range: "2009 – 2021",
    items: [
      ["2017", "국가기간·전략산업직종훈련 4차 산업혁명 SW교육 (사물인터넷, 빅데이터 과정)"],
      ["2015", "한국산업인력공단 NCS 기업활용 컨설턴트, 조선대학교 산업기술창업대학원 강의"],
      ["2014", "한국사물인터넷연구원 설립 (SW 개발과 기업 기술 자문), 목포대학교 LINC 사업단 교육"],
      ["2013", "정보통신산업진흥원(NIPA) SW 융합 채용연수과정 공동책임자"],
      ["2011", "광주정보문화산업진흥원 IT·SW 전문인력 양성교육"],
      ["2009", "비트소프트웨어교육센터 설립, IT 국비위탁교육과 해외취업 사업 운영"],
    ],
  },
  {
    era: "현장 개발과 첫 강의",
    range: "2004 – 2008",
    items: [
      ["2008", "호남대학교 해외취업 프로그램 운영, 교원자격(전자계산)과 정보기술개발 직업훈련교사 자격 취득"],
      ["2007", "알엠텍 기술연구소에서 공장자동화 SW 구축"],
      ["2004", "조선이공대학교 컴퓨터정보과 SW 프로그래밍 강의"],
    ],
  },
];

const WHAT = [
  ["라이브 과정", "실시간으로 함께 만들고, 회차마다 결과물이 남는 소수 정원 과정"],
  ["온라인 강의", "인프런과 패스트캠퍼스에서 Java, Spring, Spring AI 강의 운영"],
  ["기업·기관 교육", "학교, 기관, 기업 맞춤 AI·백엔드 교육과 출강"],
];

export default function Home() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const openInquiry = (e) => {
    e?.preventDefault();
    setInquiryOpen(true);
    requestAnimationFrame(() => document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <div className="min-h-screen bg-white text-[#0E1A2B] font-['Pretendard',sans-serif] [word-break:keep-all]">
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
      />

      {/* HEADER */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E3E7EC]">
        <div className="max-w-[1120px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <Link to="/" aria-label="이츠코딩 홈">
            <img src="/itscoding-logo.svg" alt="이츠코딩" className="h-8 w-auto" />
          </Link>
          <nav className="flex items-center gap-6 text-[14px]">
            <a href="#open" className="hidden sm:inline text-[#5B6676] hover:text-[#0E1A2B]">
              모집 중인 과정
            </a>
            <a href="#past" className="hidden sm:inline text-[#5B6676] hover:text-[#0E1A2B]">
              지난 과정
            </a>
            <a href="#history" className="hidden lg:inline text-[#5B6676] hover:text-[#0E1A2B]">
              히스토리
            </a>
            <a href="#inquiry-form" onClick={openInquiry} className="hidden md:inline text-[#5B6676] hover:text-[#0E1A2B]">
              위탁교육 문의
            </a>
            <a
              href={KAKAO_CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-[#FEE500] px-4 py-2 font-semibold text-[#191919] hover:bg-[#F5DC00]"
            >
              카카오톡 상담
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#CDEBE3] bg-[linear-gradient(160deg,#DDF4EC_0%,#EEF9F5_45%,#FFFFFF_100%)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-70 [background-image:linear-gradient(#D3EEE6_1px,transparent_1px),linear-gradient(90deg,#D3EEE6_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(180deg,#000_0%,transparent_90%)]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-[420px] w-[420px] md:h-[620px] md:w-[620px] rounded-full bg-[radial-gradient(circle,#7ED9A2_0%,rgba(46,196,182,0.35)_40%,transparent_70%)] opacity-60"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 360 240"
          className="absolute right-[-60px] bottom-[-30px] w-[300px] md:right-[4%] md:top-1/2 md:bottom-auto md:-translate-y-1/2 md:w-[440px] opacity-[0.22] md:opacity-[0.18]"
        >
          <defs>
            <linearGradient id="heroMark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7ED9A2" />
              <stop offset="1" stopColor="#2EC4B6" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="360" height="240" rx="120" fill="url(#heroMark)" />
          <g fill="none" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="118,72 60,120 118,168" />
            <line x1="204" y1="52" x2="156" y2="188" />
            <polyline points="242,72 300,120 242,168" />
          </g>
        </svg>
        <div className="relative max-w-[1120px] mx-auto px-5 md:px-8 pt-16 pb-16 md:pt-24 md:pb-20">
          <p className="text-[15px] font-semibold text-[#0F7A6F]">OPENING · INTELLIGENCE · GROWTH</p>
          <h1 className="mt-5 text-[38px] leading-[1.22] md:text-[58px] md:leading-[1.15] font-black tracking-[-0.025em]">
            직접 만들어 보며 배우는{" "}
            <br className="hidden md:block" />
            AI·백엔드 라이브 과정
          </h1>
          <p className="mt-6 max-w-[34em] text-[17px] md:text-[19px] leading-[1.75] text-[#3B4656]">
            이츠코딩은 Java, Spring, Spring AI를 20년 넘게 가르쳐 온 박매일 강사가 운영합니다. 수업이 끝나면 내 PC에서 돌아가는
            결과물이 남도록 설계합니다.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              to="/rag"
              className="inline-flex items-center rounded-md bg-[#0E1A2B] px-7 py-4 text-[16px] font-semibold text-white hover:bg-[#1E2E45]"
            >
              모집 중인 과정 보기
            </Link>
            <a href="#past" className="text-[16px] font-semibold border-b-2 border-[#0E1A2B] pb-0.5">
              지난 과정 보기
            </a>
          </div>
        </div>
      </section>

      {/* OPEN */}
      <section id="open" className="scroll-mt-20 max-w-[1120px] mx-auto px-5 md:px-8 py-16 md:py-24">
        <SectionHead title="모집 중인 라이브 과정" sub="지금 신청할 수 있는 과정입니다" />
        <div className="space-y-6">
          {OPEN.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="group block rounded-lg border-2 border-[#0E1A2B] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#138A7E]"
            >
              <div className="grid md:grid-cols-[1.35fr_1fr]">
                <div className="p-7 md:p-10">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#E3F6F1] px-3 py-1 text-[13px] font-bold text-[#0F7A6F]">
                    <span className="h-2 w-2 rounded-full bg-[#2EC4B6]" aria-hidden="true" />
                    {c.cohort}
                  </span>
                  <h3 className="mt-4 text-[28px] md:text-[36px] font-black leading-[1.2] tracking-[-0.02em]">{c.title}</h3>
                  <p className="mt-4 text-[16px] leading-[1.75] text-[#3B4656] max-w-[30em]">{c.summary}</p>
                  <p className="mt-5 inline-block rounded-md border-2 border-[#C8372D] px-3 py-1.5 text-[15px] font-bold text-[#C8372D]">
                    {c.goal}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <li key={t} className="rounded-md bg-[#F1F4F7] px-3 py-1.5 text-[13px] text-[#3B4656]">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-[#0E1A2B] text-white p-7 md:p-10 flex flex-col">
                  <dl className="space-y-3">
                    {c.facts.map(([k, v]) => (
                      <div key={k} className="flex gap-4 text-[15px]">
                        <dt className="w-10 shrink-0 text-[#8FA0B5]">{k}</dt>
                        <dd className="font-semibold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-8 md:mt-auto pt-6 border-t border-white/15">
                    <p className="text-[14px] text-[#8FA0B5]">
                      <span className="line-through">정가 {c.listPrice}</span>
                      <span className="ml-2 text-[#F2A39C] font-semibold">{c.priceNote}</span>
                    </p>
                    <p className="mt-1 text-[34px] font-black leading-none">{c.price}</p>
                    <span className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-[#C8372D] px-6 py-4 text-[16px] font-semibold text-white group-hover:bg-[#A82C23]">
                      과정 자세히 보고 신청하기
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PAST */}
      <section id="past" className="scroll-mt-20 bg-[#F4F6F9] border-y border-[#E3E7EC]">
        <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-16 md:py-24">
          <SectionHead title="지난 라이브 과정" sub="모집이 끝난 과정입니다. 과정 소개는 계속 볼 수 있습니다" />
          <div className="grid md:grid-cols-[1.6fr_1fr] gap-6 items-start">
            <details className="group rounded-lg border border-[#C9D0DA] bg-white">
              <summary className="list-none cursor-pointer flex items-center justify-between gap-4 px-6 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#138A7E] rounded-lg">
                <span>
                  <span className="block text-[18px] font-bold">
                    지난 과정 <span className="text-[#138A7E]">{PAST.length}개</span>
                  </span>
                  <span className="mt-1 block text-[14px] text-[#5B6676]">최근: {PAST[0].title}</span>
                </span>
                <span className="text-[28px] leading-none font-light text-[#5B6676] transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <ul className="border-t border-[#E3E7EC]">
                {PAST.map((c) => (
                  <li key={c.to} className="border-b last:border-b-0 border-[#E3E7EC]">
                    <Link
                      to={c.to}
                      className="group/row flex items-center justify-between gap-5 px-6 py-5 hover:bg-[#F7FAFB] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#138A7E]"
                    >
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-[#E3E7EC] px-2.5 py-0.5 text-[12px] font-semibold text-[#5B6676]">모집 종료</span>
                          <span className="text-[13px] text-[#5B6676]">{c.period}</span>
                        </span>
                        <span className="mt-2 block text-[17px] font-bold leading-snug group-hover/row:underline underline-offset-4">{c.title}</span>
                        <span className="mt-1 block text-[14.5px] leading-[1.6] text-[#3B4656]">{c.summary}</span>
                        <span className="mt-2 block text-[13px] text-[#5B6676]">{c.tags.join(" · ")}</span>
                      </span>
                      <span className="shrink-0 text-[14px] font-semibold text-[#0E1A2B] whitespace-nowrap">소개 보기 ›</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
            <div className="rounded-lg border-2 border-dashed border-[#C9D0DA] p-6 md:p-7">
              <p className="text-[18px] font-bold">다음 과정 소식 받기</p>
              <p className="mt-2 text-[15px] leading-[1.7] text-[#3B4656]">
                카카오톡 채널을 추가하시면 새 라이브 과정이 열릴 때 가장 먼저 알려 드립니다.
              </p>
              <a
                href={KAKAO_CHANNEL_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block rounded-md bg-[#FEE500] px-5 py-2.5 text-[15px] font-semibold text-[#191919] hover:bg-[#F5DC00]"
              >
                카카오톡 채널 추가
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-20 max-w-[1120px] mx-auto px-5 md:px-8 py-16 md:py-24">
        <SectionHead title="이츠코딩을 소개합니다" sub="가르치는 사람이 직접 만들어 보고 가르칩니다" />

        {/* 브랜드 */}
        <div className="rounded-lg bg-[#0E1A2B] text-white px-6 py-10 md:px-12 md:py-14">
          <h3 className="text-[30px] md:text-[44px] font-black leading-[1.2] tracking-[-0.025em]">
            영향력 있는 개발자가
            <br />
            <span className="text-[#5EDBC4]">세상을 바꾼다</span>
          </h3>
          <p className="mt-5 max-w-[36em] text-[16px] md:text-[17px] leading-[1.8] text-[#C9D3DE]">
            코딩은 단순한 기술이 아니라 세상을 바꾸는 가장 강력한 언어입니다. IT'S CODING은 그 언어에 AI라는 지능을 더해 당신의
            영향력을 완성합니다.
          </p>
          <ul className="mt-9 grid sm:grid-cols-3 gap-3">
            {VALUES.map(([mark, ko, en]) => (
              <li key={en} className="flex items-center gap-4 rounded-md border border-white/15 px-5 py-4">
                <span className="text-[30px] font-black leading-none text-[#5EDBC4] w-5 text-center" aria-hidden="true">
                  {mark}
                </span>
                <span>
                  <span className="block text-[17px] font-bold">{ko}</span>
                  <span className="block text-[12px] tracking-[0.08em] text-[#8FA0B5]">{en}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* 강사 */}
        <div className="mt-14 grid lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-12 items-start">
          <div>
            <div className="flex gap-6 items-start">
              <img src="/park.jpg" alt="박매일 강사" className="w-32 h-[154px] md:w-40 md:h-48 object-cover rounded-md shrink-0" />
              <div>
                <p className="text-[24px] font-bold">박매일</p>
                <p className="mt-1 text-[14px] text-[#5B6676]">이츠코딩 대표, Spring AI 교재 저자 (이지스퍼블리싱)</p>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#3B4656]">
                  20년 넘게 실무와 교육 현장을 오가며 Java와 Spring 백엔드를 가르쳐 왔습니다. 최근에는 Spring AI로 에이전트와 RAG를
                  만드는 과정을 주로 가르칩니다.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
                  {[
                    ["인프런 강의", "https://www.inflearn.com/search?s=%EB%B0%95%EB%A7%A4%EC%9D%BC"],
                    ["패스트캠퍼스 강의", "https://fastcampus.co.kr/search?keyword=%EB%B0%95%EB%A7%A4%EC%9D%BC"],
                  ].map(([t, h]) => (
                    <a
                      key={t}
                      href={h}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4 decoration-[#B9C1CC] hover:decoration-[#0E1A2B]"
                    >
                      {t}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <details className="group mt-8 rounded-md border border-[#E3E7EC] bg-white">
              <summary className="list-none cursor-pointer flex items-center justify-between gap-4 px-5 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#138A7E]">
                <span className="text-[17px] font-bold">
                  강사 경력 <span className="text-[#138A7E]">20년</span>
                  <span className="ml-2 text-[14px] font-normal text-[#5B6676]">주요 강의 이력 {CAREERS.length}개</span>
                </span>
                <span className="text-[24px] leading-none font-light text-[#5B6676] transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <ul className="grid sm:grid-cols-2 gap-2.5 px-5 pb-5">
                {CAREERS.map((c) => (
                  <li key={c} className="flex items-start gap-3 rounded-md bg-[#F4F6F9] px-4 py-3 text-[14.5px] leading-[1.5] text-[#2B3646]">
                    <svg viewBox="0 0 20 20" className="mt-[2px] h-[18px] w-[18px] shrink-0 text-[#2EC4B6]" aria-hidden="true">
                      <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                      <path d="M6.3 10.2l2.5 2.4 4.9-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {c}
                  </li>
                ))}
              </ul>
            </details>
          </div>

          <div className="rounded-lg bg-[#F4F6F9] p-6 md:p-8 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-6 items-center sm:items-start">
            <img
              src="/rag/book-springai.png"
              width="496"
              height="637"
              alt="Do it! 스프링 AI를 활용한 AI 에이전트 개발 입문 표지"
              className="w-[180px] h-auto shrink-0 rounded-[3px] border border-[#E3E7EC] shadow-[6px_8px_0_#D5DAE1]"
            />
            <div>
              <p className="text-[13px] font-semibold text-[#138A7E]">강사 저서, 이지스퍼블리싱</p>
              <p className="mt-1.5 text-[21px] font-bold leading-snug">Do it! 스프링 AI를 활용한 AI 에이전트 개발 입문</p>
              <p className="mt-1 text-[14px] text-[#5B6676]">박매일 지음</p>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#3B4656]">
                LLM, RAG, 도구 호출, MCP, 멀티모달, 벡터 DB까지 Spring AI로 AI 에이전트를 만드는 기본기를 처음부터 다룹니다.
              </p>
            </div>
          </div>
        </div>

        {/* 하는 일 */}
        <ul className="mt-14 grid md:grid-cols-3 border-t-2 border-[#0E1A2B]">
          {WHAT.map(([t, d]) => (
            <li key={t} className="border-b md:border-b-0 border-[#D5DAE1] py-6 md:pr-8">
              <p className="text-[17px] font-bold">{t}</p>
              <p className="mt-2 text-[15px] leading-[1.7] text-[#3B4656]">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* HISTORY */}
      <section id="history" className="scroll-mt-20 bg-[#F4F6F9] border-y border-[#E3E7EC]">
        <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-16 md:py-24">
          <SectionHead title="이츠코딩 히스토리" sub="현장 개발자에서 교육센터, 학교, 그리고 이츠코딩까지" />
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
            {HISTORY_STATS.map(([n, l]) => (
              <div key={l} className="flex flex-col rounded-md bg-white border border-[#E3E7EC] px-5 py-5">
                <dt className="text-[13.5px] text-[#5B6676] order-2">{l}</dt>
                <dd className="text-[28px] md:text-[32px] font-black text-[#0E1A2B] leading-none mb-2">{n}</dd>
              </div>
            ))}
          </dl>
          <div className="space-y-10">
            {HISTORY.map((g, gi) => (
              <div key={g.era} className="grid md:grid-cols-[220px_1fr] gap-x-10 gap-y-4">
                <div className="md:sticky md:top-24 self-start">
                  <p className={`text-[19px] font-bold ${gi === 0 ? "text-[#138A7E]" : "text-[#0E1A2B]"}`}>{g.era}</p>
                  <p className="mt-1 text-[14px] text-[#5B6676]">{g.range}</p>
                </div>
                <ol className="relative border-l-2 border-[#C9D0DA] pl-7 space-y-5">
                  {g.items.map(([y, t], i) => (
                    <li key={y + i} className="relative">
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[35px] top-[7px] h-3 w-3 rounded-full border-2 border-white ${
                          gi === 0 && i === 0 ? "bg-[#2EC4B6] ring-4 ring-[#2EC4B6]/20" : "bg-[#8A94A3]"
                        }`}
                      />
                      <p className="text-[13px] font-semibold text-[#5B6676]">{y}</p>
                      <p className="mt-0.5 text-[15.5px] leading-[1.65] text-[#1E2A3A]">{t}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B */}
      <section id="b2b" className="scroll-mt-20 bg-[#E9F7F3] border-y border-[#CDEBE3]">
        <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-14 md:py-16 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <h2 className="text-[26px] md:text-[32px] font-black tracking-[-0.02em]">위탁교육 문의</h2>
            <p className="mt-3 max-w-[38em] text-[16px] leading-[1.75] text-[#2B3646]">
              학교, 공공기관, 기업에 맞춘 AI·백엔드 교육을 기획하고 직접 진행합니다. Spring AI 에이전트, 사내망 RAG, Java·Spring
              백엔드 과정을 대상과 기간에 맞게 구성해 드립니다.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["학교·직업계고 출강", "공공기관 사내 교육", "기업 In-House 교육", "부트캠프 위탁 운영"].map((t) => (
                <li key={t} className="rounded-md bg-white px-3 py-1.5 text-[13.5px] text-[#2B3646] border border-[#CDEBE3]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 justify-self-start md:justify-self-end">
            <a
              href="#inquiry-form"
              onClick={openInquiry}
              className="inline-flex items-center justify-center rounded-md bg-[#0E1A2B] px-7 py-4 text-[16px] font-bold text-white hover:bg-[#1E2E45]"
            >
              위탁교육 문의서 작성
            </a>
            <a
              href={KAKAO_CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-[#FEE500] px-7 py-3 text-[15px] font-semibold text-[#191919] hover:bg-[#F5DC00]"
            >
              카카오톡으로 문의
            </a>
          </div>
        </div>
        <div id="inquiry-form" className="scroll-mt-20 max-w-[1120px] mx-auto px-5 md:px-8 pb-14 md:pb-16">
          {inquiryOpen ? (
            <InquiryForm onClose={() => setInquiryOpen(false)} />
          ) : (
            <button
              type="button"
              onClick={openInquiry}
              className="w-full rounded-md border-2 border-dashed border-[#9FD9CB] bg-white/60 px-6 py-6 text-[16px] font-semibold text-[#0E1A2B] hover:border-[#138A7E]"
            >
              문의서 열기
            </button>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#E3E7EC] bg-[#F4F6F9]">
        <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-10 flex flex-col md:flex-row md:items-start md:justify-between gap-6 text-[13px] leading-[1.8] text-[#5B6676]">
          <div>
            <img src="/itscoding-logo.svg" alt="이츠코딩" className="h-7 w-auto mb-4" />
            <p>상호명 이츠코딩, 대표 박매일, 사업자등록번호 485-42-01156</p>
            <p>광주 서구 금호동 1110, 010-7504-1975, bitcocom@empas.com</p>
            <p className="mt-3 text-[12px] text-[#8A94A3]">Copyright ⓒ 2022 IT'S CODING. All Rights Reserved.</p>
          </div>
          <div className="flex md:flex-col gap-4 md:gap-2 md:text-right">
            <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noreferrer" className="text-[#0E1A2B] hover:underline">
              카카오톡 상담
            </a>
            <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noreferrer" className="text-[#0E1A2B] hover:underline">
              위탁교육 문의
            </a>
            <a href="mailto:bitcocom@empas.com" className="text-[#0E1A2B] hover:underline">
              이메일 문의
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

const TARGETS = ["기업 재직자", "공공기관 직원", "대학생", "고등학생(특성화고·마이스터고)", "기타"];
const TOPICS = ["Spring AI 에이전트", "사내망 RAG", "Java·Spring 백엔드", "생성형 AI 활용", "기타"];
const MODES = ["출강(대면)", "온라인 실시간", "혼합", "미정"];

function InquiryForm({ onClose }) {
  const [f, setF] = useState({
    org: "", name: "", phone: "", email: "", target: "", topics: [], people: "", when: "", mode: "미정", message: "", agree: false, website: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const toggleTopic = (t) => setF({ ...f, topics: f.topics.includes(t) ? f.topics.filter((x) => x !== t) : [...f.topics, t] });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const r = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "문의를 보내지 못했습니다. 잠시 뒤 다시 시도해 주세요.");
      setStatus("done");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  };

  const field =
    "mt-2 w-full rounded-md border border-[#C9D0DA] bg-white px-4 py-3 text-[16px] font-normal text-[#0E1A2B] placeholder:text-[#8A94A3] focus:outline-none focus:border-[#0E1A2B] focus:ring-2 focus:ring-[#2EC4B6]/40";
  const label = "block text-[14px] font-semibold text-[#0E1A2B]";
  const chip = (on) =>
    `cursor-pointer rounded-md border px-3.5 py-2 text-[14.5px] font-normal ${on ? "border-[#0E1A2B] bg-[#0E1A2B] text-white" : "border-[#C9D0DA] bg-white text-[#2B3646] hover:border-[#0E1A2B]"}`;

  if (status === "done") {
    return (
      <div className="rounded-md border-2 border-[#0E1A2B] bg-white px-6 py-8 md:px-10" role="status">
        <p className="text-[24px] font-black">문의가 접수됐습니다</p>
        <p className="mt-3 text-[16px] leading-[1.75] text-[#3B4656]">
          {f.org} {f.name}님, 문의해 주셔서 감사합니다. 내용을 검토한 뒤 {f.phone} 또는 {f.email}로 연락드리겠습니다.
        </p>
        <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noreferrer" className="mt-6 inline-block text-[15px] font-semibold underline underline-offset-4">
          급하시면 카카오톡으로 알려 주세요
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-md border border-[#CDEBE3] bg-white px-6 py-8 md:px-10 md:py-10" noValidate>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[24px] font-black">위탁교육 문의서</p>
          <p className="mt-1 text-[14px] text-[#5B6676]">* 표시는 꼭 적어 주세요. 확인 후 담당자께 직접 연락드립니다.</p>
        </div>
        <button type="button" onClick={onClose} className="text-[14px] text-[#5B6676] hover:text-[#0E1A2B]">
          닫기
        </button>
      </div>

      <div className="mt-8 grid md:grid-cols-2 gap-x-6 gap-y-5">
        <label className={label}>
          기관·회사명 *
          <input className={field} value={f.org} onChange={set("org")} placeholder="예: 이츠고등학교, (주)이츠" autoComplete="organization" required />
        </label>
        <label className={label}>
          담당자 이름 *
          <input className={field} value={f.name} onChange={set("name")} autoComplete="name" required />
        </label>
        <label className={label}>
          연락처 *
          <input className={field} value={f.phone} onChange={set("phone")} placeholder="010-0000-0000" inputMode="tel" autoComplete="tel" required />
        </label>
        <label className={label}>
          이메일 *
          <input className={field} type="email" value={f.email} onChange={set("email")} autoComplete="email" required />
        </label>
        <label className={label}>
          교육 대상
          <select className={field} value={f.target} onChange={set("target")}>
            <option value="">선택해 주세요</option>
            {TARGETS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          예상 인원
          <input className={field} value={f.people} onChange={set("people")} placeholder="예: 20명" />
        </label>
        <label className={label}>
          희망 시기
          <input className={field} value={f.when} onChange={set("when")} placeholder="예: 2027년 3월, 주 2회 4주" />
        </label>
        <fieldset>
          <legend className={label}>교육 방식</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {MODES.map((m) => (
              <label key={m} className={chip(f.mode === m)}>
                <input type="radio" name="mode" value={m} checked={f.mode === m} onChange={set("mode")} className="sr-only" />
                {m}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <fieldset className="mt-6">
        <legend className={label}>희망 분야 (여러 개 고를 수 있습니다)</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <label key={t} className={chip(f.topics.includes(t))}>
              <input type="checkbox" checked={f.topics.includes(t)} onChange={() => toggleTopic(t)} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <label className={`${label} mt-6`}>
        문의 내용 *
        <textarea
          className={`${field} min-h-[140px]`}
          value={f.message}
          onChange={set("message")}
          placeholder="교육 목적, 수강생 수준, 원하는 결과물 등을 편하게 적어 주세요."
          required
        />
      </label>

      <input type="text" name="website" value={f.website} onChange={set("website")} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <label className="mt-6 flex items-start gap-3 text-[14.5px] leading-[1.6] text-[#2B3646]">
        <input type="checkbox" checked={f.agree} onChange={set("agree")} className="mt-1 h-4 w-4 accent-[#0E1A2B]" />
        <span>개인정보 수집·이용에 동의합니다 *</span>
      </label>
      <p className="mt-2 pl-7 text-[13px] leading-[1.7] text-[#5B6676]">
        수집 항목: 기관·회사명, 담당자 이름, 연락처, 이메일. 이용 목적: 위탁교육 상담과 견적 안내. 보유 기간: 상담 종료 후 1년.
        동의하지 않으시면 문의서를 보낼 수 없으며, 카카오톡으로 문의하실 수 있습니다.
      </p>

      {status === "error" && (
        <p className="mt-5 rounded-md bg-[#FDECEA] px-4 py-3 text-[14.5px] text-[#A82C23]" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-7 inline-flex items-center justify-center rounded-md bg-[#0E1A2B] px-8 py-4 text-[16px] font-semibold text-white hover:bg-[#1E2E45] disabled:opacity-60"
      >
        {status === "sending" ? "보내는 중" : "문의서 보내기"}
      </button>
    </form>
  );
}

function SectionHead({ title, sub }) {
  return (
    <div className="mb-10">
      <span className="block h-[3px] w-10 bg-[#2EC4B6]" aria-hidden="true" />
      <h2 className="mt-5 text-[28px] md:text-[34px] font-black tracking-[-0.02em]">{title}</h2>
      <p className="mt-2 text-[15px] text-[#5B6676]">{sub}</p>
    </div>
  );
}
