import React, { useEffect } from "react";

/* ------------------------------------------------------------------
 * 이 부분만 바꾸면 페이지 전체에 반영됩니다.
 * ------------------------------------------------------------------ */
const KAKAO_CHANNEL_URL = "https://pf.kakao.com/_xccHmG";
// 새 강의용 구글 폼 주소를 넣으세요. 비워 두면 신청 버튼이 카카오톡 상담으로 연결됩니다.
const FORM_URL = "";
const APPLY_URL = FORM_URL || KAKAO_CHANNEL_URL;

const COURSE = {
  cohort: "1기",
  period: "2027년 1월 12일 – 2월 4일",
  periodNote: "임시 일정이며, 확정되면 신청자께 따로 알려 드립니다.",
  days: "매주 화요일, 목요일",
  time: "저녁 8시 – 10시",
  sessions: "4주 8회, 총 16시간",
  seats: "20명 (최소 8명 개강)",
  price: 200000,
};

const won = (n) => n.toLocaleString("ko-KR") + "원";

const SPEC = [
  ["기간", COURSE.period],
  ["요일", COURSE.days],
  ["시간", COURSE.time],
  ["구성", COURSE.sessions],
  ["정원", COURSE.seats],
  ["방식", "실시간 온라인 라이브, 회차별 녹화본 제공"],
];

const SESSIONS = [
  { date: "1월 12일 화", title: "RAG와 사내망 구성도", desc: "오픈북 시험으로 보는 RAG, 꼭 알아야 할 용어 6개, 시스템 구성도 한 장" },
  { date: "1월 14일 목", title: "개발 환경 점검과 로컬 LLM", desc: "JDK·Git·Docker·Python 점검, Ollama 설치와 모델 대화" },
  { date: "1월 19일 화", title: "한국어 임베딩과 벡터 DB", desc: "ko-sroberta를 ONNX로 변환, Redis Stack 실행과 Redis Insight" },
  { date: "1월 21일 목", title: "전자정부 RAG 템플릿 실행", desc: "IntelliJ로 템플릿 열기, pom.xml과 application.yml 읽기, 첫 질문" },
  { date: "1월 26일 화", title: "문서가 지식이 되는 과정", desc: "md·docx·pdf·hwp·hwpx 읽기, 마스킹, 청크, 임베딩, 저장" },
  { date: "1월 28일 목", title: "질문 처리와 검색 품질 진단", desc: "가드, 대화 메모리, 질문 압축, 벡터 검색을 로그로 따라가기" },
  { date: "2월 2일 화", title: "답변 품질 개선", desc: "임계값, 검색 개수, 프롬프트를 바꿔 보고 전후를 비교" },
  { date: "2월 4일 목", title: "폐쇄망 배포와 최종 발표", desc: "이미지와 모델을 반입해 배포, 우리 회사 문서로 만든 챗봇 발표" },
];

const REASONS = [
  {
    title: "API 비용이 들지 않습니다",
    body: "답변은 Ollama 로컬 LLM이, 임베딩은 ONNX 모델이 내 PC에서 처리합니다. 토큰 요금도 외부 API 키도 필요 없습니다.",
  },
  {
    title: "문서가 밖으로 나가지 않습니다",
    body: "모든 구성 요소가 사내망 안에서 동작합니다. 인터넷 PC에서 준비한 파일을 반입해 폐쇄망에 배포하는 절차까지 다룹니다.",
  },
  {
    title: "공공 표준 템플릿을 그대로 씁니다",
    body: "전자정부 표준프레임워크가 공개한 RAG 템플릿(egovframe-ai-rag 5.1.0)을 열어 실행하고, 코드를 읽고, 직접 고칩니다.",
  },
];

const FOR_WHOM = [
  "공공기관 프로젝트를 하는 SI 개발자",
  "Java와 Spring으로 사내 AI 챗봇을 만들어야 하는 개발자",
  "외부 API 없이 RAG를 도입하려는 사내 IT 담당자",
  "Python RAG 강의를 듣고 Java로 구현해 보고 싶은 분",
];

