import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { useNotices, isDate } from "../lib/notices.js";
import { HeroArt, BizArt, GrowthArt, NetworkArt } from "../components/LineArt.jsx";
import { YouTubeVideo, YOUTUBE_CHANNEL } from "../components/YouTube.jsx";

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
    summary: "외부 API 없이 사내 문서로 답하는 챗봇을 Spring AI와 전자정부 표준프레임워크로 내 PC에 직접 구축합니다.",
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
    start: "2027-01-12",
    startLabel: "2027.1.12 개강",
    when: "화, 목 저녁 8시",
  },
];

const NEXT = {
  label: "2기 · 피지컬 AI",
  title: "ESP32-S3 보드를 활용한 AIoT 음성 서비스 제작 과정",
  summary:
    "손바닥만 한 ESP32-S3 보드에 마이크와 스피커를 달고, Spring AI 서버와 연결해 말로 묻고 말로 답하는 AI 기기를 직접 만듭니다. 화면 속 AI를 넘어 현실의 기기를 움직이는 피지컬 AI의 첫걸음입니다.",
  ask: "구미라면축제 언제 해? 카카오톡으로 알려줘",
  answer: "음성으로 축제 일정을 안내하고, 지도 링크가 담긴 카카오톡을 보내 드렸어요.",
  flow: [
    ["음성 입력", "ESP32-S3 + I2S 마이크"],
    ["음성 인식", "WebSocket 수신, Whisper STT"],
    ["도구 선택", "Spring AI가 의도를 읽고 Tool 호출"],
    ["실행", "공공데이터 API, 카카오톡 전송"],
    ["음성 응답", "TTS, I2S 스피커 출력"],
  ],
  parts: ["ESP32-S3", "INMP441 마이크", "MAX98357 스피커", "OLED 0.96", "DHT11 온습도 센서"],
  learn: [
    "ESP32-S3 회로 구성과 I2S 오디오 입출력",
    "WebSocket 음성 스트리밍과 Spring Boot 서버",
    "Whisper STT 앞단의 무음·잡음 3단계 필터링",
    "Spring AI Tool Calling으로 공공데이터(축제, 관광, 우리말샘) 연결",
    "MCP(JSON-RPC)로 기기 쪽 C++ 도구(온습도, 소리 제어) 등록",
    "카카오톡 메시지 전송과 TTS 음성 응답",
  ],
  demo: "https://youtu.be/YoUFRIFQV-c",
};

// 실제로 진행한 과정만 넣습니다. 비어 있으면 "지난 기업 컨설팅 교육" 섹션과 메뉴가 보이지 않습니다.
const PAST = [];

const VALUES = [
  ["<", "본질", "OPENING", "원리부터 이해하고 코드로 표현합니다. 콘텐츠를 만들 때도, 기업을 도울 때도 왜 그렇게 동작하는지에서 시작합니다."],
  ["/", "지능", "INTELLIGENCE", "기술에 AI를 더합니다. Spring AI 에이전트와 RAG로 기업과 개발자가 혼자 하기 어렵던 일을 해내도록 돕습니다."],
  [">", "성장", "GROWTH", "콘텐츠를 보고, 컨설팅을 받고, 교육을 마치면 실제로 돌아가는 결과물이 남아 다음 단계로 이어집니다."],
];

const CAREERS = [
  "패스트캠퍼스 백엔드 부트캠프 강의",
  "광주인공지능사관학교 강의",
  "한국전력공사 In-House 코딩교육",
  "소프트웨어마이스터고 산학협력교사",
  "스마트인재개발원 교육부장",
  "한양대학교 ERICA 온라인 강의",
  "대학 및 기업체 다수 강의",
  "직업능력개발훈련교사 (인공지능, 정보기술, 디자인, 문화콘텐츠 등)",
];

const HISTORY_STATS = [
  ["2004년", "첫 대학 강의"],
  ["12년", "IT교육센터 운영 및 컨설팅"],
  ["9,231명", "인프런 수강생 (2026년 12월)"],
  ["9개", "국가 자격 (기사, 교원, 훈련교사)"],
];

const HERO_STATS = [
  ["18곳", "함께한 기관과 기업"],
  ["9,231명", "온라인 콘텐츠 수강생"],
  ["98%", "수강 만족도 (인프런 수강평 705개)"],
  ["20년+", "교육·컨설팅 현장 경험"],
];

const HISTORY = [
  {
    era: "이츠코딩",
    range: "2022 – 현재",
    items: [
      ["2027", "「비용 없는 사내망 RAG 구축」 기업 컨설팅 교육 1기 개강"],
      ["2026", "광주소프트웨어마이스터고등학교 산학협력교사 (3월~11월)"],
      ["2026", "운남어린이도서관 문화교실: 스마트폰 하나로 인생 2막 AI 마스터 클래스 (5월~11월)"],
      ["2026", "제주산학융합원 온디바이스 AI 성장 스케일업 지원 사업 (귤곰컨설팅, 5월~10월)"],
      ["2026", "코스콤 기업 교육: IntelliJ를 통한 Spring Boot 기반 Java 프로그래밍 (8월, 3일)"],
      ["2026", "전북인공지능고등학교 산학협력교사, 인공지능·디지털트윈 직업능력개발훈련교사 자격 취득"],
      ["2025", "인프런 Spring AI 실전 시리즈 공개 (AI 에이전트, Multi Agent, 코드 리뷰 에이전트, PlayMCP)"],
      ["2025", "코스콤 기업 교육: Spring AI를 사용해서 AI 서버 만들기 (8월, 2일)"],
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
      ["2017", "디자인, 문화콘텐츠 직업능력개발훈련교사 자격 취득"],
      ["2015", "한국산업인력공단 NCS 기업활용 컨설턴트, 조선대학교 산업기술창업대학원 강의"],
      ["2014", "한국사물인터넷연구원 설립 (SW 개발과 기업 기술 자문), 목포대학교 LINC 사업단 교육"],
      ["2013", "정보통신산업진흥원(NIPA) SW 융합 채용연수과정 공동책임자"],
      ["2011", "광주정보문화산업진흥원 IT·SW 전문인력 양성교육"],
      ["2009", "비트소프트웨어교육센터 설립, IT 국비위탁교육과 해외취업 사업 운영"],
    ],
  },
  {
    era: "현장 개발과 첫 강의",
    range: "2002 – 2008",
    items: [
      ["2008", "호남대학교 해외취업 프로그램 운영, 교원자격(전자계산) 취득, 직업능력개발훈련교사 자격 취득 (정보기술개발, 정보기술전략·계획, 정보기술운영·관리)"],
      ["2007", "알엠텍 기술연구소에서 공장자동화 SW 구축"],
      ["2004", "조선이공대학교 컴퓨터정보과 SW 프로그래밍 강의"],
      ["2002", "한국정보통신대학교 부설 한국정보통신교육원 강의 (Java, .NET, CBD, 모바일 과정, 2005년까지 총 1,678시간)"],
    ],
  },
];

const REVIEWS = [
  {
    who: "할수있다",
    text: "완강했습니다. 제 인생에서 최고의 강의를 뽑으라면 단연코 이 강의를 뽑겠습니다. 두말할 필요없는 레전드 강의입니다. 그림으로 설명해 주시는 거 이해 엄청 잘되고…",
    featured: true,
  },
  {
    who: "bigho98",
    text: "MCP Client와 MCP Server가 어떻게 연결되고 통신하는지 상당히 궁금했었는데, 이번 강의를 통해 상당 부분 이해할 수 있었습니다. 작동되는 서버와 툴을 만들고 PlayMCP에 직접 등록해보는 일련의 과정들이 매우 흥미로웠습니다.",
  },
  {
    who: "kamuie627",
    text: "java 개발자로 ai 분야에 좀 거부감이 있었는데 가볍게 따라하면서 앞으로 어떻게 해야할지 도움이 되었습니다.",
  },
  {
    who: "bigho98",
    text: "예전에는 챗 모델 고유의 요청, 응답 객체 필드명을 하나하나 매핑하느라 힘들었는데 이렇게 쉽고 놀라운 Spring AI가 있었네요. 덕분에 정말 많이 배웠습니다.",
  },
  {
    who: "사랑2",
    text: "이렇게 선도적으로 ai 분야 내용을 정리해 주셔서 넘 감사드립니다. 늘 잘 보고 있습니다. 감사합니다.",
  },
];

