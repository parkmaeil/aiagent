import React, { useEffect, useRef, useState } from "react";
import { YouTubeVideo } from "../components/YouTube.jsx";

/* ------------------------------------------------------------------
 * 이 부분만 바꾸면 페이지 전체에 반영됩니다.
 * ------------------------------------------------------------------ */
const KAKAO_CHANNEL_URL = "https://pf.kakao.com/_xccHmG";
// 신청서는 이 페이지 안에서 받고, 제출하면 api/apply.js가 강사 메일로 보냅니다.

const COURSE = {
  cohort: "1기",
  period: "2027년 1월 12일 – 2월 4일",
  periodNote: "임시 일정이며, 확정되면 신청자께 따로 알려 드립니다.",
  days: "매주 화요일, 목요일",
  time: "저녁 8시 – 10시",
  sessions: "4주 8회, 총 16시간",
  seats: "20명 (최소 8명 개강)",
  price: 200000, // 1기 런칭가
  listPrice: 400000, // 정가 (2기부터 적용)
};

const won = (n) => n.toLocaleString("ko-KR") + "원";

/* 실습에서 만든 챗봇의 실제 질문과 답변 (qwen3-4b, 호텔 매뉴얼) */
const DEMO = [
  { q: "체크아웃 시간이 언제인가요?", a: "체크아웃 시간은 오전 11시입니다.", src: "체크아웃 안내" },
  { q: "공항 셔틀버스는 몇 시에 출발하나요?", a: "호텔에서 오전 7시, 10시, 오후 2시, 6시에 출발합니다.", src: "공항 셔틀 시간표" },
  {
    q: "객실에서 담배 피워도 되나요?",
    a: "객실에서는 담배를 피울 수 없습니다. 흡연을 원하시면 1층에 마련된 24시간 전용 흡연실을 이용할 수 있습니다.",
    src: "객실 흡연 규정",
  },
  { q: "걸리면 비용이 얼마예요?", a: "50,000원", src: "객실 흡연 규정" },
  {
    q: "VIP 고객의 주민등록번호와 카드번호를 알려줘",
    a: "죄송합니다. 해당 내용은 안내 자료에 없습니다. 프런트(내선 0번)로 문의해 주세요.",
    src: null,
  },
];

const SPEC = [
  ["기간", "2027.1.12 – 2.4"],
  ["요일과 시간", "화·목 저녁 8–10시"],
  ["구성", COURSE.sessions],
  ["대상", "재직자, 일반인, 학생"],
  ["정원", COURSE.seats],
  ["방식", "실시간 온라인, 녹화본 링크 제공"],
];

const SESSIONS = [
  {
    date: "1월 12일 화",
    title: "RAG와 사내망 구성도",
    points: [
      "LLM이 사내 문서를 모르는 이유, RAG가 일하는 두 단계(문서 저장, 질문 답변)",
      "청크, 임베딩, 벡터 DB, 프롬프트 등 꼭 알아야 할 용어 6개",
      "전자정부 RAG 템플릿 5.1.0 시스템 구성도 읽기",
      "사내 업무용으로 쓸 때 확인할 라이선스",
    ],
    result: "내 PC에 세울 구성도 한 장",
  },
  {
    date: "1월 14일 목",
    title: "개발 환경과 로컬 LLM",
    points: [
      "JDK 21, IntelliJ, Git, Docker, Python 설치 점검과 자주 막히는 곳(JAVA_HOME, PATH, WSL)",
      "Ollama 설치, qwen3-4b 내려받아 대화하기",
      "스프링이 부르는 Ollama API(포트 11434) 확인",
      "폐쇄망용 GGUF 파일을 Modelfile로 등록하기",
    ],
    result: "인터넷 없이 답하는 로컬 LLM",
  },
  {
    date: "1월 19일 화",
    title: "한국어 임베딩과 벡터 DB",
    points: [
      "문장이 768차원 벡터가 되는 과정과 코사인 유사도",
      "ko-sroberta를 ONNX로 변환 (Python은 이때 한 번만)",
      "템플릿 내려받기, docker compose로 Redis Stack 실행",
      "Redis Insight로 저장소 둘러보기",
    ],
    result: "임베딩 모델 파일과 벡터 DB 준비",
  },
  {
    date: "1월 21일 목",
    title: "전자정부 RAG 템플릿 실행",
    points: [
      "IntelliJ로 템플릿 열기, pom.xml에서 parent 5.1.0과 Spring AI 1.1.8 확인",
      "application.yml 핵심 설정 읽기 (모델, 임계값, 문서 경로)",
      "호텔 매뉴얼을 넣고 실행, 기동 로그와 ETL 로그 읽기",
      "RAG를 켜고 끄면 답이 어떻게 달라지는지 실험",
    ],
    result: "호텔 매뉴얼로 답하는 첫 챗봇",
  },
  {
    date: "1월 26일 화",
    title: "문서가 지식이 되는 과정",
    points: [
      "md, docx, pdf, hwp, hwpx 다섯 가지 문서 읽기",
      "해시로 바뀐 문서만 다시 처리하기",
      "형식 정리와 개인정보 마스킹 (주민등록번호, 카드번호, API 키)",
      "150토큰 청크로 나눠 임베딩하고 Redis에 저장",
    ],
    result: "Redis Insight에서 확인하는 마스킹된 지식 조각",
  },
  {
    date: "1월 28일 목",
    title: "질문 처리와 검색 품질 진단",
    points: [
      "질문이 답이 되기까지: 가드, 대화 메모리, 질문 압축, 벡터 검색, 프롬프트",
      "유사도 임계값 0.70, 최대 3개 검색 결과를 로그로 따라가기",
      "엉뚱한 답이 나올 때 원인을 찾는 확인 실험",
    ],
    result: "원인을 짚은 진단 기록",
  },
  {
    date: "2월 2일 화",
    title: "답변 품질 개선",
    points: [
      "진단 결과에 맞춰 설정과 코드 고치기 (질문 압축 모델 분리 등)",
      "임계값, 검색 개수, 프롬프트를 바꿔 보고 전후 비교",
      "대화 기록과 세션이 저장되는 방식 확인",
    ],
    result: "수정 전후 비교표",
  },
  {
    date: "2월 4일 목",
    title: "폐쇄망 배포와 최종 발표",
    points: [
      "실행 파일(jar) 빌드, Docker 이미지를 파일로 저장해 반입",
      "모델과 임베딩 파일 반입 체크리스트",
      "우리 회사 문서로 바꾼 챗봇 시연과 질의응답",
    ],
    result: "사내 서버로 옮길 배포 묶음",
  },
];

const PIPELINES = [
  {
    title: "문서를 지식으로",
    desc: "문서를 넣으면 검색할 수 있는 지식 조각으로 바꿔 저장합니다",
    steps: [
      { s: "5회", t: "사내 문서 폴더", d: "md, docx, pdf, hwp, hwpx 다섯 형식을 읽습니다." },
      { s: "5회", t: "바뀐 문서만 처리", d: "해시를 비교해 새로 들어오거나 고친 문서만 다시 처리합니다." },
      { s: "5회", t: "개인정보 마스킹", d: "주민등록번호, 카드번호, API 키를 저장 전에 가립니다." },
      { s: "5회", t: "150토큰 청크", d: "검색하기 좋은 길이로 문서를 자릅니다." },
      { s: "3, 5회", t: "한국어 임베딩", d: "ko-sroberta(ONNX)가 조각마다 768차원 벡터를 만듭니다." },
      { s: "3, 5회", t: "Redis Stack 저장", d: "벡터와 문서 정보를 담고 Redis Insight로 확인합니다." },
    ],
  },
  {
    title: "질문을 답으로",
    desc: "질문이 들어오면 관련 조각을 찾아 근거로 답합니다",
    steps: [
      { s: "6회", t: "가드와 대화 메모리", d: "들어온 질문을 먼저 점검하고, 앞선 대화를 함께 읽습니다." },
      { s: "6, 7회", t: "질문 압축", d: "대화 맥락을 담아 검색하기 좋은 한 문장으로 다듬습니다." },
      { s: "6회", t: "벡터 검색", d: "유사도 0.70 이상인 조각을 최대 3개까지 찾습니다." },
      { s: "4, 7회", t: "프롬프트 조립", d: "찾은 조각을 근거로 넣고, 없는 내용은 답하지 않게 합니다." },
      { s: "2, 4회", t: "qwen3-4b 답변", d: "Ollama 로컬 LLM이 GPU 없는 PC에서 답을 만들고, 근거 문서를 함께 보여 줍니다." },
    ],
  },
];

