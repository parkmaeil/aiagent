import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  Database,
  FileText,
  HardDrive,
  Landmark,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Server,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";

/* ------------------------------------------------------------------
 * 이 부분만 바꾸면 페이지 전체에 반영됩니다.
 * ------------------------------------------------------------------ */
const KAKAO_CHANNEL_URL = "https://pf.kakao.com/_xccHmG";
// 새 강의용 구글 폼 주소를 넣으세요. 비워 두면 신청 버튼이 카카오톡 상담으로 연결됩니다.
const FORM_URL = "";
const APPLY_URL = FORM_URL || KAKAO_CHANNEL_URL;

const COURSE = {
  title: "비용 없는 사내망 RAG 구축",
  period: "2027.01.12 ~ 2027.02.04",
  periodNote: "임시 일정 · 확정 시 안내",
  days: "매주 화 · 목",
  time: "저녁 8:00 ~ 10:00 (회당 2시간)",
  sessions: "4주 8회 · 총 16시간",
  seats: "선착순 20명",
  minSeats: 8,
  price: 200000,
};

const won = (n) => n.toLocaleString("ko-KR") + "원";

const STACK = [
  "전자정부 표준프레임워크 5.1.0",
  "Spring Boot 3.5",
  "Spring AI 1.1.8",
  "Ollama · qwen3-4b",
  "ONNX 한국어 임베딩",
  "Redis Stack 벡터 DB",
];

const WHY = [
  {
    icon: <Wallet className="w-6 h-6 text-white" />,
    color: "from-emerald-500 to-teal-500",
    title: "API 비용 0원",
    body: "답변은 Ollama 로컬 LLM, 임베딩은 ONNX 모델이 내 PC에서 처리합니다. 토큰 요금도, 외부 API 키도 필요 없습니다.",
  },
  {
    icon: <Lock className="w-6 h-6 text-white" />,
    color: "from-blue-500 to-indigo-500",
    title: "사내망·폐쇄망에서 동작",
    body: "사내 문서가 외부로 나가지 않습니다. 인터넷 PC에서 준비한 파일을 반입해 폐쇄망에 배포하는 절차까지 다룹니다.",
  },
  {
    icon: <Landmark className="w-6 h-6 text-white" />,
    color: "from-violet-500 to-purple-500",
    title: "공공 표준 템플릿 그대로",
    body: "전자정부 표준프레임워크가 공개한 RAG 템플릿(egovframe-ai-rag)을 열어 실행하고, 코드를 읽고, 직접 고칩니다.",
  },
];

const CURRICULUM = [
  {
    week: "1주",
    items: [
      { no: 1, title: "RAG와 사내망 구성도", desc: "오픈북 시험으로 보는 RAG, 용어 6개, 시스템 구성도 한 장" },
      { no: 2, title: "개발 환경 점검 · 로컬 LLM", desc: "JDK·Git·Docker·Python 점검, Ollama 설치와 모델 대화" },
    ],
  },
  {
    week: "2주",
    items: [
      { no: 3, title: "한국어 임베딩 · 벡터 DB", desc: "ko-sroberta를 ONNX로 변환, Redis Stack 실행과 Redis Insight" },
      { no: 4, title: "전자정부 RAG 템플릿 실행", desc: "IntelliJ로 템플릿 열기, pom.xml·application.yml 읽기, 첫 질문" },
    ],
  },
  {
    week: "3주",
    items: [
      { no: 5, title: "문서가 지식이 되는 과정 (ETL)", desc: "리더 5종(md·docx·pdf·hwp·hwpx), 마스킹, 청크, 임베딩, 저장" },
      { no: 6, title: "질문 처리와 검색 품질 진단", desc: "가드·대화 메모리·질문 압축·벡터 검색, 로그로 원인 찾기" },
    ],
  },
  {
    week: "4주",
    items: [
      { no: 7, title: "답변 품질 개선", desc: "임계값·검색 개수·프롬프트 조정, 수정 전후 비교 실험" },
      { no: 8, title: "폐쇄망 배포 · 최종 발표", desc: "이미지·모델 반입과 배포, 우리 회사 문서로 만든 챗봇 발표" },
    ],
  },
];