const WHAT = [
  ["온라인 콘텐츠 개발·공급", "인프런, 패스트캠퍼스 등에 Java, Spring, Spring AI 강의 콘텐츠를 만들어 공급"],
  ["기업 컨설팅", "Spring AI 에이전트, 사내망 RAG 등 기업의 AI·백엔드 도입 자문"],
  ["교육", "재직자·일반인·학생이 함께하는 기업 컨설팅 교육과 학교·기관·기업 맞춤 위탁교육"],
];

/* 함께한 기관과 기업 (히스토리에 나온 곳만) */
const PARTNERS = [
  "코스콤", "한국전력공사", "인프런", "패스트캠퍼스", "이지스퍼블리싱", "제주산학융합원", "광주소프트웨어마이스터고",
  "전북인공지능고", "조선대학교", "한양대학교 ERICA", "정보통신산업진흥원", "한국산업인력공단", "목포대학교", "호남대학교",
  "조선이공대학교", "광주정보문화산업진흥원", "스마트인재개발원", "운남어린이도서관",
];

/* 사업 분야 */
const BUSINESS = [
  {
    sym: "<",
    en: "CONTENTS",
    art: "contents",
    title: "온라인 콘텐츠 개발·공급",
    desc: "Java, Spring, Spring AI 강의 콘텐츠와 교재를 직접 기획하고 만들어 교육 플랫폼과 출판사에 공급합니다.",
    items: ["인프런 Spring AI 실전 시리즈", "패스트캠퍼스 백엔드 부트캠프", "이지스퍼블리싱 「Do it! 스프링 AI」 집필"],
    link: ["인프런 강의 보기", "https://www.inflearn.com/users/75499/@bitcocom"],
  },
  {
    sym: "/",
    en: "CONSULTING",
    art: "consulting",
    title: "기업 AI 도입 컨설팅",
    desc: "외부로 문서를 보내지 않는 사내망 AI부터 업무에 붙는 AI 에이전트까지, 기업 환경에 맞는 도입 방법을 함께 설계합니다.",
    items: ["Spring AI 에이전트 도입 자문", "사내망 RAG(문서 검색 챗봇) 구축", "온디바이스 AI 사업 컨설팅"],
    link: ["컨설팅 문의하기", "#inquiry-form"],
  },
  {
    sym: ">",
    en: "EDUCATION",
    art: "education",
    title: "기업·기관 교육",
    desc: "결과물이 남는 실습 중심 교육을 공개 과정과 맞춤 위탁교육으로 운영합니다. 재직자, 일반인, 학생 누구나 참여할 수 있습니다.",
    items: ["기업 컨설팅 교육 (공개 과정)", "기업 위탁교육 (코스콤 등)", "학교·기관 맞춤 교육"],
    link: ["교육 과정 보기", "#open"],
  },
];

/* 주요 실적: 이츠코딩 설립 이후 */
const WORKS = [
  ["2026", "기업 교육", "코스콤", "IntelliJ를 통한 Spring Boot 기반 Java 프로그래밍", "3일 과정"],
  ["2026", "컨설팅", "제주산학융합원", "온디바이스 AI 성장 스케일업 지원 사업", "귤곰컨설팅, 5월~10월"],
  ["2026", "학교", "광주소프트웨어마이스터고등학교", "산학협력교사", "3월~11월"],
  ["2026", "학교", "전북인공지능고등학교", "산학협력교사", "인공지능·디지털트윈 훈련교사 자격 취득"],
  ["2026", "기관 교육", "운남어린이도서관 문화교실", "스마트폰 하나로 인생 2막 AI 마스터 클래스", "5월~11월"],
  ["2025", "기업 교육", "코스콤", "Spring AI를 사용해서 AI 서버 만들기", "2일 과정"],
  ["2025", "콘텐츠", "인프런", "Spring AI 실전 시리즈", "AI 에이전트, Multi Agent, 코드 리뷰 에이전트, PlayMCP"],
  ["2023", "교육", "패스트캠퍼스", "백엔드 부트캠프 프로젝트 강사", "Java·Spring 백엔드"],
];
/* 《Do it! 스프링 AI를 활용한 AI 에이전트 개발 입문》 실무 예제 5가지 (유튜브 영상) */
const BOOK_TALK = { id: "OP_hU3qwkWo", start: 1271, title: "스프링 AI로 AI 에이전트·사내 RAG 만들기, 실습 예제 5가지 (저자 강연)" };
const EXAMPLES = [
  { id: "9dFW_GeFyKI", start: 9, tag: "AI 에이전트", title: "코딩 튜터 AI 에이전트", desc: "질문에 답하고 코드를 설명해 주는 코딩 튜터 에이전트를 Spring AI로 만듭니다." },
  { id: "dp4SKO7zJmo", start: 178, tag: "RAG", title: "비용 없는 사내 RAG 시스템", desc: "외부 API 없이 사내 문서로 답하는 챗봇을 내 PC에 직접 구축합니다.", link: ["1기 라이브 강의 보기", "/rag"] },
  { id: "Ph63GtkbeZ0", start: 145, tag: "LLM 서비스", title: "LLM 맞춤 예약 알림 서비스", desc: "LLM이 예약 정보를 읽고 사람마다 맞춘 알림 문구를 만들어 보내는 서비스입니다." },
  { id: "YoUFRIFQV-c", start: 5, tag: "피지컬 AI", title: "ESP32-S3 AIoT 음성 서비스", desc: "ESP32-S3 보드에 음성 인식과 AI를 연결해 말로 묻고 답하는 기기를 만듭니다.", link: ["2기 과정 준비 중", "#next"] },
  { id: "1vR9k-cEtQg", start: 218, tag: "피지컬 AI", title: "음성 제어 로봇 시뮬레이션", desc: "음성 명령을 AI가 알아듣고 시뮬레이션 속 로봇을 움직입니다." },
];

const WORK_TAG = {
  "기업 교육": "bg-[#E8F6F3] text-[#0F7A6F]",
  컨설팅: "bg-[#0B1A2A] text-white",
  학교: "bg-[#EEF1F5] text-[#2A3545]",
  "기관 교육": "bg-[#EEF1F5] text-[#2A3545]",
  교육: "bg-[#E8F6F3] text-[#0F7A6F]",
  콘텐츠: "bg-[#FDECEA] text-[#B4322A]",
};

function daysUntil(iso) {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Seoul" }));
  now.setHours(0, 0, 0, 0);
  const t = new Date(iso + "T00:00:00");
  return Math.round((t - now) / 86400000);
}

function DDay({ start }) {
  const d = daysUntil(start);
  if (d > 0) return <>D-{d}</>;
  if (d === 0) return <>오늘 개강</>;
  return <>진행 중</>;
}

/* 메인 공지사항: public/notice.json 에서 date가 있는 공지를 최신순으로 한 줄씩 돌려 보여 줍니다 */
function NoticeLink({ n, className, children, tabIndex }) {
  if (!n.href) return <span className={className}>{children}</span>;
  if (/^https?:/.test(n.href)) return <a href={n.href} target="_blank" rel="noreferrer" tabIndex={tabIndex} className={className}>{children}</a>;
  if (n.href.startsWith("/#")) return <a href={n.href.slice(1)} tabIndex={tabIndex} className={className}>{children}</a>;
  return <Link to={n.href} tabIndex={tabIndex} className={className}>{children}</Link>;
}