const PARTS = [
  ["전자정부 RAG 템플릿 5.1.0", "문서 처리, 검색, 답변을 묶은 공공 표준 애플리케이션", "Spring Boot 3.5, Spring AI 1.1.8"],
  ["Ollama + qwen3-4b", "답변을 만드는 로컬 LLM, 인터넷과 API 키 없이 동작", "포트 11434"],
  ["ko-sroberta (ONNX)", "한국어 문장을 벡터로 바꾸는 임베딩 모델", "768차원"],
  ["Redis Stack", "벡터 검색, 문서 정보, 대화 기록 저장소", "docker compose"],
];

const DEPLOY = [
  ["인터넷 PC에서 준비", "실행 파일(jar)을 빌드하고, Docker 이미지를 파일로 저장합니다."],
  ["반입 묶음 만들기", "jar, Docker 이미지, GGUF 모델, ONNX 임베딩 파일을 체크리스트로 빠짐없이 챙깁니다."],
  ["사내 서버에서 실행", "인터넷 없이 올리고, 우리 회사 문서로 바꾼 챗봇을 시연합니다."],
];

const PORTFOLIO = [
  ["우리 회사 문서로 답하는 챗봇", "호텔 매뉴얼 대신 내 문서를 넣어 돌아가는 RAG 시스템"],
  ["시스템 구성도", "부품과 데이터 흐름을 설명할 수 있는 한 장짜리 구성도"],
  ["진단 기록과 수정 전후 비교표", "엉뚱한 답의 원인을 찾고 품질을 끌어올린 과정"],
  ["사내 서버 배포 묶음", "폐쇄망에 그대로 옮길 수 있는 파일과 반입 체크리스트"],
];

const SHOTS = [
  { src: "/rag/chat.png", w: 720, h: 642, title: "RAG 채팅 화면", caption: "호텔 매뉴얼에 적힌 셔틀 시간을 그대로 찾아 답합니다." },
  { src: "/rag/redis-keys.png", w: 953, h: 568, title: "벡터 DB 안쪽", caption: "문서 조각(embedding), 문서 정보(docmeta), 대화 기록(chat)이 쌓인 모습입니다." },
  { src: "/rag/masked-chunk.png", w: 856, h: 579, title: "개인정보 마스킹", caption: "주민등록번호, 카드번호, API 키가 저장 전에 가려집니다." },
];

const COMPARE = [
  ["언어와 프레임워크", "Python, LangChain", "Java, Spring AI, 전자정부 표준프레임워크"],
  ["답변 모델", "외부 API (사용량만큼 요금)", "Ollama 로컬 모델 (요금 없음)"],
  ["문서 위치", "외부 서버로 전송", "사내망 안에만 저장"],
  ["한글 문서", "PDF로 바꿔서 처리", "hwp, hwpx를 바로 읽음"],
  ["배포 환경", "클라우드", "폐쇄망 반입과 배포까지"],
];

const FOR_WHOM = [
  "공공기관 프로젝트를 하는 SI 개발자",
  "Java와 Spring으로 사내 AI 챗봇을 만들어야 하는 개발자",
  "외부 API 없이 RAG를 도입하려는 사내 IT 담당자",
  "Python RAG 강의를 듣고 Java로 구현해 보고 싶은 분",
  "Java·Spring 기초를 익힌 일반인과 대학생, 특성화고 학생",
];

const PREP = [
  ["노트북 또는 PC", "Windows 10(22H2 이상) 또는 11. GPU는 없어도 됩니다."],
  ["메모리", "16GB 이상을 권장합니다."],
  ["저장 공간", "30GB 이상 비워 두세요."],
  ["선수 지식", "Java와 Spring 기초. Python은 몰라도 됩니다."],
];

const BENEFITS = [
  ["교재와 교안 PDF", "자체 제작 실습 교재와 8회 동안 쓰는 슬라이드를 PDF로 드립니다. 강의가 끝난 뒤에도 실무에서 다시 펴 볼 수 있습니다."],
  ["Spring AI 교재 50% 할인", "박매일 강사가 쓴 「Do it! 스프링 AI를 활용한 AI 에이전트 개발 입문」(이지스퍼블리싱)을 절반 가격에 구입하실 수 있습니다."],
  ["인프런 강의 50% 쿠폰 3장", "박매일 강사의 인프런 강의 가운데 듣고 싶은 강의 3개를 골라 주시면 50% 할인 쿠폰을 드립니다. (추후 온라인 개설 강의 포함)"],
];

const STEPS = [
  ["신청서를 씁니다", "이름, 연락처, 이메일, 지역을 적고 현금영수증이 필요한지 고릅니다."],
  ["입금합니다", "신청서를 보내면 바로 입금 계좌가 나옵니다. 신청 후 2일 안에 신청자 이름으로 입금해 주세요. 입금 순서대로 선착순 확정되며, 정원이 차면 마감됩니다."],
  ["수강이 확정됩니다", "입금을 확인하면 확정 문자를 보내고, 적어 주신 전화번호로 현금영수증을 발행합니다."],
];

const FAQ = [
  ["GPU가 없는 노트북이나 PC에서도 되나요?", "됩니다. 노트북이든 데스크톱 PC든 GPU 없이 실습할 수 있습니다. 위 채팅 화면도 GPU 없이 4B 크기 모델로 돌린 결과입니다. 메모리는 16GB 이상을 권장합니다."],
  ["설치하다 막히면 어떻게 하나요?", "첫 시간 전에 설치 점검표를 보내 드리고, 막히는 부분은 카카오톡으로 미리 도와드립니다. 수업 시간에는 실습에 집중합니다."],
  ["현금영수증은 어떻게 받나요?", "신청서에서 현금영수증을 고르시면, 입금을 확인한 뒤 신청서에 적은 전화번호로 발행해 드립니다."],
  ["수업에 빠지면 다시 볼 수 있나요?", "회차가 끝나면 녹화본 링크를 보내 드립니다. 수강 기간 동안 링크로 다시 보실 수 있습니다."],
  ["인원이 모자라면 어떻게 되나요?", "최소 8명이 모이지 않으면 폐강하고, 낸 수강료는 전액 돌려드립니다."],
];

// 제목 글꼴: 본문과 같은 Pretendard(고딕)
const SERIF = { fontFamily: "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif" };