const TARGETS = [
  "공공기관 프로젝트를 하는 SI 개발자",
  "Java·Spring으로 사내 AI 챗봇을 만들어야 하는 개발자",
  "외부 API 없이 RAG를 도입하려는 사내 IT 담당자",
  "Python RAG 강의만 보다가 Java로 구현하고 싶은 분",
];

const PREP = [
  { icon: <Cpu className="w-5 h-5 text-emerald-600" />, label: "PC", value: "Windows 10(22H2 이상) 또는 11, GPU 없어도 됨" },
  { icon: <Server className="w-5 h-5 text-emerald-600" />, label: "메모리", value: "RAM 16GB 이상 권장" },
  { icon: <HardDrive className="w-5 h-5 text-emerald-600" />, label: "저장 공간", value: "여유 공간 30GB 이상" },
  { icon: <FileText className="w-5 h-5 text-emerald-600" />, label: "선수 지식", value: "Java·Spring 기초 (Python은 몰라도 됨)" },
];

const FAQ = [
  {
    q: "GPU가 없는 노트북에서도 되나요?",
    a: "됩니다. 4B 크기 모델과 CPU용 ONNX 임베딩을 쓰도록 구성했습니다. 메모리는 16GB 이상을 권장합니다.",
  },
  {
    q: "설치하다 막히면 어떻게 하나요?",
    a: "첫 시간 전에 설치 점검표를 보내 드립니다. 막히는 부분은 카카오톡으로 미리 도와드려서 라이브 시간에는 실습에 집중합니다.",
  },
  {
    q: "회사 교육비로 결제할 수 있나요?",
    a: "사업자 계좌로 입금하시면 세금계산서 또는 현금영수증을 발행해 드립니다. 신청서에 회사명과 이메일을 적어 주세요.",
  },
  {
    q: "라이브에 빠지면 다시 볼 수 있나요?",
    a: "회차별 녹화본을 수강 기간 동안 다시 보실 수 있습니다.",
  },
  {
    q: "인원이 모자라면 어떻게 되나요?",
    a: `최소 ${COURSE.minSeats}명이 모이지 않으면 폐강하고, 낸 수강료는 전액 돌려드립니다.`,
  },
];

const SectionTitle = ({ eyebrow, title, sub }) => (
  <div className="text-center mb-10 md:mb-12">
    <p className="text-xs md:text-sm font-bold tracking-widest text-emerald-600 mb-3">{eyebrow}</p>
    <h2 className="text-2xl md:text-4xl font-black tracking-tight text-slate-800">{title}</h2>
    {sub && <p className="mt-4 text-sm md:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed">{sub}</p>}
  </div>
);

const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-slate-200 bg-white">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-bold text-slate-700 text-sm md:text-base">{q}</span>
        <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="px-6 pb-5 text-sm text-slate-500 leading-relaxed">{a}</p>}
    </div>
  );
};

