import React from "react";
import { Link } from "react-router";

/* 개인정보처리방침 — 내용을 바꾸면 SINCE(시행일)도 함께 바꿔 주세요. */
const SINCE = "2027년 1월 2일";

const SECTIONS = [
  {
    t: "1. 처리하는 개인정보 항목과 목적",
    body: (
      <>
        <p>이츠코딩(이하 "회사")은 아래 목적에 필요한 최소한의 개인정보만 받습니다.</p>
        <table className="mt-4 w-full border-t-2 border-[#0B1A2A] text-left text-[14.5px]">
          <thead>
            <tr className="border-b border-[#D5DDE3]">
              <th className="py-3 pr-4 font-bold">구분</th>
              <th className="py-3 pr-4 font-bold">항목</th>
              <th className="py-3 font-bold">목적</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b border-[#E2E8EC]">
              <td className="py-3 pr-4 whitespace-nowrap">수강 신청</td>
              <td className="py-3 pr-4">이름, 연락처, 이메일, 지역, 현금영수증 발행 여부, 문의 내용(선택)</td>
              <td className="py-3">수강 신청 접수, 입금 안내, 현금영수증 발행, 강의 운영 연락</td>
            </tr>
            <tr className="border-b border-[#E2E8EC]">
              <td className="py-3 pr-4 whitespace-nowrap">컨설팅·위탁교육 문의</td>
              <td className="py-3 pr-4">기관·회사명, 담당자 이름, 연락처, 이메일, 교육 대상·분야·인원·시기·방식(선택), 문의 내용</td>
              <td className="py-3">컨설팅·위탁교육 상담과 견적 안내</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-3">홈페이지는 회원가입을 받지 않으며, 방문 기록을 이용한 광고 추적 쿠키를 쓰지 않습니다.</p>
        <p className="mt-2">
          홈페이지 개선을 위해 Vercel Web Analytics로 방문 통계(본 페이지, 들어온 경로, 기기 종류, 국가)를 모읍니다. 쿠키를 쓰지 않고 개인을 알아볼 수 없는
          형태로만 모으며, 통계는 30일 동안 보관됩니다.
        </p>
        <p className="mt-2">
          홈페이지의 유튜브 영상은 재생 버튼을 누르기 전에는 유튜브 플레이어를 불러오지 않습니다. 재생하면 YouTube(Google)의 개인정보처리방침이 적용됩니다.
        </p>
      </>
    ),
  },
  {
    t: "2. 보유 기간과 파기",
    body: (
      <>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>수강 신청 정보: 해당 과정 종료 후 1년</li>
          <li>컨설팅·위탁교육 문의 정보: 상담 종료 후 1년</li>
          <li>현금영수증 발행 등 세금 관련 기록: 관련 법령이 정한 기간</li>
        </ul>
        <p className="mt-3">보유 기간이 끝나거나 목적을 이루면 메일과 파일을 지체 없이 삭제합니다.</p>
      </>
    ),
  },
  {
    t: "3. 제3자 제공",
    body: <p>회사는 정보주체의 동의나 법령에 근거가 있는 경우를 빼고 개인정보를 제3자에게 제공하지 않습니다.</p>,
  },
  {
    t: "4. 처리 위탁과 국외 이전",
    body: (
      <>
        <p>신청서와 문의서는 홈페이지에 저장하지 않고, 아래 서비스를 거쳐 회사 메일로만 전달됩니다.</p>
        <table className="mt-4 w-full border-t-2 border-[#0B1A2A] text-left text-[14.5px]">
          <thead>
            <tr className="border-b border-[#D5DDE3]">
              <th className="py-3 pr-4 font-bold">받는 곳</th>
              <th className="py-3 pr-4 font-bold">위탁 업무</th>
              <th className="py-3 font-bold">이전 국가</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b border-[#E2E8EC]">
              <td className="py-3 pr-4">Vercel Inc.</td>
              <td className="py-3 pr-4">홈페이지 호스팅, 신청서 전송 처리</td>
              <td className="py-3">미국</td>
            </tr>
            <tr className="border-b border-[#E2E8EC]">
              <td className="py-3 pr-4">Resend</td>
              <td className="py-3 pr-4">신청서·문의서 내용을 회사 메일로 발송</td>
              <td className="py-3">미국</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-3">신청서를 보내는 시점에 네트워크를 통해 전송되며, 위 업체는 발송 목적 외에는 정보를 이용하지 않습니다.</p>
      </>
    ),
  },
  {
    t: "5. 정보주체의 권리",
    body: (
      <p>
        언제든지 본인 개인정보의 열람, 정정, 삭제, 처리 정지를 요구할 수 있습니다. 아래 연락처로 요청하시면 지체 없이 처리하고 결과를
        알려 드립니다.
      </p>
    ),
  },
  {
    t: "6. 안전성 확보 조치",
    body: (
      <p>
        전송 구간은 암호화(HTTPS)하고, 신청 정보를 받는 메일 계정은 대표자만 접근합니다. 홈페이지에는 신청 정보를 저장하는 데이터베이스를
        두지 않습니다.
      </p>
    ),
  },
  {
    t: "7. 개인정보 보호책임자",
    body: (
      <ul className="space-y-1">
        <li>책임자: 박매일 (이츠코딩 대표)</li>
        <li>연락처: 010-7504-1975</li>
        <li>이메일: bitcocom@empas.com</li>
      </ul>
    ),
  },
  {
    t: "8. 권익 침해 구제",
    body: (
      <p>
        개인정보 침해에 대한 상담이 필요하시면 개인정보침해신고센터(국번 없이 118, privacy.kisa.or.kr) 또는 개인정보분쟁조정위원회(1833-6972,
        www.kopico.go.kr)에 문의하실 수 있습니다.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white text-[#0B1A2A] font-['Pretendard',sans-serif] [word-break:keep-all]">
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
      />
      <header className="border-b border-[#E2E8EC]">
        <div className="max-w-[860px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <Link to="/" aria-label="이츠코딩 홈">
            <img src="/itscoding-logo.svg" alt="이츠코딩" className="h-8 w-auto" />
          </Link>
          <Link to="/" className="text-[14px] text-[#5B6676] hover:text-[#0B1A2A]">
            홈으로
          </Link>
        </div>
      </header>
      <main className="max-w-[860px] mx-auto px-5 md:px-8 py-14 md:py-20">
        <h1 className="text-[32px] md:text-[40px] font-black tracking-[-0.025em]">개인정보처리방침</h1>
        <p className="mt-3 text-[15px] text-[#5B6676]">시행일: {SINCE}</p>
        <p className="mt-6 text-[16px] leading-[1.8] text-[#3B4656]">
          이츠코딩은 「개인정보 보호법」에 따라 정보주체의 개인정보를 보호하고, 관련 문의를 신속하게 처리하기 위해 다음과 같이
          개인정보처리방침을 공개합니다.
        </p>
        <div className="mt-10 space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.t}>
              <h2 className="text-[20px] font-bold">{s.t}</h2>
              <div className="mt-3 text-[15.5px] leading-[1.8] text-[#2B3646]">{s.body}</div>
            </section>
          ))}
        </div>
      </main>
      <footer className="border-t border-[#E2E8EC] bg-[#F4F7F6]">
        <div className="max-w-[860px] mx-auto px-5 md:px-8 py-8 text-[13px] leading-[1.8] text-[#5B6676]">
          상호명 이츠코딩, 대표 박매일, 사업자등록번호 485-42-01156
          <br />
          광주 서구 금호동 1110, 010-7504-1975, bitcocom@empas.com
        </div>
      </footer>
    </div>
  );
}