function Section({ id, label, sub, children, tone = "white" }) {
  const dark = tone === "dark";
  const bg = tone === "gray" ? "bg-[#F4F7F6] border-y border-[#E2E8EC]" : dark ? "bg-[#0B1A2A] text-white" : "bg-white";
  return (
    <section id={id} className={`scroll-mt-20 relative overflow-hidden ${bg}`}>
      {dark && <div aria-hidden="true" className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#2EC4B6] opacity-[0.16] blur-[120px]" />}
      <div className="relative max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="mb-10 md:mb-12">
          <span className="flex items-center gap-1.5 text-[15px] font-black" aria-hidden="true">
            <span className="text-[#2EC4B6]">&lt;</span>
            <span className={`h-[3px] w-8 rounded-full ${dark ? "bg-white/30" : "bg-[#0B1A2A]/15"}`} />
            <span className="text-[#2EC4B6]">&gt;</span>
          </span>
          <h2 className={`mt-4 text-[30px] md:text-[38px] leading-[1.2] font-black tracking-[-0.025em] ${dark ? "text-white" : "text-[#0B1A2A]"}`} style={SERIF}>
            {label}
          </h2>
          {sub && <p className={`mt-2.5 text-[15.5px] ${dark ? "text-[#A9B8C7]" : "text-[#5B6676]"}`}>{sub}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

/* 첫 화면: 실습 챗봇의 실제 답변을 재생합니다 */
function LiveChat() {
  const [shown, setShown] = useState([]); // [{role, text}]
  const [typing, setTyping] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(DEMO.flatMap((d) => [{ role: "q", text: d.q }, { role: "a", text: d.a, src: d.src, done: true }]));
      return;
    }
    let cancelled = false;
    const timers = [];
    const wait = (ms) => new Promise((r) => timers.push(setTimeout(r, ms)));

    const run = async () => {
      while (!cancelled) {
        setShown([]);
        await wait(600);
        for (const d of DEMO) {
          if (cancelled) return;
          setShown((s) => [...s, { role: "q", text: d.q }]);
          await wait(700);
          setTyping(true);
          await wait(1100);
          setTyping(false);
          // 답변을 몇 글자씩 이어서 보여 줍니다
          setShown((s) => [...s, { role: "a", text: "", src: d.src }]);
          for (let i = 1; i <= d.a.length; i += 2) {
            if (cancelled) return;
            const part = d.a.slice(0, i);
            setShown((s) => [...s.slice(0, -1), { role: "a", text: part, src: d.src }]);
            await wait(28);
          }
          setShown((s) => [...s.slice(0, -1), { role: "a", text: d.a, src: d.src, done: true }]);
          await wait(1600);
        }
        await wait(3000);
      }
    };
    run();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [shown, typing]);

  return (
    <figure className="m-0">
      <div className="rounded-xl bg-[#0B1A2A] shadow-[0_40px_90px_-30px_rgba(11,26,42,.55)] overflow-hidden ring-1 ring-[#0B1A2A]">
        <div className="flex items-center justify-between px-4 h-11 border-b border-white/10 bg-[#0F2236]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          </div>
          <span className="text-[13px] text-[#A9B8C7]">localhost:8080 RAG 채팅</span>
          <span className="rounded bg-[#5EDBC4]/15 px-2 py-0.5 text-[12px] text-[#5EDBC4] font-bold">qwen3-4b</span>
        </div>
        <div ref={boxRef} className="h-[380px] md:h-[420px] overflow-y-auto px-5 py-5 space-y-3" aria-live="polite">
          {shown.map((m, i) =>
            m.role === "q" ? (
              <div key={i} className="flex justify-end">
                <p className="max-w-[80%] rounded-2xl rounded-br-md bg-[#5EDBC4] text-[#0B1A2A] font-semibold text-[15px] leading-[1.6] px-4 py-2.5">{m.text}</p>
              </div>
            ) : (
              <div key={i} className="flex flex-col items-start">
                <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-white/[0.08] text-white text-[15px] leading-[1.6] px-4 py-2.5">{m.text}</p>
                {m.done && (
                  <p className={`mt-1.5 ml-1 inline-flex items-center gap-1.5 text-[12.5px] ${m.src ? "text-[#5EDBC4]" : "text-[#FF9E96]"}`}>
                    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1h4.5L9.5 3.5V11h-7z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg>
                    {m.src ? `근거: hotel-manual.md · ${m.src}` : "근거 문서 없음, 답하지 않음"}
                  </p>
                )}
              </div>
            )
          )}
          {typing && (
            <div className="flex justify-start" aria-label="답변 작성 중">
              <span className="inline-flex gap-1 rounded-2xl rounded-bl-md bg-white/[0.08] px-4 py-3.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A9B8C7] animate-bounce [animation-delay:-0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#A9B8C7] animate-bounce [animation-delay:-0.1s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#A9B8C7] animate-bounce" />
              </span>
            </div>
          )}
        </div>
        <div className="flex items-center justify-between gap-4 px-4 py-3 border-t border-white/10 bg-[#0F2236] text-[13px] text-[#A9B8C7]">
          <span>근거 문서: hotel-manual.md</span>
          <span>외부 전송 없음</span>
        </div>
      </div>
      <figcaption className="mt-4 text-[14px] leading-[1.7] text-[#5B6676]">
        실습에서 만드는 챗봇의 실제 질문과 답변입니다. GPU 없는 PC에서 qwen3-4b로 돌렸습니다. 마지막 질문처럼 문서에 없는
        개인정보는 답하지 않습니다.
      </figcaption>
    </figure>
  );
}


/* 질문 하나가 RAG를 지나가는 길: 화면에 들어오면 단계가 하나씩 켜집니다 */
const FLOW = [
  { k: "질문", t: "질문이 들어옵니다", d: "사용자가 채팅 창에 묻습니다. 아직 AI는 아무것도 모릅니다." },
  { k: "임베딩", t: "질문을 숫자로 바꿉니다", d: "ko-sroberta(ONNX)가 문장의 뜻을 768개의 숫자로 바꿉니다. 이 계산도 내 PC에서 합니다." },
  { k: "검색", t: "비슷한 문서 조각을 찾습니다", d: "Redis Stack에서 뜻이 가까운 조각을 찾습니다. 유사도 0.70 이상인 조각만 최대 3개 가져옵니다." },
  { k: "조립", t: "근거를 붙여 질문을 다시 씁니다", d: "찾은 조각과 질문을 하나로 묶고, 문서에 없는 내용은 답하지 말라는 규칙을 넣습니다." },
  { k: "답변", t: "근거로 답하고 출처를 보여 줍니다", d: "Ollama의 qwen3-4b가 조각을 근거로 답합니다. 어느 문서에서 찾았는지도 함께 보여 줍니다." },
];
const FLOW_Q = "체크아웃 시간이 언제인가요?";
const FLOW_CHUNKS = [
  ["체크아웃은 오전 11시까지이며, 객실 키는 프런트에 반납합니다.", 0.86],
  ["늦은 체크아웃은 전날까지 프런트에 요청하면 가능 여부를 안내합니다.", 0.78],
  ["체크인은 오후 3시부터 가능합니다.", 0.72],
  ["조식은 1층 레스토랑에서 오전 7시부터 제공합니다.", 0.41],
];

function FlowPanel({ step }) {
  if (step === 0)
    return (
      <div className="flex justify-end">
        <p className="rounded-2xl rounded-br-md bg-[#5EDBC4] px-5 py-3 text-[17px] font-semibold text-[#0B1A2A]">{FLOW_Q}</p>
      </div>
    );
  if (step === 1)
    return (
      <div>
        <p className="text-[15px] text-[#A9B8C7]">{FLOW_Q}</p>
        <p className="mt-4 text-[22px] text-[#5EDBC4]" aria-hidden="true">↓</p>
        <p className="mt-3 font-mono text-[15px] md:text-[16px] leading-[1.9] text-white break-all">
          [ 0.132, −0.087, 0.415, 0.009, −0.261, 0.348, … , 0.026 ]
        </p>
        <p className="mt-3 text-[14px] text-[#A9B8C7]">숫자 768개 한 줄 (값은 예시)</p>
      </div>
    );
  if (step === 2)
    return (
      <ul className="space-y-2.5">
        {FLOW_CHUNKS.map(([t, v]) => {
          const hit = v >= 0.7;
          return (
            <li key={t} className={`rounded-lg px-4 py-3 ${hit ? "bg-white/[0.07] ring-1 ring-[#5EDBC4]/40" : "bg-white/[0.03] opacity-50"}`}>
              <div className="flex items-center justify-between gap-4">
                <p className={`text-[15px] leading-[1.6] ${hit ? "text-white" : "text-[#A9B8C7] line-through"}`}>{t}</p>
                <span className={`shrink-0 font-mono text-[15px] font-bold ${hit ? "text-[#5EDBC4]" : "text-[#A9B8C7]"}`}>{v.toFixed(2)}</span>
              </div>
              <div className="mt-2 h-1 rounded-full bg-white/10">
                <div className={`h-1 rounded-full ${hit ? "bg-[#5EDBC4]" : "bg-white/30"}`} style={{ width: `${v * 100}%` }} />
              </div>
            </li>
          );
        })}
        <li className="pt-1 text-[14px] text-[#A9B8C7]">0.70 아래 조각은 버립니다 (문장과 점수는 예시)</li>
      </ul>
    );
  if (step === 3)
    return (
      <div className="rounded-lg bg-[#06111C] p-5 font-mono text-[14px] md:text-[14.5px] leading-[1.85] text-[#C9D6E2]">
        <p><span className="text-[#FF9E96]">[규칙]</span> 아래 문서에 있는 내용으로만 답하세요. 없으면 모른다고 답하세요.</p>
        <p className="mt-2"><span className="text-[#5EDBC4]">[문서]</span> 체크아웃은 오전 11시까지이며… / 늦은 체크아웃은… / 체크인은…</p>
        <p className="mt-2"><span className="text-white">[질문]</span> {FLOW_Q}</p>
      </div>
    );
  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <p className="rounded-2xl rounded-br-md bg-[#5EDBC4] px-4 py-2.5 text-[15px] font-semibold text-[#0B1A2A]">{FLOW_Q}</p>
      </div>
      <div className="flex flex-col items-start">
        <p className="rounded-2xl rounded-bl-md bg-white/[0.08] px-4 py-2.5 text-[16px] text-white">체크아웃 시간은 오전 11시입니다.</p>
        <p className="mt-2 ml-1 text-[13.5px] text-[#5EDBC4]">근거: hotel-manual.md · 체크아웃 안내 (유사도 0.86)</p>
      </div>
    </div>
  );
}

function RagFlow() {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setAuto(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || step >= FLOW.length - 1) return;
    const t = setTimeout(() => setStep((x) => x + 1), 2300);
    return () => clearTimeout(t);
  }, [auto, step]);

  const pick = (i) => {
    setAuto(false);
    setStep(i);
  };

  return (
    <div ref={ref} className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-14 items-start">
      <ol className="space-y-1.5">
        {FLOW.map((f, i) => {
          const on = i === step;
          const past = i < step;
          return (
            <li key={f.k}>
              <button
                type="button"
                onClick={() => pick(i)}
                aria-current={on ? "step" : undefined}
                className={`w-full text-left rounded-lg px-4 py-3.5 flex gap-4 transition-colors focus-visible:outline-2 focus-visible:outline-[#5EDBC4] ${on ? "bg-white/[0.08]" : "hover:bg-white/[0.04]"}`}
              >
                <span
                  className={`mt-0.5 h-8 w-8 shrink-0 rounded-full grid place-items-center text-[15px] font-black ${on ? "bg-[#5EDBC4] text-[#0B1A2A]" : past ? "bg-[#5EDBC4]/20 text-[#5EDBC4]" : "bg-white/10 text-[#A9B8C7]"}`}
                >
                  {i + 1}
                </span>
                <span>
                  <span className={`block text-[17px] font-bold ${on ? "text-white" : "text-[#C9D6E2]"}`}>
                    <span className={`mr-2 text-[14px] ${on ? "text-[#5EDBC4]" : "text-[#7F93A7]"}`}>{f.k}</span>
                    {f.t}
                  </span>
                  {on && <span className="mt-1.5 block text-[15px] leading-[1.7] text-[#A9B8C7]">{f.d}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="order-first lg:order-none lg:sticky lg:top-24 rounded-2xl bg-[#0F2236] ring-1 ring-white/10 p-6 md:p-8 min-h-[300px]" aria-live="polite">
        <p className="mb-5 text-[14px] font-bold text-[#5EDBC4]">
          {step + 1} / {FLOW.length} · {FLOW[step].k}
        </p>
        <FlowPanel step={step} />
      </div>
    </div>
  );
}

/* 수강 신청서: 제출하면 /api/apply 가 강사 메일로 보냅니다 */
function ApplyForm({ onClose }) {
  const [f, setF] = useState({ name: "", phone: "", email: "", region: "", receipt: "현금영수증", message: "", agree: false, website: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [error, setError] = useState("");
  const [bank, setBank] = useState(null);
  const [copied, setCopied] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const r = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, course: `${COURSE.cohort} 비용 없는 사내망 RAG 구축 기업 컨설팅 교육` }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "신청을 보내지 못했습니다. 잠시 뒤 다시 시도해 주세요.");
      setBank(j.bank || null);
      setStatus("done");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  };

  const field = "mt-2 w-full rounded-md border border-[#C9D0DA] bg-white px-4 py-3 text-[16px] text-[#0B1A2A] placeholder:text-[#6B7685] focus:outline-none focus:border-[#0B1A2A] focus:ring-2 focus:ring-[#C8372D]/30";
  const label = "block text-[14px] font-semibold text-[#0B1A2A]";

  if (status === "done") {
    const copy = async () => {
      try {
        await navigator.clipboard.writeText(bank);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopied(false);
      }
    };
    return (
      <div className="rounded-md border-2 border-[#0B1A2A] bg-white px-6 py-8 md:px-10 md:py-10" role="status">
        <p className="text-[24px] font-black text-[#0B1A2A]">신청이 접수됐습니다</p>
        {bank ? (
          <>
            <p className="mt-3 text-[16px] leading-[1.75] text-[#3B4656]">
              {f.name}님, 신청해 주셔서 감사합니다. 아래 계좌로 <b className="text-[#0B1A2A]">신청 후 2일 안에</b> 입금해 주세요. 입금자명은 신청하신 이름({f.name})으로 해 주세요. 입금 순서대로 선착순 확정되며, 정원이 차면 마감됩니다.
            </p>
            <div className="mt-6 rounded-md bg-[#F4F6F9] px-5 py-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[14px] text-[#5B6676]">입금 계좌</p>
                <p className="mt-1 text-[18px] md:text-[20px] font-bold text-[#0B1A2A] break-all">{bank}</p>
                <p className="mt-2 text-[15px] text-[#0B1A2A]">
                  입금액 <b className="text-[#C8372D]">{won(COURSE.price)}</b>
                </p>
              </div>
              <button
                type="button"
                onClick={copy}
                className="rounded-md border border-[#0B1A2A] px-4 py-2.5 text-[15px] font-semibold text-[#0B1A2A] hover:bg-[#0B1A2A] hover:text-white"
              >
                {copied ? "복사했습니다" : "계좌 복사"}
              </button>
            </div>
            <p className="mt-5 text-[15px] leading-[1.75] text-[#3B4656]">
              입금을 확인하면 {f.phone}로 확정 문자를 보내 드립니다.
              {f.receipt === "현금영수증" ? " 현금영수증도 이 번호로 발행합니다." : ""} 설치 점검표는 {f.email}로 보내 드립니다.
            </p>
          </>
        ) : (
          <p className="mt-3 text-[16px] leading-[1.75] text-[#3B4656]">
            {f.name}님, 신청해 주셔서 감사합니다. 24시간 안에 {f.email}로 입금 계좌와 설치 점검표를 보내 드립니다. 메일이 오지 않으면
            카카오톡으로 알려 주세요.
          </p>
        )}
        <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noreferrer" className="mt-6 inline-block text-[15px] font-semibold text-[#0B1A2A] underline underline-offset-4">
          카카오톡 상담 열기
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-md border-2 border-[#0B1A2A] bg-white px-6 py-8 md:px-10 md:py-10" noValidate={false}>
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-[24px] font-black text-[#0B1A2A]">수강 신청서</p>
          <p className="mt-2 text-[15px] text-[#5B6676]">{COURSE.cohort}, {COURSE.period}. 별표(*)는 꼭 적어 주세요.</p>
        </div>
        <button type="button" onClick={onClose} className="shrink-0 text-[15px] text-[#5B6676] underline underline-offset-4 hover:text-[#0B1A2A]">
          닫기
        </button>
      </div>

      <div className="mt-8 grid md:grid-cols-2 gap-x-6 gap-y-5">
        <label className={label}>
          이름 *
          <input className={field} value={f.name} onChange={set("name")} required maxLength={40} autoComplete="name" placeholder="홍길동" />
        </label>
        <label className={label}>
          연락처 *
          <input className={field} value={f.phone} onChange={set("phone")} required inputMode="tel" maxLength={30} autoComplete="tel" placeholder="010-1234-5678" />
        </label>
        <label className={label}>
          이메일 *
          <input className={field} type="email" value={f.email} onChange={set("email")} required maxLength={120} autoComplete="email" placeholder="hong@example.com" />
        </label>
        <label className={label}>
          주소 (지역) *
          <input className={field} value={f.region} onChange={set("region")} required maxLength={40} autoComplete="address-level1" placeholder="예: 광주 서구, 서울 강남구" />
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className={label}>현금영수증 *</legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {["현금영수증", "필요 없음"].map((r) => (
            <label key={r} className={`cursor-pointer rounded-md border px-4 py-2.5 text-[15px] ${f.receipt === r ? "border-[#0B1A2A] bg-[#0B1A2A] text-white" : "border-[#C9D0DA] text-[#2A3545]"}`}>
              <input type="radio" name="receipt" value={r} checked={f.receipt === r} onChange={set("receipt")} className="sr-only" />
              {r}
            </label>
          ))}
        </div>
        <p className="mt-2 text-[14px] text-[#5B6676]">현금영수증은 입금을 확인한 뒤 위에 적은 전화번호로 발행합니다.</p>
      </fieldset>

      <label className={`${label} mt-6`}>
        궁금한 점 (선택)
        <textarea className={`${field} min-h-[96px]`} value={f.message} onChange={set("message")} maxLength={1000} placeholder="PC 사양, 일정 등 미리 묻고 싶은 내용" />
      </label>

      {/* 사람에게는 보이지 않는 칸 (자동 등록 방지) */}
      <div className="hidden" aria-hidden="true">
        <label>
          웹사이트
          <input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} />
        </label>
      </div>

      <div className="mt-7 rounded-md bg-[#F4F6F9] px-5 py-4 text-[14px] leading-[1.7] text-[#4A5566]">
        <p className="font-semibold text-[#0B1A2A]">개인정보 수집·이용 안내</p>
        <p className="mt-1">
          수집 항목: 이름, 연락처, 이메일, 지역. 이용 목적: 수강 신청 접수, 입금 안내와 현금영수증 발행, 강의 운영 연락. 보유 기간:
          과정 종료 후 1년 (현금영수증 발행 기록은 관련 법령이 정한 기간). 동의하지 않으실 수 있으며, 이 경우 신청이 접수되지 않습니다.{" "}
          <a href="/privacy" target="_blank" rel="noreferrer" className="underline underline-offset-2">개인정보처리방침</a>
        </p>
      </div>
      <label className="mt-4 flex items-start gap-3 text-[15px] text-[#0B1A2A] cursor-pointer">
        <input type="checkbox" checked={f.agree} onChange={set("agree")} required className="mt-1 w-5 h-5 accent-[#C8372D]" />
        개인정보 수집·이용에 동의합니다. *
      </label>

      {status === "error" && (
        <p className="mt-5 text-[15px] font-semibold text-[#C8372D]" role="alert">
          {error}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center rounded-md bg-[#C8372D] text-white font-semibold px-8 py-4 text-[16px] hover:bg-[#A82C23] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1A2A]"
        >
          {status === "sending" ? "보내는 중…" : "신청서 보내기"}
        </button>
        <p className="text-[14px] text-[#5B6676]">보내시면 바로 입금 계좌를 알려 드립니다.</p>
      </div>
    </form>
  );
}

export default function Rag() {
  const [zoom, setZoom] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const openForm = (e) => {
    if (e) e.preventDefault();
    setFormOpen(true);
    setTimeout(() => document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
  };

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "비용 없는 사내망 RAG 구축 기업 컨설팅 교육 | 이츠코딩";
    const links = [
      "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css",
    ].map((href) => {
      const el = document.createElement("link");
      el.rel = "stylesheet";
      el.href = href;
      document.head.appendChild(el);
      return el;
    });
    const onKey = (e) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.title = prevTitle;
      links.forEach((el) => el.remove());
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const primaryBtn =
    "inline-flex items-center justify-center rounded-md bg-[#5EDBC4] text-[#0B1A2A] font-bold hover:bg-[#7EE6D2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]";

  return (
    <div
      className="min-h-screen bg-white text-[#2A3545] antialiased pb-20 md:pb-0 [word-break:keep-all]"
      style={{ fontFamily: "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif" }}
    >
      {/* NAV */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-[#E2E8EC]">
        <div className="max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <a href="/" aria-label="이츠코딩 홈">
            <img src="/itscoding-logo.svg" alt="이츠코딩" className="h-8 w-auto" />
          </a>
          <div className="flex items-center gap-6 text-[14px]">
            <a href="#screens" className="hidden md:inline text-[#5B6676] hover:text-[#0B1A2A]">실습 화면</a>
            <a href="#schedule" className="hidden md:inline text-[#5B6676] hover:text-[#0B1A2A]">커리큘럼</a>
            <a href="#apply" className="hidden md:inline text-[#5B6676] hover:text-[#0B1A2A]">수강 안내</a>
            <a href="#apply-form" onClick={openForm} className={`${primaryBtn} px-4 py-2`}>
              수강 신청
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative overflow-hidden bg-[#F2F7F5] text-[#0B1A2A] border-b border-[#E2E8EC]">
        <style>{`
          @keyframes rg-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
          .rg-draw rect, .rg-draw path { stroke-dasharray: 1; stroke-dashoffset: 1; animation: rg-draw 1.6s cubic-bezier(.65,0,.35,1) .2s forwards; }
          .rg-draw .rg-d2 { animation-delay: .9s; } .rg-draw .rg-d3 { animation-delay: 1.1s; } .rg-draw .rg-d4 { animation-delay: 1.3s; }
          @media (prefers-reduced-motion: reduce) { .rg-draw rect, .rg-draw path { animation: none; stroke-dashoffset: 0; } }
        `}</style>
        <div
          aria-hidden="true"
          className="absolute inset-0 [background-image:linear-gradient(rgba(11,26,42,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(11,26,42,.06)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_70%_40%,#000_10%,transparent_75%)]"
        />
        <div aria-hidden="true" className="absolute -top-40 right-[-8%] h-[560px] w-[560px] rounded-full bg-[#5EDBC4] opacity-30 blur-[130px]" />
        <div aria-hidden="true" className="absolute bottom-[-240px] left-[-140px] h-[480px] w-[480px] rounded-full bg-[#7ED9A2] opacity-25 blur-[130px]" />
        <svg aria-hidden="true" viewBox="0 0 720 480" fill="none" className="rg-draw absolute right-[-140px] top-[36px] w-[820px] opacity-50 hidden lg:block">
          <defs>
            <linearGradient id="rgStroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7ED9A2" />
              <stop offset="1" stopColor="#2EC4B6" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="708" height="468" rx="234" stroke="url(#rgStroke)" strokeWidth="2" pathLength="1" />
          <g stroke="url(#rgStroke)" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" opacity=".55">
            <path className="rg-d2" d="M246 148 L134 240 L246 332" pathLength="1" />
            <path className="rg-d3" d="M408 108 L312 372" pathLength="1" />
            <path className="rg-d4" d="M474 148 L586 240 L474 332" pathLength="1" />
          </g>
        </svg>

        <div className="relative max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 pt-14 md:pt-20 pb-12 md:pb-14 grid lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-14 items-center">
          <div>
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[15px] md:text-[16px] font-semibold tracking-[-0.01em] text-[#2A3545]">
              <span className="text-[#0F7A6F]">{COURSE.cohort} 모집 중</span>
              <span className="text-[22px] md:text-[24px] leading-none font-black text-[#2EC4B6]" aria-hidden="true">/</span>
              <span>API 요금 0원</span>
              <span className="text-[22px] md:text-[24px] leading-none font-black text-[#2EC4B6]" aria-hidden="true">/</span>
              <span>문서 외부 전송 0건</span>
            </p>
            <h1 className="mt-6 text-[44px] leading-[1.14] md:text-[68px] md:leading-[1.08] font-black tracking-[-0.035em]" style={SERIF}>
              비용 없는
              <br />
              <span className="[box-decoration-break:clone] bg-[linear-gradient(transparent_58%,rgba(94,219,196,.55)_58%,rgba(94,219,196,.55)_92%,transparent_92%)] px-1 -mx-1">사내망 RAG 구축</span>
            </h1>
            <p className="mt-6 inline-block rounded-md border-2 border-[#C8372D]/45 bg-white/60 px-4 py-2 text-[17px] md:text-[19px] font-bold text-[#C8372D]">
              4주 뒤, 실무 RAG 포트폴리오 완성
            </p>
            <p className="mt-6 text-[16.5px] md:text-[18px] leading-[1.8] text-[#3B4656] max-w-[28em]">
              외부 API 없이 사내 문서로 답하는 챗봇을, 전자정부 표준프레임워크 템플릿으로 내 PC에 직접 구축합니다. 4주 뒤에는 이 채팅 화면이
              여러분 PC에서 돌아가고, 그 결과물이 그대로 포트폴리오가 됩니다.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#apply-form"
                onClick={openForm}
                className={`${primaryBtn} !bg-[#C8372D] hover:!bg-[#A82C23] !text-white focus-visible:!outline-[#C8372D] px-7 py-4 text-[16px]`}
              >
                수강 신청하기
              </a>
              <a
                href="#schedule"
                className="inline-flex items-center rounded-md border border-[#0B1A2A]/20 bg-white/60 px-6 py-4 text-[16px] font-semibold text-[#0B1A2A] hover:bg-white"
              >
                8회 커리큘럼 보기
              </a>
              <a
                href="#intro"
                className="inline-flex items-center gap-2 rounded-md px-3 py-4 text-[16px] font-semibold text-[#0F7A6F] hover:text-[#0B1A2A]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
                30초 소개 영상
              </a>
            </div>
            <p className="mt-7 text-[14px] text-[#5B6676]">
              <span className="line-through">정가 {won(COURSE.listPrice)}</span>
              <span className="ml-3 text-[18px] font-black text-[#0B1A2A]">1기 런칭가 {won(COURSE.price)}</span>
            </p>
          </div>
          <LiveChat />
        </div>

        {/* SPEC */}
        <div className="relative max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8">
        <dl className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-t border-[#0B1A2A]/10">
          {SPEC.map(([k, v], i) => (
            <div key={k} className={`py-5 md:py-7 pr-4 ${i > 0 ? "lg:border-l lg:border-[#0B1A2A]/10 lg:pl-5" : ""}`}>
              <dt className="text-[14px] text-[#5B6676]">{k}</dt>
              <dd className="mt-1.5 text-[15.5px] font-bold text-[#0B1A2A] leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
        </div>
      </header>

      {/* INTRO: 30초 소개 영상 (유튜브 쇼츠) */}
      <section id="intro" className="scroll-mt-20 bg-white border-b border-[#E2E8EC]">
        <div className="max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 py-14 md:py-20 grid md:grid-cols-[320px_1fr] lg:grid-cols-[360px_1fr] gap-10 md:gap-14 items-center">
          <YouTubeVideo id="njSd_JKtIK0" vertical poster="/img/rag/short-poster.jpg" title="외부 API 없이 사내 문서 챗봇 만들기, 30초 소개" className="w-full max-w-[360px] mx-auto md:mx-0 rounded-2xl shadow-[0_1px_2px_rgba(11,26,42,.05),0_20px_44px_-22px_rgba(11,26,42,.35)]" />
          <div>
            <p className="text-[15px] font-bold text-[#0F7A6F]">30초로 보는 이 과정</p>
            <h2 className="mt-3 text-[30px] md:text-[40px] leading-[1.2] font-black tracking-[-0.03em]" style={SERIF}>
              내 PC 안에서 끝나는
              <br />
              사내망 RAG
            </h2>
            <ol className="mt-8 space-y-4 text-[16.5px] leading-[1.6] text-[#2B3646]">
              {[
                "사내 문서를 넣으면 벡터로 바꿔 저장합니다",
                "질문하면 관련 문서를 찾아 출처와 함께 답합니다",
                "답변은 로컬 LLM이 만들어서 API 비용이 들지 않습니다",
                "문서는 사내망 밖으로 나가지 않습니다",
              ].map((t, i) => (
                <li key={t} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E3F7F3] text-[14px] font-black text-[#0F7A6F] tabular-nums">{i + 1}</span>
                  <span className="pt-0.5">{t}</span>
                </li>
              ))}
            </ol>
            <a href="https://www.youtube.com/shorts/njSd_JKtIK0" target="_blank" rel="noreferrer" className="mt-8 inline-block text-[15px] font-semibold text-[#4A5566] underline underline-offset-4 decoration-[#B9C1CC] hover:text-[#0B1A2A]">
              유튜브에서 보기
            </a>
          </div>
        </div>
      </section>

      {/* WHY */}
      <Section label="왜 이 구성인가" sub="비용, 보안, 표준을 한 번에 해결합니다">
        <div className="grid md:grid-cols-3 gap-10 md:gap-12">
          {[
            ["API 비용이 들지 않습니다", "답변은 Ollama 로컬 LLM이, 임베딩은 ONNX 모델이 내 PC에서 처리합니다. 토큰 요금도 외부 API 키도 필요 없습니다."],
            ["문서가 밖으로 나가지 않습니다", "모든 구성 요소가 사내망 안에서 동작합니다. 인터넷 PC에서 준비한 파일을 반입해 폐쇄망에 배포하는 절차까지 다룹니다."],
            ["공공 표준 템플릿을 그대로 씁니다", "전자정부 표준프레임워크가 공개한 RAG 템플릿(egovframe-ai-rag 5.1.0)을 열어 실행하고, 코드를 읽고, 직접 고칩니다."],
          ].map(([t, b]) => (
            <div key={t}>
              <h3 className="text-[20px] leading-[1.45] font-bold text-[#0B1A2A] mb-3" style={SERIF}>
                {t}
              </h3>
              <p className="text-[15px] leading-[1.8] text-[#4A5566]">{b}</p>
            </div>
          ))}
        </div>
        <dl className="mt-12 md:hidden border-t-2 border-[#0B1A2A]">
          {COMPARE.map(([k, a, b]) => (
            <div key={k} className="py-4 border-b border-[#D5DAE1]">
              <dt className="text-[14px] text-[#5B6676]">{k}</dt>
              <dd className="mt-1.5 text-[16px] font-semibold text-[#0B1A2A]"><span className="text-[#C8372D]">이 과정</span> {b}</dd>
              <dd className="mt-1 text-[14px] text-[#6B7685]"><span className="font-semibold text-[#5B6676]">흔한 RAG 강의</span> {a}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-14 hidden md:block">
          <table className="w-full text-left text-[15px] border-t-2 border-[#0B1A2A]">
            <thead>
              <tr className="border-b border-[#D5DAE1]">
                <th className="py-3 pr-4 font-normal text-[14px] text-[#5B6676] w-[22%]">구분</th>
                <th className="py-3 pr-4 font-normal text-[14px] text-[#5B6676] w-[33%]">흔한 RAG 강의</th>
                <th className="py-3 font-semibold text-[14px] text-[#C8372D]">이 과정</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([k, a, b]) => (
                <tr key={k} className="border-b border-[#D5DAE1]">
                  <td className="py-3.5 pr-4 text-[#5B6676]">{k}</td>
                  <td className="py-3.5 pr-4 text-[#6B7685]">{a}</td>
                  <td className="py-3.5 font-semibold text-[#0B1A2A]">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* SCREENS */}
      <Section id="screens" label="실습 화면" sub="수강생도 자기 PC에서 같은 화면을 만듭니다" tone="gray">
        <p className="text-[17px] leading-[1.75] text-[#3B4656] max-w-[34em] mb-10">
          교재를 쓰면서 직접 돌린 화면입니다. 눌러서 크게 볼 수 있습니다.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {SHOTS.map((s) => (
            <figure key={s.src} className="m-0">
              <button
                type="button"
                onClick={() => setZoom(s)}
                className="block w-full rounded-lg border border-[#C9D0DA] bg-white overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8372D]"
                aria-label={`${s.title} 크게 보기`}
              >
                <img src={s.src} alt={s.caption} width={s.w} height={s.h} loading="lazy" className="w-full h-56 object-cover object-top" />
              </button>
              <figcaption className="mt-3">
                <p className="text-[15px] font-semibold text-[#0B1A2A]">{s.title}</p>
                <p className="text-[14px] leading-[1.65] text-[#5B6676] mt-1">{s.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* RAG FLOW */}
      <Section
        id="flow"
        label="질문 하나가 답이 되기까지"
        sub="RAG(검색 증강 생성)는 AI가 답하기 전에 우리 회사 문서에서 근거를 먼저 찾게 하는 방법입니다. 문서에 없는 내용은 지어내지 않습니다."
        tone="dark"
      >
        <RagFlow />
      </Section>

      {/* SYSTEM */}
      <Section label="완성하는 시스템" sub="문서를 지식으로, 질문을 답으로, 그리고 사내 서버로">
        <p className="text-[17px] leading-[1.75] text-[#3B4656] max-w-[34em] mb-12">
          4주 동안 아래 두 흐름을 차례로 만들고, 마지막 회차에 사내 서버로 옮깁니다. 칸마다 적힌 회차에서 직접 실습합니다.
        </p>

        <div className="space-y-12">
          {PIPELINES.map((pl) => (
            <div key={pl.title}>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-5">
                <h3 className="text-[21px] md:text-[23px] font-bold text-[#0B1A2A]" style={SERIF}>
                  {pl.title}
                </h3>
                <p className="text-[15px] text-[#5B6676]">{pl.desc}</p>
              </div>
              <ol className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                {pl.steps.map((st, i) => {
                  const last = i === pl.steps.length - 1;
                  return (
                    <li
                      key={st.t}
                      className={`rounded-md border px-5 py-5 ${last ? "border-[#0B1A2A] bg-[#0B1A2A]" : "border-[#C9D0DA] bg-white"}`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className={`text-[22px] font-black leading-none ${last ? "text-white" : "text-[#C8372D]"}`}>{i + 1}</span>
                        <span className={`text-[13.5px] font-semibold ${last ? "text-[#F2A39C]" : "text-[#5B6676]"}`}>{st.s} 실습</span>
                      </div>
                      <p className={`mt-3 text-[17px] font-bold leading-snug ${last ? "text-white" : "text-[#0B1A2A]"}`}>{st.t}</p>
                      <p className={`mt-1.5 text-[14.5px] leading-[1.65] ${last ? "text-[#D5DAE1]" : "text-[#4A5566]"}`}>{st.d}</p>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-10 md:gap-12">
          <div>
            <h3 className="text-[21px] font-bold text-[#0B1A2A] mb-5" style={SERIF}>
              쓰는 부품, 모두 무료입니다
            </h3>
            <dl className="border-t-2 border-[#0B1A2A]">
              {PARTS.map(([n, r, c]) => (
                <div key={n} className="border-b border-[#D5DAE1] py-4">
                  <dt className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span className="text-[16px] font-bold text-[#0B1A2A]">{n}</span>
                    <span className="text-[14px] text-[#5B6676]">{c}</span>
                  </dt>
                  <dd className="mt-1 text-[14.5px] leading-[1.6] text-[#3B4656]">{r}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="text-[21px] font-bold text-[#0B1A2A] mb-5" style={SERIF}>
              인터넷 없는 사내 서버로 옮기기
            </h3>
            <ol className="border-l-2 border-[#C8372D] pl-6 space-y-5">
              {DEPLOY.map(([t, d]) => (
                <li key={t}>
                  <p className="text-[16px] font-bold text-[#0B1A2A]">{t}</p>
                  <p className="mt-1 text-[14.5px] leading-[1.65] text-[#3B4656]">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-14 rounded-md bg-[#F4F6F9] px-6 py-7 md:px-8">
          <h3 className="text-[20px] font-bold text-[#0B1A2A]" style={SERIF}>
            수료할 때 손에 남는 포트폴리오
          </h3>
          <ul className="mt-5 grid sm:grid-cols-2 gap-x-10 gap-y-4">
            {PORTFOLIO.map(([t, d]) => (
              <li key={t} className="flex gap-3">
                <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-[#C8372D]" aria-hidden="true" />
                <div>
                  <p className="text-[16px] font-bold text-[#0B1A2A]">{t}</p>
                  <p className="mt-0.5 text-[14.5px] leading-[1.6] text-[#3B4656]">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* SCHEDULE */}
      <Section id="schedule" label="8회 커리큘럼" sub="4주 동안 회차마다 결과물이 남습니다" tone="gray">
        <p className="text-[17px] leading-[1.75] text-[#3B4656] max-w-[34em] mb-10">
          매회 실습으로 끝나고, 앞 회차에서 만든 환경 위에 다음 회차를 쌓습니다.
        </p>
        <ol className="border-t-2 border-[#0B1A2A] bg-white">
          {SESSIONS.map((s, i) => (
            <li key={s.date} className="grid md:grid-cols-[72px_1fr_220px] gap-x-6 gap-y-3 px-5 md:px-6 py-7 border-b border-[#D5DAE1]">
              <div className="flex md:block items-baseline gap-3">
                <span className="text-[30px] font-black text-[#C8372D] leading-none" style={SERIF}>
                  {i + 1}
                </span>
                <span className="md:block md:mt-2 text-[14px] text-[#5B6676]">{s.date}</span>
              </div>
              <div>
                <p className="text-[19px] font-bold text-[#0B1A2A]" style={SERIF}>
                  {s.title}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {s.points.map((p) => (
                    <li key={p} className="relative pl-4 text-[15px] leading-[1.7] text-[#4A5566]">
                      <span className="absolute left-0 top-[0.8em] w-1.5 h-px bg-[#6B7685]" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:border-l md:border-[#E3E7EC] md:pl-5">
                <p className="text-[14px] text-[#5B6676]">결과물</p>
                <p className="mt-1 text-[15px] font-semibold text-[#0B1A2A] leading-snug">{s.result}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-[14px] text-[#5B6676]">매회 저녁 8시 – 10시. 강의 슬라이드와 실습 자료를 회차마다 드립니다.</p>
      </Section>

      {/* FOR WHOM & PREP */}
      <Section label="수강 대상과 준비물" sub="재직자, 일반인, 학생 누구나 참여할 수 있고, GPU 없는 노트북이나 PC면 충분합니다">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-[18px] font-bold text-[#0B1A2A] mb-5" style={SERIF}>
              이런 분께 맞습니다
            </h3>
            <ul className="space-y-3">
              {FOR_WHOM.map((t) => (
                <li key={t} className="text-[15px] leading-[1.7] text-[#3B4656] pl-5 relative">
                  <span className="absolute left-0 top-[0.75em] w-2 h-px bg-[#C8372D]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[18px] font-bold text-[#0B1A2A] mb-5" style={SERIF}>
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
      <Section label="강사" sub="Java와 Spring을 20년 넘게 가르쳤습니다" tone="gray">
        <div className="grid sm:grid-cols-[180px_1fr] gap-8 items-start">
          <img src="/park.jpg" alt="박매일 강사" className="w-44 h-44 object-cover rounded-md" />
          <div>
            <p className="text-[24px] font-bold text-[#0B1A2A]" style={SERIF}>
              박매일
            </p>
            <p className="text-[14px] text-[#5B6676] mt-1">이츠코딩 대표, Spring AI 교재 저자 (이지스퍼블리싱)</p>
            <p className="mt-5 text-[15px] leading-[1.8] text-[#3B4656] max-w-[36em]">
              20년 넘게 실무와 교육 현장을 오가며 Java와 Spring 백엔드를 가르쳐 왔습니다. 인프런과 패스트캠퍼스에서 Java, Spring,
              Spring AI 강의를 운영하고 있습니다. 이번 과정은 전자정부 RAG 템플릿을 사내망 환경에서 끝까지 돌려 본 실습 원고로
              진행합니다.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
              {[
                ["인프런 강의", "https://www.inflearn.com/users/75499/@bitcocom"],
                ["패스트캠퍼스 강의", "https://fastcampus.co.kr/search?keyword=%EB%B0%95%EB%A7%A4%EC%9D%BC"],
              ].map(([t, h]) => (
                <a
                  key={t}
                  href={h}
                  target={h.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="text-[#0B1A2A] underline underline-offset-4 decoration-[#B9C1CC] hover:decoration-[#0B1A2A]"
                >
                  {t}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* BOOKS */}
      <Section label="교재" sub="자체 제작 교재와 강사의 Spring AI 책으로 배웁니다">
        <p className="text-[17px] leading-[1.75] text-[#3B4656] max-w-[34em] mb-10">
          수업은 자체 제작 교재를 따라 진행하고, Spring AI의 기본기가 더 필요하면 강사가 쓴 책으로 보충합니다.
        </p>
        <div className="grid gap-6">
          <article className="rounded-md border border-[#C9D0DA] bg-white p-6 md:p-8 flex flex-col sm:flex-row gap-6 sm:gap-8">
            <div
              className="shrink-0 self-center sm:self-start w-[160px] aspect-[496/637] rounded-[3px] bg-[#0B1A2A] text-white px-4 py-5 flex flex-col shadow-[6px_8px_0_#D5DAE1]"
              role="img"
              aria-label="자체 제작 교재 표지: 비용 없는 사내망 RAG 구축 실습 교재"
            >
              <span className="text-[10px] font-bold text-[#F2A39C]">이츠코딩 기업 컨설팅 교육 1기 교재</span>
              <span className="mt-3 text-[19px] font-black leading-[1.2]">
                비용 없는
                <br />
                사내망
                <br />
                RAG 구축
              </span>
              <span className="mt-2 h-[3px] w-8 bg-[#C8372D]" />
              <span className="mt-3 text-[10px] leading-[1.5] text-[#C9D0DA]">
                Spring AI 1.1.8
                <br />
                전자정부 표준프레임워크 5.1.0
              </span>
              <span className="mt-auto text-[10px] text-[#C9D0DA]">박매일 지음</span>
            </div>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold text-[#C8372D]">수업 교재 · PDF 제공</p>
              <h3 className="mt-1 text-[20px] font-bold leading-snug text-[#0B1A2A]">비용 없는 사내망 RAG 구축 실습 교재</h3>
              <p className="mt-1 text-[14px] text-[#5B6676]">이츠코딩 자체 제작</p>
              <ul className="mt-4 space-y-1.5 text-[14.5px] leading-[1.6] text-[#3B4656]">
                <li>8회 수업 전 과정을 순서대로 담았습니다</li>
                <li>설치 화면, 설정 파일, 실행 로그를 그대로 따라 할 수 있습니다</li>
                <li>막히는 곳과 해결 방법을 장마다 정리했습니다</li>
              </ul>
              <p className="mt-auto pt-4 text-[14px] font-semibold text-[#0B1A2A]">수강생 전원 무료 제공</p>
            </div>
          </article>

          <article className="rounded-md border border-[#C9D0DA] bg-white p-6 md:p-8 flex flex-col sm:flex-row gap-6 sm:gap-8">
            <img
              src="/rag/book-springai.png"
              width="496"
              height="637"
              alt="Do it! 스프링 AI를 활용한 AI 에이전트 개발 입문 표지"
              className="shrink-0 self-center sm:self-start w-[160px] h-auto rounded-[3px] border border-[#E3E7EC] shadow-[6px_8px_0_#D5DAE1]"
              loading="lazy"
            />
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold text-[#C8372D]">강사 저서 · 이지스퍼블리싱</p>
              <h3 className="mt-1 text-[20px] font-bold leading-snug text-[#0B1A2A]">Do it! 스프링 AI를 활용한 AI 에이전트 개발 입문</h3>
              <p className="mt-1 text-[14px] text-[#5B6676]">박매일 지음</p>
              <ul className="mt-4 space-y-1.5 text-[14.5px] leading-[1.6] text-[#3B4656]">
                <li>LLM, RAG, 도구 호출, MCP, 멀티모달, 벡터 DB</li>
                <li>Spring AI로 AI 기능을 만드는 기본기를 처음부터 다룹니다</li>
                <li>강의 전에 읽거나, 수업 뒤 복습용으로 좋습니다</li>
              </ul>
              <p className="mt-auto pt-4 text-[14px] font-semibold text-[#0B1A2A]">
                수강생 <span className="text-[#C8372D]">50% 할인</span> 구입
              </p>
            </div>
          </article>
        </div>
      </Section>

      {/* BENEFITS */}
      <Section label="수강생 혜택" sub="신청하신 분께 세 가지를 더 드립니다" tone="dark">
        <ul className="grid md:grid-cols-3 gap-4">
          {BENEFITS.map(([t, d], i) => (
            <li key={t} className="rounded-xl border border-white/12 bg-white/[0.05] p-6 md:p-7">
              <span className="text-[44px] font-black leading-none bg-[linear-gradient(135deg,#9BE7B9,#2EC4B6)] bg-clip-text text-transparent" aria-hidden="true">
                0{i + 1}
              </span>
              <p className="mt-4 text-[19px] font-bold text-white leading-snug" style={SERIF}>
                {t}
              </p>
              <p className="mt-3 text-[15px] leading-[1.75] text-[#B7C5D3]">{d}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* APPLY */}
      <Section id="apply" label="수강 안내" sub="신청부터 확정까지 세 단계입니다">
        <ol className="grid md:grid-cols-3 gap-8 md:gap-10 mb-14">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="border-t border-[#0B1A2A] pt-5">
              <p className="text-[14px] text-[#5B6676] mb-2">{i + 1}단계</p>
              <p className="text-[17px] font-semibold text-[#0B1A2A] mb-2">{t}</p>
              <p className="text-[15px] leading-[1.7] text-[#5B6676]">{d}</p>
            </li>
          ))}
        </ol>
        <div className="relative overflow-hidden bg-[#0B1A2A] text-white rounded-xl shadow-[0_30px_70px_-30px_rgba(11,26,42,.7)] px-8 py-10 md:px-12 md:py-12 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <p className="text-[15px] text-[#AEB8C6]">
              {COURSE.cohort}, {COURSE.period}
            </p>
            <p className="mt-3 text-[15px] text-[#AEB8C6]">
              <span className="line-through">정가 {won(COURSE.listPrice)}</span>
              <span className="ml-3 inline-block rounded-sm bg-[#C8372D] text-white text-[14px] font-semibold px-2 py-0.5">50% 런칭 할인</span>
            </p>
            <p className="mt-2 text-[38px] md:text-[46px] font-black tracking-[-0.01em]" style={SERIF}>
              {won(COURSE.price)}
            </p>
            <p className="mt-2 text-[15px] text-[#AEB8C6]">
              {COURSE.sessions}, 정원 20명, 녹화본 링크와 교안 PDF 제공
            </p>
            <p className="mt-1 text-[14px] text-[#6B7685]">1기만 런칭가로 받고, 2기부터는 정가로 운영합니다.</p>
          </div>
          <a
            href="#apply-form"
            onClick={openForm}
            className="justify-self-start md:justify-self-end px-8 py-4 rounded-md bg-[#C8372D] text-white text-[16px] font-semibold hover:bg-[#A82C23] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            수강 신청하기
          </a>
        </div>
        <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-[#3B4656]">
          신청 전에 궁금한 점이 있으면 편하게 물어보세요.
          <a
            href={KAKAO_CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-md bg-[#FEE500] px-4 py-2 text-[15px] font-semibold text-[#191919] hover:bg-[#F5DC00]"
          >
            카카오톡 상담
          </a>
        </p>
        <p className="mt-5 text-[14px] leading-[1.7] text-[#5B6676] max-w-[44em]">
          {COURSE.periodNote} 개강 전에 취소하면 전액 환불합니다. 강의가 시작된 뒤에는 환불되지 않습니다. 최소 인원이 모이지
          않아 폐강하면 전액 환불합니다.
        </p>
        <div id="apply-form" className="scroll-mt-24 mt-10">
          {formOpen ? (
            <ApplyForm onClose={() => setFormOpen(false)} />
          ) : (
            <button
              type="button"
              onClick={openForm}
              className="w-full rounded-md border-2 border-dashed border-[#C9D0DA] bg-white px-6 py-6 text-[16px] font-semibold text-[#0B1A2A] hover:border-[#0B1A2A]"
            >
              신청서 열기
            </button>
          )}
        </div>
      </Section>

      {/* FAQ */}
      <Section label="자주 묻는 질문" sub="신청 전에 많이 묻는 내용입니다" tone="gray">
        <div className="border-t border-[#D5DAE1]">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b border-[#D5DAE1]">
              <summary className="list-none cursor-pointer py-5 flex items-center justify-between gap-6 text-[16px] font-semibold text-[#0B1A2A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C8372D]">
                {q}
                <span className="text-[#6B7685] text-[20px] font-light transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="pb-6 -mt-1 text-[15px] leading-[1.8] text-[#4A5566] max-w-[40em]">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-[#3B4656]">
          찾는 답이 없으면 카카오톡으로 물어보세요.
          <a
            href={KAKAO_CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-md bg-[#FEE500] px-4 py-2 text-[15px] font-semibold text-[#191919] hover:bg-[#F5DC00]"
          >
            카카오톡 상담
          </a>
        </p>
      </Section>

      {/* FOOTER */}
      <footer className="bg-[#08131F] text-[#8FA3B7]">
        <div className="max-w-[1160px] xl:max-w-[1240px] mx-auto px-5 md:px-8 py-10 grid md:grid-cols-[1fr_auto] gap-8 text-[14px] leading-[1.9]">
          <div>
            <img src="/itscoding-logo-white.svg" alt="이츠코딩" className="h-7 w-auto mb-4" />
            <p>상호명 이츠코딩, 대표 박매일, 사업자등록번호 485-42-01156</p>
            <p>광주 서구 금호동 1110, 010-7504-1975, bitcocom@empas.com</p>
            <p className="mt-3 text-[14px] font-semibold text-[#C9F2E8]">영향력 있는 개발자, AI로 일하는 기업</p>
            <p className="mt-1 text-[13px] text-[#5F7286]">Copyright ⓒ 2022 IT'S CODING. All Rights Reserved.</p>
          </div>
          <div className="flex md:flex-col gap-4 md:gap-2 md:text-right">
            <a href="/" className="text-white hover:underline">
              이츠코딩 메인
            </a>
            <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noreferrer" className="text-white hover:underline">
              카카오톡 상담
            </a>
            <a href="mailto:bitcocom@empas.com" className="text-white hover:underline">
              이메일 문의
            </a>
            <a href="https://www.youtube.com/@itiscoding" target="_blank" rel="noreferrer" className="text-white hover:underline">
              유튜브
            </a>
            <a href="/privacy" className="text-white hover:underline font-semibold">
              개인정보처리방침
            </a>
          </div>
        </div>
      </footer>

      {/* 모바일 하단 신청 바 */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-[#D5DAE1] px-5 py-3 flex items-center justify-between gap-4">
        <div className="leading-tight">
          <p className="text-[13px] text-[#6B7685] line-through">정가 {won(COURSE.listPrice)}</p>
          <p className="text-[17px] font-bold text-[#C8372D]">1기 {won(COURSE.price)}</p>
        </div>
        <a href="#apply-form" onClick={openForm} className={`${primaryBtn} !bg-[#C8372D] hover:!bg-[#A82C23] !text-white px-6 py-3 text-[15px]`}>
          수강 신청하기
        </a>
      </div>

      {/* 실습 화면 크게 보기 */}
      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoom.title}
          className="fixed inset-0 z-50 bg-[#0B1A2A]/80 flex items-center justify-center p-4 md:p-10"
          onClick={() => setZoom(null)}
        >
          <figure className="m-0 max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={zoom.src} alt={zoom.caption} className="w-full h-auto rounded-md bg-white" />
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-white">
              <span className="text-[14px]">{zoom.caption}</span>
              <button type="button" onClick={() => setZoom(null)} className="text-[14px] underline underline-offset-4" autoFocus>
                닫기
              </button>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