export default function Rag() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "비용 없는 사내망 RAG 구축 라이브 | 이츠코딩";
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => {
      document.title = prevTitle;
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased selection:bg-emerald-100 overflow-x-hidden">
      {/* NAV */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrollY > 50 ? "bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <img src="/logo4.png" alt="이츠코딩 로고" className="h-9 w-auto object-contain" />
          </a>
          <div className="hidden md:flex items-center gap-2 text-[12px] text-slate-500">
            <span>{COURSE.sessions}</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span>{COURSE.days} 저녁 라이브</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span>{COURSE.seats}</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={KAKAO_CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#FEE500] bg-[#FEE500] text-[12px] font-semibold text-black shadow-sm hover:shadow-md transition"
            >
              <MessageCircle className="w-4 h-4" />
              카카오톡 상담
            </a>
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[12px] font-bold hover:shadow-lg hover:shadow-emerald-500/30 transition"
            >
              신청하기
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative pt-28 md:pt-36 pb-16 md:pb-24 px-6 bg-gradient-to-b from-emerald-50/70 via-white to-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1.25fr_1fr] gap-10 md:gap-14 items-center">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-emerald-200 px-4 py-1.5 shadow-sm mb-6">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span className="text-[11px] md:text-xs font-semibold text-slate-600">
                전자정부 표준프레임워크 RAG 템플릿 · 실시간 라이브
              </span>
            </div>
            <h1 className="text-[28px] md:text-5xl font-black tracking-tighter leading-tight text-slate-800">
              {COURSE.title}
              <br />
              <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                라이브 4주 완성
              </span>
            </h1>
            <p className="mt-5 text-sm md:text-lg text-slate-500 leading-relaxed max-w-xl mx-auto md:mx-0">
              외부 API 없이, 사내 문서로 답하는 챗봇을 내 PC에 직접 세웁니다. 호텔 매뉴얼 예제로 시작해서 마지막 주에는
              우리 회사 문서로 바꿔 봅니다.
            </p>
            <div className="mt-7 flex flex-wrap justify-center md:justify-start gap-2">
              {STACK.map((s) => (
                <span key={s} className="text-[11px] md:text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-full px-3 py-1">
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-col sm:flex-row justify-center md:justify-start gap-3">
              <a
                href={APPLY_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold shadow-lg shadow-emerald-500/20 hover:-translate-y-0.5 transition"
              >
                수강 신청하기
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#curriculum"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold hover:border-emerald-300 transition"
              >
                커리큘럼 보기
              </a>
            </div>
          </div>

          {/* 일정 카드 */}
          <div className="rounded-3xl bg-white border border-slate-200 shadow-xl p-7 md:p-8">
            <p className="text-xs font-bold tracking-widest text-emerald-600 mb-1">1기 모집</p>
            <p className="text-xl md:text-2xl font-black text-slate-800">{COURSE.period}</p>
            <p className="text-xs text-amber-600 font-semibold mt-1">{COURSE.periodNote}</p>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center gap-3 text-slate-600">
                <Calendar className="w-4 h-4 text-emerald-500" />
                {COURSE.days} · {COURSE.sessions}
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <Clock className="w-4 h-4 text-emerald-500" />
                {COURSE.time}
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <Users className="w-4 h-4 text-emerald-500" />
                {COURSE.seats} · 최소 {COURSE.minSeats}명 개강
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-slate-100 flex items-end justify-between">
              <div>
                <p className="text-xs text-slate-400">수강료</p>
                <p className="text-2xl md:text-3xl font-black text-slate-800 whitespace-nowrap">{won(COURSE.price)}</p>
              </div>
              <p className="text-[11px] text-slate-400 text-right leading-relaxed">
                계좌 입금
                <br />
                세금계산서·현금영수증
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* WHY */}
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionTitle eyebrow="WHY" title="왜 사내망 RAG인가" sub="클라우드 AI를 쓸 수 없는 기관과 회사에서도 바로 쓸 수 있는 구성입니다." />
          <div className="grid md:grid-cols-3 gap-6">
            {WHY.map((w) => (
              <div key={w.title} className="rounded-2xl bg-white border border-slate-200 p-7 shadow-sm hover:shadow-lg transition">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${w.color} flex items-center justify-center shadow-lg mb-5`}>
                  {w.icon}
                </div>
                <h3 className="text-lg font-black text-slate-800 mb-2">{w.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT YOU BUILD */}
      <section className="py-16 md:py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <SectionTitle eyebrow="WHAT YOU BUILD" title="강의가 끝나면 내 PC에 이것이 돌아갑니다" />
          <div className="grid md:grid-cols-[1fr_auto_1.3fr_auto_1fr] gap-4 items-center">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 text-center">
              <FileText className="w-8 h-8 text-slate-400 mx-auto mb-3" />
              <p className="font-bold text-slate-700">사내 문서 폴더</p>
              <p className="text-xs text-slate-400 mt-1">md · docx · pdf · hwp · hwpx</p>
            </div>
            <ArrowRight className="hidden md:block w-6 h-6 text-slate-300 mx-auto" />
            <div className="rounded-2xl bg-white border-2 border-emerald-300 p-6 text-center shadow-lg">
              <Server className="w-8 h-8 text-emerald-500 mx-auto mb-3" />
              <p className="font-black text-slate-800">전자정부 RAG 애플리케이션</p>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                문서 처리(ETL) → 임베딩 → 저장
                <br />
                질문 → 검색 → 답변 생성
              </p>
            </div>
            <ArrowRight className="hidden md:block w-6 h-6 text-slate-300 mx-auto" />
            <div className="grid gap-3">
              <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center gap-3">
                <Cpu className="w-6 h-6 text-violet-500" />
                <div>
                  <p className="font-bold text-slate-700 text-sm">Ollama 로컬 LLM</p>
                  <p className="text-xs text-slate-400">답변 생성</p>
                </div>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center gap-3">
                <Database className="w-6 h-6 text-rose-500" />
                <div>
                  <p className="font-bold text-slate-700 text-sm">Redis Stack</p>
                  <p className="text-xs text-slate-400">벡터 검색 · 대화 기록</p>
                </div>
              </div>
            </div>
          </div>
          <p className="text-center text-xs text-slate-400 mt-6">모든 구성 요소가 내 PC(또는 사내 서버) 안에서만 동작합니다.</p>
        </div>
      </section>

      {/* CURRICULUM */}
      <section id="curriculum" className="py-16 md:py-20 px-6 scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <SectionTitle
            eyebrow="CURRICULUM"
            title="4주 8회 커리큘럼"
            sub="매 회차 실습이 이어집니다. 앞 회차에서 만든 환경 위에 다음 회차를 쌓습니다."
          />
          <div className="space-y-6">
            {CURRICULUM.map((w) => (
              <div key={w.week} className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                <div className="px-6 py-3 bg-slate-800 text-white text-sm font-bold">{w.week}</div>
                <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                  {w.items.map((it) => (
                    <div key={it.no} className="p-6 flex gap-4">
                      <span className="w-9 h-9 shrink-0 rounded-xl bg-emerald-50 text-emerald-600 font-black flex items-center justify-center">
                        {it.no}
                      </span>
                      <div>
                        <p className="font-bold text-slate-800">{it.title}</p>
                        <p className="text-sm text-slate-500 mt-1 leading-relaxed">{it.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TARGET & PREP */}
      <section className="py-16 md:py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-white border border-slate-200 p-8">
            <h3 className="text-xl font-black text-slate-800 mb-6">이런 분께 맞습니다</h3>
            <ul className="space-y-3">
              {TARGETS.map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm md:text-base text-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-white border border-slate-200 p-8">
            <h3 className="text-xl font-black text-slate-800 mb-6">준비물</h3>
            <ul className="space-y-4">
              {PREP.map((p) => (
                <li key={p.label} className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">{p.icon}</span>
                  <div>
                    <p className="text-xs text-slate-400">{p.label}</p>
                    <p className="text-sm md:text-base text-slate-700 font-semibold">{p.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* INSTRUCTOR */}
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <SectionTitle eyebrow="INSTRUCTOR" title="강사 소개" />
          <div className="rounded-3xl bg-white border border-slate-200 p-8 md:p-10 shadow-xl flex flex-col md:flex-row gap-8 items-start">
            <div className="w-40 h-40 rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0 mx-auto md:mx-0">
              <img src="/park.jpg" alt="박매일 강사" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-bold text-slate-800">박매일 (이츠코딩 대표)</h4>
              <p className="text-sm text-slate-500 font-semibold mb-4">Backend · Spring AI Specialist</p>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                실무와 교육 현장을 20년 이상 오가며 Java·Spring 기반 백엔드 교육을 진행해 왔습니다. Spring AI 교재 저자이며,
                인프런·패스트캠퍼스에서 Java, Spring, Spring AI 강의를 운영하고 있습니다. 이번 과정은 전자정부 표준프레임워크
                RAG 템플릿을 사내망 환경에서 끝까지 돌려 본 실습 원고를 바탕으로 진행합니다.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href="https://www.inflearn.com/search?s=%EB%B0%95%EB%A7%A4%EC%9D%BC"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-violet-600 bg-violet-50 border border-violet-200 rounded-full px-3 py-1.5 hover:bg-violet-100"
                >
                  인프런 강의
                </a>
                <a
                  href="https://fastcampus.co.kr/search?keyword=%EB%B0%95%EB%A7%A4%EC%9D%BC"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-violet-600 bg-violet-50 border border-violet-200 rounded-full px-3 py-1.5 hover:bg-violet-100"
                >
                  패스트캠퍼스 강의
                </a>
                <a
                  href="/"
                  className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1.5 hover:bg-emerald-100"
                >
                  AI 에이전트 부트캠프
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICE & HOW TO APPLY */}
      <section className="py-16 md:py-20 px-6 bg-gradient-to-b from-emerald-50/60 to-white">
        <div className="max-w-4xl mx-auto">
          <SectionTitle eyebrow="APPLY" title="수강 신청 방법" />
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            {[
              { n: "1", t: "신청서 작성", d: "신청 버튼을 눌러 이름, 연락처, 이메일, 증빙(현금영수증·세금계산서)을 적습니다." },
              { n: "2", t: "안내 메일 · 입금", d: "24시간 안에 입금 계좌와 설치 점검표를 메일로 보내 드립니다." },
              { n: "3", t: "확정 · 증빙 발행", d: "입금 확인 후 수강 확정 문자와 함께 현금영수증 또는 세금계산서를 발행합니다." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl bg-white border border-slate-200 p-6">
                <p className="text-3xl font-black text-emerald-500 mb-2">{s.n}</p>
                <p className="font-bold text-slate-800 mb-1">{s.t}</p>
                <p className="text-sm text-slate-500 leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="rounded-3xl bg-slate-800 text-white p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-emerald-300 text-xs font-bold tracking-widest mb-2">1기 · {COURSE.period}</p>
              <p className="text-2xl md:text-3xl font-black">{won(COURSE.price)}</p>
              <p className="text-sm text-slate-300 mt-2">
                {COURSE.sessions} · {COURSE.seats} · 녹화본 제공
              </p>
            </div>
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-900 font-black hover:-translate-y-0.5 transition"
            >
              수강 신청하기
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <p className="text-xs text-slate-400 mt-4 leading-relaxed">
            환불: 개강 전 취소 시 전액 환불, 개강 후에는 남은 회차 비율만큼 환불합니다. 최소 인원 미달로 폐강되면 전액 환불합니다.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <SectionTitle eyebrow="FAQ" title="자주 묻는 질문" />
          <div className="space-y-3">
            {FAQ.map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6 border-t border-slate-200 bg-slate-50">
        <div className="max-w-6xl mx-auto text-center">
          <img src="/logo.png" alt="이츠코딩 로고" className="h-16 w-auto object-contain mx-auto mb-6" />
          <div className="flex items-center justify-center gap-4 md:gap-6 mb-8 text-sm">
            <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-emerald-600 flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4" />
              카카오톡 상담
            </a>
            <span className="text-slate-300">|</span>
            <a href="mailto:bitcocom@empas.com" className="text-slate-500 hover:text-emerald-600 flex items-center gap-1.5">
              <Mail className="w-4 h-4" />
              이메일 문의
            </a>
          </div>
          <div className="border-t border-slate-200 pt-8 text-[11px] md:text-xs text-slate-400 leading-relaxed space-y-1">
            <p>상호명 이츠코딩 | 대표 박매일 | 사업자등록번호 485-42-01156</p>
            <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1"><Phone className="w-3 h-3" />010-7504-1975</span>
              <span className="inline-flex items-center gap-1"><Mail className="w-3 h-3" />bitcocom@empas.com</span>
              <span className="inline-flex items-center gap-1"><MapPin className="w-3 h-3" />광주 서구 금호동 1110</span>
            </p>
            <p className="pt-4 tracking-[0.15em] uppercase text-[10px]">Copyright ⓒ 2022 IT'S CODING. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