const PREP = [
  ["PC", "Windows 10(22H2 이상) 또는 11. GPU는 없어도 됩니다."],
  ["메모리", "16GB 이상을 권장합니다."],
  ["저장 공간", "30GB 이상 비워 두세요."],
  ["선수 지식", "Java와 Spring 기초. Python은 몰라도 됩니다."],
];

const STEPS = [
  ["신청서를 씁니다", "이름, 연락처, 이메일, 필요한 증빙(현금영수증 또는 세금계산서)을 적습니다."],
  ["안내 메일을 받습니다", "24시간 안에 입금 계좌와 설치 점검표를 보내 드립니다."],
  ["수강이 확정됩니다", "입금을 확인하면 확정 문자와 함께 증빙을 발행합니다."],
];

const FAQ = [
  ["GPU가 없는 노트북에서도 되나요?", "됩니다. 4B 크기 모델과 CPU용 ONNX 임베딩으로 구성했습니다. 메모리는 16GB 이상을 권장합니다."],
  ["설치하다 막히면 어떻게 하나요?", "첫 시간 전에 설치 점검표를 보내 드리고, 막히는 부분은 카카오톡으로 미리 도와드립니다. 라이브 시간에는 실습에 집중합니다."],
  ["회사 교육비로 결제할 수 있나요?", "사업자 계좌로 입금하시면 세금계산서 또는 현금영수증을 발행해 드립니다. 신청서에 회사명을 적어 주세요."],
  ["라이브에 빠지면 다시 볼 수 있나요?", "회차별 녹화본을 수강 기간 동안 다시 보실 수 있습니다."],
  ["인원이 모자라면 어떻게 되나요?", "최소 8명이 모이지 않으면 폐강하고, 낸 수강료는 전액 돌려드립니다."],
];

const SERIF = { fontFamily: "'Noto Serif KR', serif" };