function NoticeBoard() {
  const all = useNotices();
  const [i, setI] = useState(0);
  const [anim, setAnim] = useState(true);
  const [paused, setPaused] = useState(false);
  // 최신 공지 5개가 차례로 돌아갑니다. 전체 목록은 /notice 에서 봅니다.
  const list = all
    .filter((n) => isDate(n.date))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, 5);
  const len = list.length;
  const H = 64;

  // 3.5초마다 한 칸 위로 굴립니다. 마지막 뒤에 첫 공지를 한 번 더 붙여 끊김 없이 처음으로 돌아갑니다.
  useEffect(() => {
    if (len < 2 || paused) return;
    const t = setTimeout(() => {
      setAnim(true);
      setI((x) => x + 1);
    }, 3500);
    return () => clearTimeout(t);
  }, [i, len, paused]);
  useEffect(() => {
    if (i < len || len < 2) return;
    const t = setTimeout(() => {
      setAnim(false);
      setI(0);
    }, 520);
    return () => clearTimeout(t);
  }, [i, len]);

  if (len === 0) return null;
  const rows = len > 1 ? [...list, list[0]] : list;
  const reduce = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <section aria-labelledby="notice-h" className="bg-[#08131F] text-white border-t border-white/10">
      <div className="max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 border-b border-white/10">
        <div className="flex items-center gap-4 md:gap-8" style={{ height: H }}>
          <h2 id="notice-h" className="shrink-0 flex items-center gap-2 text-[16px] md:text-[17px] font-black tracking-[-0.02em] text-white">
            <Link to="/notice" className="hover:text-[#5EDBC4]">공지사항</Link>
            <span className="ml-3 md:ml-5 h-4 w-px bg-white/20" aria-hidden="true" />
          </h2>
          <div
            className="relative min-w-0 flex-1 overflow-hidden"
            style={{ height: H }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <ul
              className="m-0 p-0"
              style={{
                transform: `translateY(-${i * H}px)`,
                transition: anim && !reduce ? "transform .5s cubic-bezier(.4,0,.2,1)" : "none",
              }}
            >
              {rows.map((n, idx) => {
                const clone = idx === len && len > 1;
                const visible = idx === i || (i === len && idx === len);
                return (
                  <li key={n.id + (clone ? "-c" : "")} aria-hidden={!visible || clone || undefined} className="flex items-center gap-3 md:gap-4" style={{ height: H }}>
                    <span className="min-w-0 truncate text-[15px] md:text-[16px] font-semibold text-[#E6EDF3]">
                      <span className="md:hidden">{n.short || n.text}</span>
                      <span className="hidden md:inline">{n.text}</span>
                    </span>
                    <span className="hidden sm:inline shrink-0 text-[13.5px] tabular-nums text-[#7F93A7]">{n.date.replaceAll("-", ".")}</span>
                    {n.href && (
                      <NoticeLink
                        n={n}
                        tabIndex={visible && !clone ? undefined : -1}
                        className="shrink-0 inline-flex items-center gap-0.5 whitespace-nowrap rounded-full border border-white/25 px-3 py-1 text-[13px] font-bold text-[#5EDBC4] hover:border-[#5EDBC4]"
                      >
                        {n.cta}
                        <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </NoticeLink>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          {len > 1 && (
            <span className="hidden md:inline shrink-0 text-[13px] font-semibold tabular-nums text-[#7F93A7]" aria-hidden="true">
              {(i % len) + 1} / {len}
            </span>
          )}
          <Link
            to="/notice"
            className="shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 h-9 text-[14px] font-bold text-[#A9B8C7] hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#2EC4B6]"
          >
            <span className="hidden sm:inline">전체 보기</span>
            <span className="text-[20px] leading-none font-light" aria-hidden="true">+</span>
            <span className="sr-only sm:hidden">공지사항 전체 보기</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);
  const MENU = [
    ["사업 분야", "#business"],
    ["컨설팅 교육 신청", "#open"],
    ["다음 교육", "#next"],
    ...(PAST.length > 0 ? [["지난 과정", "#past"]] : []),
    ["주요 실적", "#works"],
    ["히스토리", "#history"],
    ["공지사항", "/notice"],
    ["기업 문의", "#inquiry-form"],
  ];
  const openInquiry = (e) => {
    e?.preventDefault();
    setInquiryOpen(true);
    requestAnimationFrame(() => document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const live = OPEN[0];
  // 다른 페이지에서 /#works, /#inquiry-form 처럼 들어오면 그 자리로 내려갑니다
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    if (id === "inquiry-form") setInquiryOpen(true);
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#0B1A2A] font-['Pretendard',sans-serif] [word-break:keep-all]">
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
      />
      <style>{`
        @keyframes ic-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
        @keyframes ic-pulse { 0%,100% { opacity: 1; } 50% { opacity: .35; } }
        .ic-draw [pathLength] { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ic-draw 1.6s cubic-bezier(.65,0,.35,1) .2s forwards; }
        @keyframes ic-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .ic-float1 { animation: ic-float 6s ease-in-out infinite; } .ic-float2 { animation: ic-float 7s ease-in-out 1s infinite; } .ic-float3 { animation: ic-float 6.5s ease-in-out .5s infinite; }
        .ic-draw .ic-d2 { animation-delay: .9s; } .ic-draw .ic-d3 { animation-delay: 1.1s; } .ic-draw .ic-d4 { animation-delay: 1.3s; }
        .ic-pulse { animation: ic-pulse 1.8s ease-in-out infinite; }
        
        @media (prefers-reduced-motion: reduce) {
          .ic-draw [pathLength] { animation: none; stroke-dashoffset: 0; }
          .ic-float1, .ic-float2, .ic-float3 { animation: none; }
          .ic-pulse { animation: none; }
        }
      `}</style>

      {/* HEADER */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-[#E2E8EC]">
        <div className="max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <Link
            to="/"
            aria-label="이츠코딩 홈"
            onClick={(e) => {
              // 이미 메인에 있으면 맨 위로 올라가고, 주소의 #위치 표시도 지웁니다
              e.preventDefault();
              window.history.replaceState(null, "", "/");
              window.scrollTo({ top: 0, behavior: "smooth" });
              setMenuOpen(false);
            }}
          >
            <img src="/itscoding-logo.svg" alt="이츠코딩" className="h-8 w-auto" />
          </Link>
          <nav className="flex items-center gap-2 md:gap-6 text-[14px]" aria-label="주 메뉴">
            {MENU.map(([t, h]) => (
              <a
                key={t}
                href={h}
                onClick={h === "#inquiry-form" ? openInquiry : undefined}
                className="hidden md:inline text-[#5B6676] hover:text-[#0B1A2A]"
              >
                {t}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
              className="md:hidden -mr-2 grid h-10 w-10 place-items-center rounded-md text-[#2EC4B6] hover:bg-[#EEF9F5]"
            >
              <span className="relative block h-[16px] w-[22px]" aria-hidden="true">
                <span className={`absolute left-0 h-[2.5px] w-full rounded bg-current transition-all ${menuOpen ? "top-[7px] rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-[7px] h-[2.5px] w-full rounded bg-current transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-[2.5px] w-full rounded bg-current transition-all ${menuOpen ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
              </span>
            </button>
          </nav>
        </div>
        {menuOpen && (
          <div id="mobile-menu" className="md:hidden border-t border-[#E2E8EC] bg-white">
            <ul className="px-5 py-2">
              {MENU.map(([t, h]) => (
                <li key={t} className="border-b last:border-b-0 border-[#EEF1F4]">
                  <a
                    href={h}
                    onClick={(e) => {
                      setMenuOpen(false);
                      if (h === "#inquiry-form") openInquiry(e);
                    }}
                    className="flex items-center justify-between py-4 text-[16px] font-semibold text-[#0B1A2A]"
                  >
                    {t}
                    <span className="text-[#6B7685]" aria-hidden="true">›</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#F1F8F6_0%,#F4F9F8_100%)] text-[#0B1A2A] border-b border-[#E2E8EC] shadow-[0_1px_0_rgba(11,26,42,.02),0_12px_24px_-22px_rgba(11,26,42,.25)]">
        {/* 라인 일러스트: 로고 알약과 RAG 흐름 */}
        <HeroArt className="pointer-events-none absolute right-6 xl:right-[max(1.5rem,calc((100vw-1240px)/2))] top-2 hidden lg:block w-[46%] max-w-[640px]" />

        <div className="relative max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 pt-14 pb-10 md:pt-24 md:pb-14">
          <div className="grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-10 items-center">
            <div>
              <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[15px] md:text-[16px] font-semibold tracking-[-0.01em] text-[#4A5566]">
                <span>온라인 콘텐츠 개발·공급</span>
                <span className="text-[22px] md:text-[24px] leading-none font-black text-[#2EC4B6]" aria-hidden="true">/</span>
                <span>기업 컨설팅</span>
              </p>
              <h1 className="mt-6 text-[42px] leading-[1.16] md:text-[72px] md:leading-[1.08] font-black tracking-[-0.035em]">
                영향력 있는{" "}
                <br className="md:hidden" />
                개발자,
                <br />
                <span className="text-[#0F8F82]">
                  {/* AI의 A: 이츠코딩 로고의 / 만 민트로 강조하고 나머지 획은 회색 */}
                  <span className="sr-only">A</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 40 42"
                    className="inline-block align-baseline"
                    style={{ height: "0.74em", width: "0.7em", marginRight: "0.02em", overflow: "visible" }}
                  >
                    <path d="M20 3 L36 40" fill="none" stroke="#8D99A7" strokeWidth="7.5" strokeLinecap="round" />
                    <path d="M10.5 28 L29.5 28" fill="none" stroke="#8D99A7" strokeWidth="6.5" strokeLinecap="round" />
                    <path d="M4 40 L20 3" fill="none" stroke="#2EC4B6" strokeWidth="8.5" strokeLinecap="round" />
                  </svg>
                  I로 일하는 기업
                </span>
              </h1>
              <p className="mt-7 max-w-[30em] text-[16.5px] md:text-[18px] leading-[1.8] text-[#3B4656]">
                개발자에게는 AI 시대에 통하는 실력을, 기업에는 AI로 일하는 방법을 만듭니다. 이츠코딩은 AI·백엔드 온라인 콘텐츠를 개발해
                공급하고, 기업의 AI 도입을 컨설팅합니다.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#open"
                  className="inline-flex items-center rounded-md bg-[#0B1A2A] px-7 py-4 text-[16px] font-bold text-white hover:bg-[#1C3047] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]"
                >
                  컨설팅 교육 신청하기
                </a>
                <a
                  href="#inquiry-form"
                  onClick={openInquiry}
                  className="inline-flex items-center rounded-md border border-[#D5DDE3] bg-white px-6 py-4 text-[16px] font-semibold text-[#0B1A2A] hover:bg-[#F5F7F8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]"
                >
                  기업 문의
                </a>
              </div>
            </div>

            {/* 메인 이미지 + 모집 중 티켓 (PC는 이미지가 배경에 깔리고, 휴대폰은 여기서 보입니다) */}
            <div className="relative lg:pl-6">
            <HeroArt className="lg:hidden w-full max-w-[460px] mx-auto" />
            <Link
              to={live.to}
              className="group relative mt-2 lg:mt-[320px] lg:ml-auto lg:mr-6 block max-w-[380px] w-full rounded-xl bg-white text-[#0B1A2A] ring-1 ring-[#E2E8EC] shadow-[0_30px_70px_-28px_rgba(11,26,42,.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5EDBC4]"
            >
              <div className="flex items-center justify-between px-6 pt-5">
                <span className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#0F7A6F]">
                  <span className="ic-pulse h-2 w-2 rounded-full bg-[#2EC4B6]" aria-hidden="true" />
                  지금 모집 중
                </span>
                <span className="rounded-md bg-[#0B1A2A] px-2.5 py-1 text-[14px] font-black text-[#5EDBC4] tabular-nums">
                  <DDay start={live.start} />
                </span>
              </div>
              <div className="px-6 pt-3 pb-5">
                <p className="text-[14px] text-[#5B6676]">기업 컨설팅 교육 {live.cohort.replace(" 모집 중", "")}, 재직자·일반인·학생 참여 가능</p>
                <p className="mt-1 text-[25px] font-black leading-[1.25] tracking-[-0.02em]">{live.title}</p>
                <p className="mt-2 text-[14.5px] text-[#3B4656]">
                  {live.startLabel}, {live.when}
                </p>
              </div>
              {/* 절취선 */}
              <div className="relative h-6" aria-hidden="true">
                <span className="absolute left-[-12px] top-0 h-6 w-6 rounded-full bg-[#F6FAF9] ring-1 ring-[#E2E8EC]" />
                <span className="absolute right-[-12px] top-0 h-6 w-6 rounded-full bg-[#F6FAF9] ring-1 ring-[#E2E8EC]" />
                <span className="absolute left-5 right-5 top-1/2 border-t-2 border-dashed border-[#D5DAE1]" />
              </div>
              <div className="flex items-end justify-between gap-4 px-6 pt-3 pb-6">
                <div>
                  <p className="text-[14px] text-[#6B7685]">
                    <span className="line-through">정가 {live.listPrice}</span>
                    <span className="ml-2 font-semibold text-[#C8372D]">{live.priceNote}</span>
                  </p>
                  <p className="mt-0.5 text-[30px] font-black leading-none tracking-[-0.02em]">{live.price}</p>
                </div>
                <span className="rounded-md bg-[#C8372D] px-4 py-3 text-[15px] font-bold text-white group-hover:bg-[#A82C23]">자세히 보기</span>
              </div>
            </Link>
            </div>
          </div>

          {/* 숫자 */}
          <dl className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 border-t border-[#E2E8EC]">
            {HERO_STATS.map(([n, l], i) => (
              <div key={l} className={`flex flex-col py-6 md:py-7 ${i % 2 ? "pl-5 md:pl-8" : "pr-5"} ${i > 0 ? "md:border-l md:border-[#E2E8EC] md:pl-8" : ""}`}>
                <dt className="order-2 mt-1.5 text-[13.5px] text-[#5B6676]">{l}</dt>
                <dd className="text-[30px] md:text-[40px] font-black leading-none tracking-[-0.03em]">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* VALUES */}
      <section className="relative max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 py-16 md:py-24">
        <GrowthArt className="pointer-events-none absolute right-5 md:right-8 top-10 md:top-14 hidden md:block w-[40%] max-w-[480px]" />
        <SectionHead title="이츠코딩이 일하는 방식" sub="개발자의 영향력과 기업의 AI 전환, 로고의 세 기호에 담은 약속입니다" />
        <ol className="relative z-10 grid md:grid-cols-3 gap-px bg-[#E2E8EC] rounded-xl overflow-hidden border border-[#E2E8EC]">
          {VALUES.map(([mark, ko, en, d]) => (
            <li key={en} className="bg-white p-7 md:p-9">
              <span
                className="block text-[84px] md:text-[104px] leading-[0.8] font-black bg-[linear-gradient(135deg,#7ED9A2,#2EC4B6)] bg-clip-text text-transparent"
                aria-hidden="true"
              >
                {mark}
              </span>
              <p className="mt-6 flex items-baseline gap-3">
                <span className="text-[24px] font-black">{ko}</span>
                <span className="text-[13.5px] tracking-[0.14em] text-[#5B6676]">{en}</span>
              </p>
              <p className="mt-3 text-[15.5px] leading-[1.75] text-[#3B4656]">{d}</p>
              {mark === "/" && (
                <p className="mt-5 flex items-center gap-2.5 border-t border-dashed border-[#D5DDE3] pt-4 text-[14px] font-semibold text-[#0F7A6F]">
                  <svg aria-hidden="true" viewBox="0 0 40 42" className="h-[18px] w-[18px] shrink-0" style={{ overflow: "visible" }}>
                    <path d="M20 3 L36 40" fill="none" stroke="#8D99A7" strokeWidth="7.5" strokeLinecap="round" />
                    <path d="M10.5 28 L29.5 28" fill="none" stroke="#8D99A7" strokeWidth="6.5" strokeLinecap="round" />
                    <path d="M4 40 L20 3" fill="none" stroke="#2EC4B6" strokeWidth="8.5" strokeLinecap="round" />
                  </svg>
                  기술에 지능( / ) 한 획을 더하면, AI가 됩니다
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* BUSINESS */}
      <section id="business" className="scroll-mt-20 bg-[#F4F7F6] border-y border-[#E2E8EC]">
        <div className="max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 py-16 md:py-24">
        <SectionHead title="사업 분야" sub="콘텐츠로 검증한 기술을 기업에 컨설팅하고, 그 경험을 다시 교육으로 나눕니다" />
        <div className="grid md:grid-cols-3 gap-5">
          {BUSINESS.map((b) => (
            <article key={b.title} className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E8EC] bg-white shadow-[0_1px_2px_rgba(11,26,42,.05),0_14px_34px_-18px_rgba(11,26,42,.22)] hover:border-[#0B1A2A] transition-colors">
              <BizArt kind={b.art} />
              <div className="flex flex-1 flex-col p-8 md:p-9 pt-6 md:pt-7">
              <p className="flex items-baseline justify-between">
                <span className="text-[52px] leading-none font-black text-[#2EC4B6]" aria-hidden="true">{b.sym}</span>
                <span className="text-[12.5px] font-bold tracking-[0.14em] text-[#9AA6B2]">{b.en}</span>
              </p>
              <h3 className="mt-7 text-[23px] md:text-[25px] font-extrabold tracking-[-0.025em]">{b.title}</h3>
              <p className="mt-3 text-[15.5px] leading-[1.75] text-[#4A5566]">{b.desc}</p>
              <ul className="mt-6 space-y-2.5 border-t border-[#EEF1F4] pt-5">
                {b.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-[15px] font-semibold text-[#2A3545]">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2EC4B6]" aria-hidden="true" />
                    {it}
                  </li>
                ))}
              </ul>
              <a
                href={b.link[1]}
                onClick={b.link[1] === "#inquiry-form" ? openInquiry : undefined}
                target={/^https?:/.test(b.link[1]) ? "_blank" : undefined}
                rel="noreferrer"
                className="mt-auto pt-8 inline-flex items-center gap-1 text-[15.5px] font-bold text-[#0F7A6F] hover:text-[#0B1A2A]"
              >
                {b.link[0]}
                <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true"><path d="M7 4l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
              </div>
            </article>
          ))}
        </div>
        </div>
      </section>

      {/* OPEN */}
      <section id="open" className="scroll-mt-20 bg-white">
        <div className="max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 py-16 md:py-24">
          <SectionHead title="모집 중인 기업 컨설팅 교육" sub="지금 신청할 수 있는 과정입니다. 재직자, 일반인, 학생 누구나 참여할 수 있습니다" />
          <div className="space-y-6">
            {OPEN.map((c) => (
              <Link
                key={c.to}
                to={c.to}
                className="group block rounded-xl overflow-hidden bg-white border border-[#D5DDE3] shadow-[0_20px_50px_-30px_rgba(11,26,42,.45)] hover:border-[#0B1A2A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2EC4B6]"
              >
                <div className="grid md:grid-cols-[1.35fr_1fr]">
                  <div className="p-7 md:p-10">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#E3F6F1] px-3 py-1 text-[14px] font-bold text-[#0F7A6F]">
                        <span className="ic-pulse h-2 w-2 rounded-full bg-[#2EC4B6]" aria-hidden="true" />
                        {c.cohort}
                      </span>
                      <span className="rounded-full border border-[#D5DDE3] px-3 py-1 text-[14px] text-[#3B4656]">재직자·일반인·학생 참여 가능</span>
                      <span className="rounded-full bg-[#0B1A2A] px-3 py-1 text-[14px] font-black text-[#5EDBC4] tabular-nums">
                        개강 <DDay start={c.start} />
                      </span>
                    </div>
                    <h3 className="mt-5 text-[30px] md:text-[40px] font-black leading-[1.18] tracking-[-0.025em]">{c.title}</h3>
                    <p className="mt-4 text-[16px] leading-[1.75] text-[#3B4656] max-w-[30em]">{c.summary}</p>
                    <p className="mt-5 inline-block rounded-md border-2 border-[#C8372D] px-3 py-1.5 text-[15px] font-bold text-[#C8372D]">
                      {c.goal}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {c.tags.map((t) => (
                        <li key={t} className="rounded-md bg-[#F1F4F7] px-3 py-1.5 text-[14px] text-[#3B4656]">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="relative bg-[#0B1A2A] text-white p-7 md:p-10 flex flex-col overflow-hidden">
                    <div aria-hidden="true" className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#2EC4B6] opacity-20 blur-[70px]" />
                    <dl className="relative space-y-3.5">
                      {c.facts.map(([k, v]) => (
                        <div key={k} className="flex gap-4 text-[15px]">
                          <dt className="w-10 shrink-0 text-[#8FA3B7]">{k}</dt>
                          <dd className="font-semibold">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="relative mt-8 md:mt-auto pt-6 border-t border-white/15">
                      <p className="text-[14px] text-[#8FA3B7]">
                        <span className="line-through">정가 {c.listPrice}</span>
                        <span className="ml-2 text-[#F2A39C] font-semibold">{c.priceNote}</span>
                      </p>
                      <p className="mt-1 text-[36px] font-black leading-none tracking-[-0.02em]">{c.price}</p>
                      <span className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-[#C8372D] px-6 py-4 text-[16px] font-semibold text-white group-hover:bg-[#A82C23]">
                        자세히 보고 신청하기
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEXT */}
      <section id="next" className="scroll-mt-20 relative overflow-hidden bg-[#0B1A2A] text-white">
        <div aria-hidden="true" className="absolute right-[-160px] top-[-160px] h-[520px] w-[520px] rounded-full bg-[#7ED9A2] opacity-[0.14] blur-[120px]" />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.5] [background-image:radial-gradient(rgba(94,219,196,.22)_1.2px,transparent_1.2px)] [background-size:26px_26px] [mask-image:linear-gradient(90deg,transparent_0%,#000_60%)]"
        />
        <div className="relative max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 py-16 md:py-24">
          <SectionHead dark title="다음 기업 컨설팅 교육" sub="준비 중인 과정입니다. 일정이 정해지면 가장 먼저 알려 드립니다" />

          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-12 items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#5EDBC4] px-3 py-1 text-[14px] font-black text-[#0B1A2A]">{NEXT.label}</span>
                <span className="rounded-full border border-white/20 px-3 py-1 text-[14px] text-[#C9D3DE]">준비 중, 일정 미정</span>
              </div>
              <h3 className="mt-5 text-[28px] md:text-[38px] font-black leading-[1.22] tracking-[-0.025em]">{NEXT.title}</h3>
              <p className="mt-5 max-w-[34em] text-[16px] leading-[1.8] text-[#B7C5D3]">{NEXT.summary}</p>

              {/* 대화 예시 */}
              <div className="mt-8 max-w-[30em] space-y-3" aria-label="기기와 나누는 대화 예시">
                <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-md bg-[#5EDBC4] px-4 py-3 text-[15.5px] font-semibold text-[#0B1A2A]">
                  🎙 {NEXT.ask}
                </p>
                <p className="w-fit max-w-[88%] rounded-2xl rounded-bl-md bg-white/10 px-4 py-3 text-[15.5px] text-white">🔊 {NEXT.answer}</p>
              </div>

              <ul className="mt-8 flex flex-wrap gap-2" aria-label="사용하는 부품">
                {NEXT.parts.map((t) => (
                  <li key={t} className="rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-[13.5px] text-[#DCE5EE]">
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={KAKAO_CHANNEL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-md bg-[#FEE500] px-6 py-3.5 text-[15.5px] font-bold text-[#191919] hover:bg-[#F5DC00]"
                >
                  개강 소식 받기
                </a>
                <a
                  href={NEXT.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3.5 text-[15.5px] font-semibold text-white hover:bg-white/10"
                >
                  <span aria-hidden="true" className="text-[#5EDBC4]">▶</span>
                  시연 영상 보기
                </a>
              </div>
            </div>

            <div className="space-y-6">
              {/* 음성 흐름 */}
              <div className="rounded-xl border border-white/12 bg-white/[0.04] p-6 md:p-7">
                <p className="text-[15px] font-bold text-[#5EDBC4]">말 한마디가 실행되기까지</p>
                <ol className="mt-5 space-y-0">
                  {NEXT.flow.map(([t, d], i) => (
                    <li key={t} className="relative flex gap-4 pb-5 last:pb-0">
                      {i < NEXT.flow.length - 1 && (
                        <span aria-hidden="true" className="absolute left-[15px] top-8 bottom-0 w-px bg-gradient-to-b from-[#5EDBC4]/60 to-[#5EDBC4]/10" />
                      )}
                      <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#5EDBC4]/50 bg-[#0B1A2A] text-[14px] font-black text-[#5EDBC4] tabular-nums">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">
                        <span className="block text-[16px] font-bold">{t}</span>
                        <span className="block text-[14px] text-[#A9B8C7]">{d}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* 배우는 내용 */}
              <div className="rounded-xl bg-white text-[#0B1A2A] p-6 md:p-7">
                <p className="text-[15px] font-bold">이런 걸 배웁니다</p>
                <ul className="mt-4 space-y-2.5">
                  {NEXT.learn.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-[14.5px] leading-[1.6] text-[#2B3646]">
                      <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2EC4B6]" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAST */}
      {PAST.length > 0 && (
      <section id="past" className="scroll-mt-20 max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 py-16 md:py-24">
        <SectionHead title="지난 기업 컨설팅 교육" sub="모집이 끝난 과정입니다. 과정 소개는 계속 볼 수 있습니다" />
        <div className="grid md:grid-cols-[1.6fr_1fr] gap-6 items-start">
          <details className="group rounded-xl border border-[#D5DDE3] bg-white">
            <summary className="list-none cursor-pointer flex items-center justify-between gap-4 px-6 py-5 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2EC4B6]">
              <span>
                <span className="block text-[18px] font-bold">
                  지난 과정 <span className="text-[#0F7A6F]">{PAST.length}개</span>
                </span>
                <span className="mt-1 block text-[14px] text-[#5B6676]">최근: {PAST[0].title}</span>
              </span>
              <span
                className="grid h-10 w-10 place-items-center rounded-full border border-[#D5DDE3] text-[24px] leading-none font-light text-[#3B4656] transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <ul className="border-t border-[#E2E8EC]">
              {PAST.map((c) => (
                <li key={c.to} className="border-b last:border-b-0 border-[#E2E8EC]">
                  <Link
                    to={c.to}
                    className="group/row flex items-center justify-between gap-5 px-6 py-5 hover:bg-[#F7FAF9] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#2EC4B6]"
                  >
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#E3E7EC] px-2.5 py-0.5 text-[13px] font-semibold text-[#5B6676]">모집 종료</span>
                        <span className="text-[14px] text-[#5B6676]">{c.period}</span>
                      </span>
                      <span className="mt-2 block text-[17px] font-bold leading-snug group-hover/row:underline underline-offset-4">{c.title}</span>
                      <span className="mt-1 block text-[14.5px] leading-[1.6] text-[#3B4656]">{c.summary}</span>
                      <span className="mt-2 block text-[14px] text-[#5B6676]">{c.tags.join(" · ")}</span>
                    </span>
                    <span className="shrink-0 text-[14px] font-semibold whitespace-nowrap">소개 보기 ›</span>
                  </Link>
                </li>
              ))}
            </ul>
          </details>
          <div className="rounded-xl bg-[#FFF9C4] p-6 md:p-7">
            <p className="text-[18px] font-bold">다음 교육 소식 받기</p>
            <p className="mt-2 text-[15px] leading-[1.7] text-[#3B4656]">카카오톡 채널을 추가하시면 새 컨설팅 교육이 열릴 때 가장 먼저 알려 드립니다.</p>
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
      </section>
      )}

      {/* WORKS */}
      <section id="works" className="scroll-mt-20 bg-[#F4F7F6] border-y border-[#E2E8EC]">
        <div className="max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 py-16 md:py-24">
          <SectionHead title="주요 실적" sub="이츠코딩 설립 이후 기업, 기관, 학교와 함께한 교육과 컨설팅입니다" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WORKS.map(([y, cat, org, title, note]) => (
              <li key={org + title} className="flex flex-col rounded-2xl bg-white border border-[#E2E8EC] p-7 shadow-[0_1px_2px_rgba(11,26,42,.05),0_14px_34px_-18px_rgba(11,26,42,.22)]">
                <div className="flex items-center justify-between">
                  <span className={`rounded-md px-2.5 py-1 text-[13px] font-bold ${WORK_TAG[cat]}`}>{cat}</span>
                  <span className="text-[15px] font-extrabold tabular-nums text-[#9AA6B2]">{y}</span>
                </div>
                <p className="mt-6 text-[15px] font-bold text-[#0F7A6F]">{org}</p>
                <p className="mt-1.5 text-[19px] md:text-[20px] font-extrabold leading-snug tracking-[-0.02em]">{title}</p>
                <p className="mt-auto pt-5 text-[14.5px] text-[#6B7685]">{note}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <a
              href="#history"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0B1A2A] bg-white px-7 py-3.5 text-[16px] font-bold text-[#0B1A2A] hover:bg-[#0B1A2A] hover:text-white"
            >
              더 많은 실적은 이츠코딩 히스토리에서
              <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true"><path d="M7 4l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="scroll-mt-20 max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 py-16 md:py-24">
        <SectionHead title="수강생 후기" sub="박매일 강사의 인프런 강의 수강평을 그대로 옮겼습니다" />
        <div className="-mt-4 mb-10 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-xl border border-[#E2E8EC] bg-[#F4F7F6] px-6 py-5">
          {[
            ["9,231명", "인프런 수강생"],
            ["705개", "수강평"],
            ["98%", "만족도"],
          ].map(([n, l]) => (
            <p key={l} className="flex items-baseline gap-2">
              <span className="text-[26px] md:text-[30px] font-black tracking-[-0.02em] text-[#0B1A2A]">{n}</span>
              <span className="text-[14px] text-[#5B6676]">{l}</span>
            </p>
          ))}
          <span className="text-[13.5px] text-[#6B7685]">2026년 12월 기준</span>
          <a
            href="https://www.inflearn.com/users/75499/@bitcocom"
            target="_blank"
            rel="noreferrer"
            className="sm:ml-auto text-[14.5px] font-semibold text-[#0B1A2A] underline underline-offset-4 decoration-[#B9C1CC] hover:decoration-[#0B1A2A]"
          >
            인프런에서 전체 수강평 보기
          </a>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {REVIEWS.map((r, i) => (
            <figure
              key={i}
              className={`rounded-xl p-6 md:p-7 flex flex-col ${
                r.featured ? "md:row-span-2 bg-[#0B1A2A] text-white justify-between" : "bg-[#F4F7F6] border border-[#E2E8EC]"
              }`}
            >
              <div>
                <p className={`text-[17px] tracking-[2px] ${r.featured ? "text-[#FFD43B]" : "text-[#F5B400]"}`} aria-label="별점 5점">
                  ★★★★★
                </p>
                <blockquote
                  className={`mt-4 ${r.featured ? "text-[22px] md:text-[26px] font-bold leading-[1.55] tracking-[-0.01em]" : "text-[15.5px] leading-[1.75] text-[#2B3646]"}`}
                >
                  {r.featured && <span className="block text-[64px] leading-[0.6] font-black text-[#5EDBC4]" aria-hidden="true">“</span>}
                  {r.text}
                </blockquote>
              </div>
              <figcaption className={`mt-5 text-[13.5px] ${r.featured ? "text-[#8FA3B7]" : "text-[#5B6676]"}`}>
                {r.who} · 인프런 수강평
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-20 bg-[#F4F7F6] border-y border-[#E2E8EC]">
        <div className="max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 py-16 md:py-24">
          <SectionHead title="이츠코딩 대표" sub="직접 만들어 보고, 콘텐츠와 컨설팅에 담습니다" />
          <div className="grid lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-12 items-start">
            <div>
              <div className="flex gap-6 items-start">
                <div className="shrink-0 w-32 md:w-44">
                  <img src="/park.jpg" alt="박매일 강사" className="w-32 h-[154px] md:w-44 md:h-[212px] object-cover rounded-xl" />
                  <a href="/card" className="mt-2.5 flex items-center justify-center gap-1.5 h-9 rounded-lg border border-[#D5DDE3] text-[13.5px] font-bold text-[#0F7A6F] hover:border-[#2EC4B6] hover:bg-[#EEF9F5] focus-visible:outline-2 focus-visible:outline-[#2EC4B6]">
                    <span aria-hidden="true" className="font-black text-[#2EC4B6]">&lt;/&gt;</span> 디지털 명함
                  </a>
                </div>
                <div>
                  <p className="text-[26px] font-black">박매일</p>
                  <p className="mt-1 text-[14px] text-[#5B6676]">이츠코딩 대표, Spring AI 교재 저자 (이지스퍼블리싱)</p>
                  <p className="mt-4 text-[15.5px] leading-[1.8] text-[#3B4656]">
                    20년 넘게 실무와 교육 현장을 오가며 Java와 Spring 백엔드를 다뤄 왔습니다. 지금은 이츠코딩에서 AI·백엔드 온라인
                    콘텐츠를 개발해 공급하고, 기업의 Spring AI 에이전트와 RAG 도입을 컨설팅합니다.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
                    {[
                      ["인프런 강의", "https://www.inflearn.com/users/75499/@bitcocom"],
                      ["패스트캠퍼스 강의", "https://fastcampus.co.kr/search?keyword=%EB%B0%95%EB%A7%A4%EC%9D%BC"],
                      ["유튜브 채널", YOUTUBE_CHANNEL],
                    ].map(([t, h]) => (
                      <a
                        key={t}
                        href={h}
                        target="_blank"
                        rel="noreferrer"
                        className="underline underline-offset-4 decoration-[#B9C1CC] hover:decoration-[#0B1A2A]"
                      >
                        {t}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <details className="group mt-8 rounded-xl border border-[#E2E8EC] bg-white shadow-[0_1px_2px_rgba(11,26,42,.05),0_14px_34px_-18px_rgba(11,26,42,.22)]">
                <summary className="list-none cursor-pointer flex items-center justify-between gap-4 px-5 py-4 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2EC4B6]">
                  <span className="text-[17px] font-bold">
                    강사 경력 <span className="text-[#0F7A6F]">20년</span>
                    <span className="ml-2 text-[14px] font-normal text-[#5B6676]">주요 강의 이력 {CAREERS.length}개</span>
                  </span>
                  <span
                    className="grid h-9 w-9 place-items-center rounded-full border border-[#D5DDE3] text-[22px] leading-none font-light text-[#3B4656] transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <ul className="grid sm:grid-cols-2 gap-2.5 px-5 pb-5">
                  {CAREERS.map((c) => (
                    <li key={c} className="flex items-start gap-3 rounded-md bg-[#F4F7F6] px-4 py-3 text-[14.5px] leading-[1.5] text-[#2B3646]">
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

            <div className="relative overflow-hidden rounded-xl bg-[#0B1A2A] text-white p-7 md:p-9">
              <div aria-hidden="true" className="absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-[#7ED9A2] opacity-20 blur-[70px]" />
              <div className="relative flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-7 items-center sm:items-start">
                <img
                  src="/rag/book-springai.png"
                  width="496"
                  height="637"
                  alt="Do it! 스프링 AI를 활용한 AI 에이전트 개발 입문 표지"
                  className="w-[180px] h-auto shrink-0 rounded-[3px] shadow-[10px_14px_0_rgba(94,219,196,.25)] -rotate-[2deg]"
                />
                <div>
                  <p className="text-[14px] font-semibold text-[#5EDBC4]">강사 저서, 이지스퍼블리싱</p>
                  <p className="mt-2 text-[22px] font-black leading-snug">Do it! 스프링 AI를 활용한 AI 에이전트 개발 입문</p>
                  <p className="mt-1 text-[14px] text-[#A9B8C7]">박매일 지음</p>
                  <p className="mt-4 text-[15px] leading-[1.75] text-[#C9D3DE]">
                    LLM, RAG, 도구 호출, MCP, 멀티모달, 벡터 DB까지 Spring AI로 AI 에이전트를 만드는 기본기를 처음부터 다룹니다.
                  </p>
                </div>
              </div>
              <div className="relative mt-8 border-t border-white/10 pt-6">
                <p className="mb-3 text-[14px] font-semibold text-[#5EDBC4]">저자 강연 <span className="font-normal text-[#A9B8C7]">(이지스퍼블리싱 제공)</span></p>
                <YouTubeVideo id={BOOK_TALK.id} start={BOOK_TALK.start} title={BOOK_TALK.title} />
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-semibold">
                  <a href="#examples" className="text-[#5EDBC4] hover:text-white">
                    책 속 실무 예제 5가지 보기
                  </a>
                  <a href={YOUTUBE_CHANNEL} target="_blank" rel="noreferrer" className="text-[#C9D3DE] underline underline-offset-4 decoration-white/30 hover:text-white hover:decoration-white">
                    이츠코딩 유튜브 채널
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXAMPLES: 책 속 실무 예제 */}
      <section id="examples" className="scroll-mt-20 max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 py-16 md:py-24">
        <SectionHead title="책 속 실무 예제 5가지" sub="《Do it! 스프링 AI를 활용한 AI 에이전트 개발 입문》에서 직접 만든 결과물입니다. 영상으로 확인해 보세요" />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {EXAMPLES.map((x, i) => (
            <li key={x.id} className="flex flex-col rounded-xl border border-[#E2E8EC] bg-white p-3 shadow-[0_1px_2px_rgba(11,26,42,.05),0_14px_34px_-18px_rgba(11,26,42,.22)]">
              <YouTubeVideo id={x.id} start={x.start} title={x.title} />
              <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
                <p className="flex items-center gap-2 text-[13.5px] font-bold">
                  <span className="tabular-nums text-[#8A98A8]">예제 {i + 1}</span>
                  <span className="rounded-full bg-[#E3F7F3] px-2.5 py-0.5 text-[#0F7A6F]">{x.tag}</span>
                </p>
                <h3 className="mt-2.5 text-[19px] font-extrabold tracking-[-0.02em]">{x.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.7] text-[#4A5566]">{x.desc}</p>
                {x.link && (
                  <a href={x.link[1]} className="mt-auto pt-4 inline-flex items-center gap-1 self-start text-[14.5px] font-bold text-[#0F7A6F] hover:text-[#0B1A2A]">
                    {x.link[0]}
                    <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </a>
                )}
              </div>
            </li>
          ))}
          <li className="flex flex-col justify-center rounded-xl border border-dashed border-[#C9D3D1] bg-[#F4F9F8] p-7">
            <p className="text-[19px] font-extrabold leading-snug tracking-[-0.02em]">책으로 익히고,<br />라이브 강의로 실무에 붙입니다</p>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#4A5566]">온라인 라이브 강의에서는 책 예제보다 더 자세히, 실제 화면(UI)까지 함께 만듭니다.</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[14.5px] font-bold">
              <a href="/rag" className="text-[#0F7A6F] hover:text-[#0B1A2A]">컨설팅 교육 보기</a>
              <a href={YOUTUBE_CHANNEL} target="_blank" rel="noreferrer" className="text-[#4A5566] underline underline-offset-4 decoration-[#B9C1CC] hover:text-[#0B1A2A]">유튜브 채널</a>
            </div>
          </li>
        </ol>
      </section>

      {/* HISTORY */}
      <section id="history" className="scroll-mt-20 border-t border-[#E2E8EC] max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 py-16 md:py-24">
        <SectionHead title="이츠코딩 히스토리" sub="현장 개발자에서 교육센터, 학교를 거쳐 콘텐츠 개발과 기업 컨설팅까지" />
        {(() => {
          const Era = ({ g, first }) => (
            <div className={first ? "" : "mt-12"}>
              <div className="flex items-baseline gap-3 border-b-2 border-[#0B1A2A] pb-3">
                <h3 className="text-[19px] md:text-[21px] font-extrabold">{g.era}</h3>
                <span className="text-[14px] font-semibold tabular-nums text-[#6B7685]">{g.range}</span>
              </div>
              <ol>
                {g.items.map(([y, t], idx) => {
                  const showYear = idx === 0 || g.items[idx - 1][0] !== y;
                  return (
                    <li key={t} className="grid grid-cols-[64px_1fr] md:grid-cols-[140px_1fr] gap-4 border-b border-[#EEF1F4] py-5">
                      <span className={`text-[20px] md:text-[28px] font-extrabold tabular-nums leading-none tracking-[-0.03em] ${showYear ? "text-[#0B1A2A]" : "text-transparent select-none"}`}>{y}</span>
                      <span className="text-[16px] md:text-[17px] leading-[1.6] text-[#2A3545]">{t}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          );
          const [cur, ...past] = HISTORY;
          return (
            <>
              <Era g={cur} first />
              <details className="group mt-8">
                <summary className="list-none cursor-pointer flex items-center justify-between gap-4 rounded-xl border border-[#E2E8EC] bg-white px-5 md:px-6 py-4 shadow-[0_1px_2px_rgba(11,26,42,.05),0_14px_34px_-18px_rgba(11,26,42,.22)] focus-visible:outline-2 focus-visible:outline-[#2EC4B6]">
                  <span>
                    <span className="block text-[16px] md:text-[17px] font-bold text-[#0B1A2A]">이전 이력 더 보기</span>
                    <span className="block mt-0.5 text-[13.5px] text-[#6B7685]">
                      {past[past.length - 1].range.split(" ")[0]}년부터 · {past.map((g) => g.era).join(", ")}
                    </span>
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#D5DDE3] text-[22px] leading-none font-light text-[#3B4656] transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="pt-4">
                  {past.map((g) => (
                    <Era key={g.era} g={g} />
                  ))}
                </div>
              </details>
            </>
          );
        })()}
        <div className="mt-14 rounded-2xl bg-[#F4F7F6] px-6 md:px-8 py-7">
          <h3 className="text-[16px] font-extrabold text-[#0B1A2A]">함께한 기관과 기업</h3>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5">
            {PARTNERS.map((p) => (
              <li key={p} className="text-[15px] md:text-[16px] font-bold tracking-[-0.02em] text-[#6B7685]">{p}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* B2B */}
      <section id="b2b" className="scroll-mt-20 relative overflow-hidden bg-[#0B1A2A] text-white">
        <NetworkArt className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-full md:w-[60%] max-w-[860px] opacity-80" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,#0B1A2A_0%,rgba(11,26,42,.9)_40%,rgba(11,26,42,.2)_100%)] max-md:bg-[rgba(11,26,42,.75)]" />
        <div className="relative max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 pt-16 md:pt-28 pb-10 grid md:grid-cols-[1fr_auto] gap-8 items-end">
          <div>
            <SectionHead dark title="기업 컨설팅·위탁교육 문의" sub="AI로 일하는 기업, 이츠코딩이 함께 설계합니다. 학교·기관·기업에 맞춘 교육도 직접 진행합니다" />
            <p className="-mt-4 max-w-[38em] text-[16px] leading-[1.75] text-[#C9D3DE]">
              Spring AI 에이전트, 사내망 RAG, Java·Spring 백엔드를 기업 상황과 대상, 기간에 맞게 구성해 드립니다.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["기업 AI 도입 컨설팅", "사내망 RAG 구축 자문", "기업 In-House 교육", "학교·공공기관 위탁교육"].map((t) => (
                <li key={t} className="rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-[13.5px] text-[#DCE5EE]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 justify-self-start md:justify-self-end">
            <a
              href="#inquiry-form"
              onClick={openInquiry}
              className="inline-flex items-center justify-center rounded-md bg-[#5EDBC4] px-7 py-4 text-[16px] font-bold text-[#0B1A2A] hover:bg-[#7EE6D2]"
            >
              문의서 작성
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
        <div id="inquiry-form" className="relative scroll-mt-20 max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 pb-16 md:pb-24 text-[#0B1A2A]">
          {inquiryOpen ? (
            <InquiryForm onClose={() => setInquiryOpen(false)} />
          ) : (
            <button
              type="button"
              onClick={openInquiry}
              className="w-full rounded-xl border-2 border-dashed border-white/20 px-6 py-6 text-[16px] font-semibold text-white hover:border-[#5EDBC4]"
            >
              문의서 열기
            </button>
          )}
        </div>
      </section>

      {/* NOTICE */}
      <NoticeBoard />

      {/* FOOTER */}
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
            <a href="#inquiry-form" onClick={openInquiry} className="text-white hover:underline">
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

const TARGETS = ["기업 재직자", "공공기관 직원", "대학생", "고등학생(특성화고·마이스터고)", "기타"];
const TOPICS = ["기업 AI 도입 컨설팅", "Spring AI 에이전트", "사내망 RAG", "Java·Spring 백엔드", "생성형 AI 활용", "기타"];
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
    "mt-2 w-full rounded-md border border-[#C9D0DA] bg-white px-4 py-3 text-[16px] font-normal text-[#0E1A2B] placeholder:text-[#6B7685] focus:outline-none focus:border-[#0E1A2B] focus:ring-2 focus:ring-[#2EC4B6]/40";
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
          <p className="text-[24px] font-black">기업 컨설팅·위탁교육 문의서</p>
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
      <p className="mt-2 pl-7 text-[14px] leading-[1.7] text-[#5B6676]">
        수집 항목: 기관·회사명, 담당자 이름, 연락처, 이메일. 이용 목적: 컨설팅·위탁교육 상담과 견적 안내. 보유 기간: 상담 종료 후 1년.
        동의하지 않으시면 문의서를 보낼 수 없으며, 카카오톡으로 문의하실 수 있습니다.{" "}
        <a href="/privacy" target="_blank" rel="noreferrer" className="underline underline-offset-2">개인정보처리방침</a>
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

function HistoryGroup({ g, current = false }) {
  return (
    <div className="grid md:grid-cols-[240px_1fr] gap-x-10 gap-y-4">
      <div className="md:sticky md:top-24 self-start">
        <p className="text-[15px] font-black tabular-nums text-[#2EC4B6]">{g.range}</p>
        <p className={`mt-1 text-[21px] font-black leading-snug ${current ? "text-[#0B1A2A]" : "text-[#3B4656]"}`}>{g.era}</p>
      </div>
      <ol className="relative border-l-2 border-[#D5DDE3] pl-7 space-y-5">
        {g.items.map(([y, t], i) => (
          <li key={y + i} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[35px] top-[7px] h-3 w-3 rounded-full border-2 border-white ${
                current && i === 0 ? "bg-[#2EC4B6] ring-4 ring-[#2EC4B6]/25" : "bg-[#6B7685]"
              }`}
            />
            <p className="text-[14px] font-bold tabular-nums text-[#5B6676]">{y}</p>
            <p className="mt-0.5 text-[15.5px] leading-[1.65] text-[#1E2A3A]">{t}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function SectionHead({ title, sub, dark = false }) {
  return (
    <div className="mb-10 md:mb-12">
      <span className="flex items-center gap-1.5 text-[15px] font-black" aria-hidden="true">
        <span className="text-[#2EC4B6]">&lt;</span>
        <span className={`h-[3px] w-8 rounded-full ${dark ? "bg-white/30" : "bg-[#0B1A2A]/15"}`} />
        <span className="text-[#2EC4B6]">&gt;</span>
      </span>
      <h2 className={`mt-4 text-[30px] md:text-[38px] font-black tracking-[-0.025em] leading-[1.2] ${dark ? "text-white" : "text-[#0B1A2A]"}`}>{title}</h2>
      {sub && <p className={`mt-2.5 text-[15.5px] ${dark ? "text-[#A9B8C7]" : "text-[#5B6676]"}`}>{sub}</p>}
    </div>
  );
}