function Section({ id, label, children }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-[#D5DAE1]">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24 grid md:grid-cols-[200px_1fr] gap-8 md:gap-16">
        <h2 className="text-[15px] font-semibold text-[#0E1A2B] md:pt-2">{label}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

export default function Rag() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "비용 없는 사내망 RAG 구축 라이브 | 이츠코딩";
    const links = [
      "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css",
      "https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@500;700&display=swap",
    ].map((href) => {
      const el = document.createElement("link");
      el.rel = "stylesheet";
      el.href = href;
      document.head.appendChild(el);
      return el;
    });
    return () => {
      document.title = prevTitle;
      links.forEach((el) => el.remove());
    };
  }, []);

  return (
    <div
      className="min-h-screen bg-white text-[#2A3545] antialiased"
      style={{ fontFamily: "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif" }}
    >
      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#D5DAE1]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <a href="/" aria-label="이츠코딩 홈">
            <img src="/logo4.png" alt="이츠코딩" className="h-8 w-auto" />
          </a>
          <div className="flex items-center gap-6 text-[14px]">
            <a href="#schedule" className="hidden md:inline text-[#5B6676] hover:text-[#0E1A2B]">일정</a>
            <a href="#apply" className="hidden md:inline text-[#5B6676] hover:text-[#0E1A2B]">수강 안내</a>
            <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noreferrer" className="hidden sm:inline text-[#5B6676] hover:text-[#0E1A2B]">
              문의
            </a>
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-md bg-[#0E1A2B] text-white font-semibold hover:bg-[#1B2C44] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8F6A]"
            >
              수강 신청
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="max-w-6xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-16 md:pb-24 grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-20 items-start">
        <div>
          <p className="text-[14px] text-[#5B6676] mb-6">
            이츠코딩 라이브 {COURSE.cohort} <span className="text-[#0A8F6A]">●</span> 모집 중
          </p>
          <h1 className="text-[40px] leading-[1.22] md:text-[60px] md:leading-[1.16] font-bold text-[#0E1A2B] tracking-[-0.02em]" style={SERIF}>
            비용 없는
            <br />
            사내망 RAG 구축
          </h1>
          <p className="mt-8 text-[17px] md:text-[19px] leading-[1.75] text-[#3B4656] max-w-[30em]">
            외부 API 없이 사내 문서로 답하는 챗봇을, 전자정부 표준프레임워크 템플릿으로 내 PC에 직접 세웁니다. 호텔 매뉴얼
            예제로 시작해 마지막 시간에는 우리 회사 문서로 바꿔 봅니다.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noreferrer"
              className="px-7 py-4 rounded-md bg-[#0E1A2B] text-white text-[16px] font-semibold hover:bg-[#1B2C44] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8F6A]"
            >
              수강 신청하기
            </a>
            <a href="#schedule" className="text-[16px] text-[#0E1A2B] font-semibold underline underline-offset-[6px] decoration-[#B9C1CC] hover:decoration-[#0E1A2B]">
              8회 일정 보기
            </a>
          </div>
        </div>

        {/* 강의 명세 */}
        <div className="border-t-2 border-[#0E1A2B]">
          <dl>
            {SPEC.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[88px_1fr] gap-4 py-4 border-b border-[#D5DAE1] text-[15px]">
                <dt className="text-[#5B6676]">{k}</dt>
                <dd className="text-[#0E1A2B] font-medium">{v}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[88px_1fr] gap-4 pt-6 pb-2 items-baseline">
              <dt className="text-[15px] text-[#5B6676]">수강료</dt>
              <dd>
                <span className="text-[34px] font-bold text-[#0E1A2B] tracking-[-0.01em]" style={SERIF}>
                  {won(COURSE.price)}
                </span>
                <p className="mt-2 text-[13px] text-[#5B6676] leading-relaxed">
                  계좌 입금. 현금영수증 또는 세금계산서를 발행합니다.
                </p>
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-[13px] text-[#8A6A1F]">{COURSE.periodNote}</p>
        </div>
      </header>

      {/* WHY */}
      <Section label="왜 이 구성인가">
        <div className="grid md:grid-cols-3 gap-10 md:gap-12">
          {REASONS.map((r) => (
            <div key={r.title}>
              <h3 className="text-[20px] leading-[1.45] font-bold text-[#0E1A2B] mb-3" style={SERIF}>
                {r.title}
              </h3>
              <p className="text-[15px] leading-[1.8] text-[#4A5566]">{r.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* SYSTEM */}
      <Section label="완성하는 시스템">
        <p className="text-[17px] leading-[1.75] text-[#3B4656] max-w-[34em] mb-10">
          강의가 끝나면 아래 구성이 내 PC에서 돌아갑니다. 세 부품 모두 무료이고, 사내 서버로 그대로 옮길 수 있습니다.
        </p>
        <div className="border border-[#C9D0DA] rounded-md">
          <div className="grid md:grid-cols-[1fr_1.4fr_1fr] divide-y md:divide-y-0 md:divide-x divide-[#D5DAE1]">
            <div className="p-6">
              <p className="text-[13px] text-[#5B6676] mb-2">입력</p>
              <p className="font-semibold text-[#0E1A2B]">사내 문서 폴더</p>
              <p className="text-[14px] text-[#5B6676] mt-1">md, docx, pdf, hwp, hwpx</p>
            </div>
            <div className="p-6 bg-[#F4F6F9]">
              <p className="text-[13px] text-[#5B6676] mb-2">애플리케이션</p>
              <p className="font-semibold text-[#0E1A2B]">전자정부 RAG 템플릿 5.1.0</p>
              <p className="text-[14px] text-[#5B6676] mt-1 leading-relaxed">
                Spring Boot 3.5, Spring AI 1.1.8
                <br />
                문서 처리, 임베딩, 검색, 답변 생성
              </p>
            </div>
            <div className="p-6">
              <p className="text-[13px] text-[#5B6676] mb-2">로컬 부품</p>
              <p className="font-semibold text-[#0E1A2B]">Ollama (qwen3-4b)</p>
              <p className="text-[14px] text-[#5B6676] mt-1">답변 생성</p>
              <p className="font-semibold text-[#0E1A2B] mt-4">Redis Stack</p>
              <p className="text-[14px] text-[#5B6676] mt-1">벡터 검색과 대화 기록</p>
              <p className="font-semibold text-[#0E1A2B] mt-4">ko-sroberta (ONNX)</p>
              <p className="text-[14px] text-[#5B6676] mt-1">한국어 임베딩</p>
            </div>
          </div>
        </div>
      </Section>

      {/* SCHEDULE */}
      <Section id="schedule" label="8회 일정">
        <ol className="border-t-2 border-[#0E1A2B]">
          {SESSIONS.map((s, i) => (
            <li key={s.date} className="grid grid-cols-[40px_1fr] md:grid-cols-[56px_120px_1fr] gap-x-4 gap-y-1 py-6 border-b border-[#D5DAE1]">
              <span className="text-[22px] font-bold text-[#0A8F6A] leading-none pt-1" style={SERIF}>
                {i + 1}
              </span>
              <span className="text-[14px] text-[#5B6676] md:pt-1 col-start-2 md:col-start-auto">{s.date}</span>
              <div className="col-start-2 md:col-start-auto">
                <p className="text-[17px] font-semibold text-[#0E1A2B]">{s.title}</p>
                <p className="text-[15px] leading-[1.7] text-[#5B6676] mt-1">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-[13px] text-[#5B6676]">매회 저녁 8시 – 10시. 앞 회차에서 만든 환경 위에 다음 회차를 쌓습니다.</p>
      </Section>

      {/* FOR WHOM & PREP */}
      <Section label="수강 대상과 준비물">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-[18px] font-bold text-[#0E1A2B] mb-5" style={SERIF}>
              이런 분께 맞습니다
            </h3>
            <ul className="space-y-3">
              {FOR_WHOM.map((t) => (
                <li key={t} className="text-[15px] leading-[1.7] text-[#3B4656] pl-5 relative">
                  <span className="absolute left-0 top-[0.7em] w-2 h-px bg-[#0A8F6A]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[18px] font-bold text-[#0E1A2B] mb-5" style={SERIF}>
              준비물
            </h3>
            <dl className="border-t border-[#D5DAE1]">
              {PREP.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[88px_1fr] gap-4 py-3 border-b border-[#D5DAE1] text-[15px]">
                  <dt className="text-[#5B6676]">{k}</dt>
                  <dd className="text-[#2A3545]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      {/* INSTRUCTOR */}
      <Section label="강사">
        <div className="grid sm:grid-cols-[160px_1fr] gap-8 items-start">
          <img src="/park.jpg" alt="박매일 강사" className="w-40 h-40 object-cover rounded-md grayscale-[20%]" />
          <div>
            <p className="text-[22px] font-bold text-[#0E1A2B]" style={SERIF}>
              박매일
            </p>
            <p className="text-[14px] text-[#5B6676] mt-1">이츠코딩 대표, Spring AI 교재 저자</p>
            <p className="mt-5 text-[15px] leading-[1.8] text-[#3B4656] max-w-[36em]">
              20년 넘게 실무와 교육 현장을 오가며 Java와 Spring 백엔드를 가르쳐 왔습니다. 인프런과 패스트캠퍼스에서 Java, Spring,
              Spring AI 강의를 운영하고 있습니다. 이번 과정은 전자정부 RAG 템플릿을 사내망 환경에서 끝까지 돌려 본 실습 원고로
              진행합니다.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
              <a href="https://www.inflearn.com/search?s=%EB%B0%95%EB%A7%A4%EC%9D%BC" target="_blank" rel="noreferrer" className="text-[#0E1A2B] underline underline-offset-4 decoration-[#B9C1CC] hover:decoration-[#0E1A2B]">
                인프런 강의
              </a>
              <a href="https://fastcampus.co.kr/search?keyword=%EB%B0%95%EB%A7%A4%EC%9D%BC" target="_blank" rel="noreferrer" className="text-[#0E1A2B] underline underline-offset-4 decoration-[#B9C1CC] hover:decoration-[#0E1A2B]">
                패스트캠퍼스 강의
              </a>
              <a href="/" className="text-[#0E1A2B] underline underline-offset-4 decoration-[#B9C1CC] hover:decoration-[#0E1A2B]">
                AI 에이전트 부트캠프
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* APPLY */}
      <Section id="apply" label="수강 안내">
        <ol className="grid md:grid-cols-3 gap-8 md:gap-10 mb-14">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="border-t border-[#0E1A2B] pt-5">
              <p className="text-[13px] text-[#5B6676] mb-2">{i + 1}단계</p>
              <p className="text-[17px] font-semibold text-[#0E1A2B] mb-2">{t}</p>
              <p className="text-[15px] leading-[1.7] text-[#5B6676]">{d}</p>
            </li>
          ))}
        </ol>
        <div className="bg-[#0E1A2B] text-white rounded-md px-8 py-10 md:px-12 md:py-12 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <p className="text-[15px] text-[#AEB8C6]">
              {COURSE.cohort}, {COURSE.period}
            </p>
            <p className="mt-2 text-[36px] md:text-[42px] font-bold tracking-[-0.01em]" style={SERIF}>
              {won(COURSE.price)}
            </p>
            <p className="mt-2 text-[15px] text-[#AEB8C6]">{COURSE.sessions}, 정원 20명, 녹화본 제공</p>
          </div>
          <a
            href={APPLY_URL}
            target="_blank"
            rel="noreferrer"
            className="justify-self-start md:justify-self-end px-8 py-4 rounded-md bg-white text-[#0E1A2B] text-[16px] font-semibold hover:bg-[#E9EEF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00C897]"
          >
            수강 신청하기
          </a>
        </div>
        <p className="mt-5 text-[13px] leading-[1.7] text-[#5B6676] max-w-[44em]">
          개강 전에 취소하면 전액 환불합니다. 개강 후에는 남은 회차 비율만큼 환불합니다. 최소 인원이 모이지 않아 폐강하면 전액
          환불합니다.
        </p>
      </Section>

      {/* FAQ */}
      <Section label="자주 묻는 질문">
        <div className="border-t border-[#D5DAE1]">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b border-[#D5DAE1]">
              <summary className="list-none cursor-pointer py-5 flex items-center justify-between gap-6 text-[16px] font-semibold text-[#0E1A2B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0A8F6A]">
                {q}
                <span className="text-[#8A94A3] text-[20px] font-light transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="pb-6 -mt-1 text-[15px] leading-[1.8] text-[#4A5566] max-w-[40em]">{a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-[#D5DAE1] bg-[#F4F6F9]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-12 grid md:grid-cols-[1fr_auto] gap-8 text-[13px] text-[#5B6676] leading-[1.9]">
          <div>
            <img src="/logo4.png" alt="이츠코딩" className="h-7 w-auto mb-4" />
            <p>상호명 이츠코딩, 대표 박매일, 사업자등록번호 485-42-01156</p>
            <p>광주 서구 금호동 1110, 010-7504-1975, bitcocom@empas.com</p>
            <p className="mt-3 text-[12px] text-[#8A94A3]">Copyright ⓒ 2022 IT'S CODING. All Rights Reserved.</p>
          </div>
          <div className="flex md:flex-col gap-4 md:gap-2 md:text-right">
            <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noreferrer" className="text-[#0E1A2B] hover:underline">
              카카오톡 상담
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
