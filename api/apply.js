/**
 * 수강 신청 접수 (Vercel 서버 함수)
 *
 * 신청서 내용을 강사 메일로 보냅니다. 신청 정보는 어디에도 저장하지 않습니다.
 *
 * Vercel 프로젝트 Settings → Environment Variables 에 아래 값을 넣어 주세요.
 *   RESEND_API_KEY  (필수) Resend(resend.com)에서 만든 API 키
 *   APPLY_TO_EMAIL  (선택) 신청서를 받을 메일. 기본값 bitcocom@empas.com
 *   APPLY_FROM      (선택) 보내는 사람. 기본값 "이츠코딩 <apply@itscoding.kr>"
 *                   (Resend에서 itscoding.kr 도메인 인증 완료, 2027-01-02)
 *   APPLY_REPLY_TO  (선택) 신청자가 자동 회신 메일에 답장하면 받을 메일. 기본값 APPLY_TO_EMAIL
 *   APPLY_BANK_INFO (선택) 접수 완료 화면에 보여 줄 입금 계좌
 *                   예: 카카오뱅크 3333-00-0000000 (예금주 홍길동)
 *                   비워 두면 "메일로 안내" 문구가 나옵니다.
 */

const MAX = { name: 40, phone: 30, email: 120, region: 40, receipt: 20, message: 1000 };
const RECEIPTS = ["현금영수증", "필요 없음"];

const clean = (v, n) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, n);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "POST만 받습니다." });
  }

  const body = typeof req.body === "string" ? safeJson(req.body) : req.body || {};

  // 자동 등록 방지: 사람에게는 보이지 않는 칸이 채워져 있으면 접수한 척하고 버립니다.
  if (clean(body.website, 200)) return res.status(200).json({ ok: true });

  const data = {
    course: clean(body.course, 80) || "비용 없는 사내망 RAG 구축 기업 컨설팅 교육",
    name: clean(body.name, MAX.name),
    phone: clean(body.phone, MAX.phone),
    email: clean(body.email, MAX.email),
    region: clean(body.region, MAX.region),
    receipt: clean(body.receipt, MAX.receipt),
    message: String(body.message ?? "").trim().slice(0, MAX.message),
    agree: body.agree === true,
  };

  const problems = [];
  if (!data.name) problems.push("이름");
  if (!/^[0-9+\-\s()]{9,}$/.test(data.phone)) problems.push("연락처");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) problems.push("이메일");
  if (!data.region) problems.push("지역");
  if (!RECEIPTS.includes(data.receipt)) problems.push("현금영수증 선택");
  if (!data.agree) problems.push("개인정보 수집·이용 동의");
  if (problems.length) {
    return res.status(400).json({ ok: false, error: `${problems.join(", ")}을(를) 확인해 주세요.` });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return res.status(503).json({ ok: false, error: "신청 접수가 아직 준비되지 않았습니다. 카카오톡으로 신청해 주세요." });
  }

  const to = process.env.APPLY_TO_EMAIL || "bitcocom@empas.com";
  const from = process.env.APPLY_FROM || "이츠코딩 <apply@itscoding.kr>";
  const at = new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" });

  const rows = [
    ["과정", data.course],
    ["이름", data.name],
    ["연락처", data.phone],
    ["이메일", data.email],
    ["지역", data.region],
    ["현금영수증", data.receipt === "현금영수증" ? `발행 (${data.phone})` : "필요 없음"],
    ["문의", data.message || "-"],
    ["접수 시각", at],
  ];

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html =
    `<h2 style="font-family:sans-serif">수강 신청이 들어왔습니다</h2>` +
    `<table style="font-family:sans-serif;border-collapse:collapse">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><th style="text-align:left;padding:6px 12px;border-bottom:1px solid #ddd;color:#555">${esc(k)}</th>` +
          `<td style="padding:6px 12px;border-bottom:1px solid #ddd;white-space:pre-wrap">${esc(v)}</td></tr>`
      )
      .join("") +
    `</table>`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `[수강신청] ${data.course} - ${data.name}`,
        text,
        html,
      }),
    });
    if (!r.ok) {
      console.error("Resend error", r.status, await r.text());
      return res.status(502).json({ ok: false, error: "접수 메일을 보내지 못했습니다. 잠시 뒤 다시 시도하거나 카카오톡으로 신청해 주세요." });
    }
  } catch (e) {
    console.error("Resend fetch failed", e);
    return res.status(502).json({ ok: false, error: "접수 메일을 보내지 못했습니다. 잠시 뒤 다시 시도하거나 카카오톡으로 신청해 주세요." });
  }

  // 접수가 끝난 신청자에게만 입금 계좌를 알려 줍니다 (코드나 페이지 소스에는 남지 않음)
  const bank = clean(process.env.APPLY_BANK_INFO, 200) || null;

  // 신청자에게 접수 확인 메일을 보냅니다. 실패해도 신청 접수는 그대로 성공입니다.
  // (시험용 주소 onboarding@resend.dev 로는 남에게 보낼 수 없어 건너뜁니다)
  if (!/resend\.dev/i.test(from)) {
    try {
      const mail = confirmMail(data, bank, at);
      const r2 = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [data.email],
          reply_to: process.env.APPLY_REPLY_TO || to,
          subject: `[이츠코딩] ${data.course} 수강 신청이 접수되었습니다`,
          text: mail.text,
          html: mail.html,
        }),
      });
      if (!r2.ok) console.error("Resend confirm error", r2.status, await r2.text());
    } catch (e) {
      console.error("Resend confirm failed", e);
    }
  }

  return res.status(200).json({ ok: true, bank });
}

/* 신청자에게 가는 접수 확인 메일. 문구를 바꾸려면 여기만 고치면 됩니다. */
function confirmMail(d, bank, at) {
  const lines = [
    `${d.name}님, 안녕하세요. 이츠코딩 대표 박매일입니다.`,
    ``,
    `「${d.course}」 수강 신청이 정상적으로 접수되었습니다.`,
    `신청해 주셔서 감사합니다.`,
    ``,
    `■ 입금 안내`,
    bank ? `${bank}` : `입금 계좌는 확인 후 따로 안내해 드립니다.`,
    `입금자명은 신청하신 이름(${d.name})으로 해 주세요.`,
    `신청 후 2일 안에 입금해 주세요.`,
    `수강은 입금 순서대로 선착순 확정되며, 정원이 차면 마감됩니다.`,
    d.receipt === "현금영수증" ? `입금이 확인되면 ${d.phone} 번호로 현금영수증을 발행해 드립니다.` : ``,
    ``,
    `■ 다음 안내`,
    `입금이 확인되면 수업 접속 링크와 준비 사항을 추후 이 메일 주소로 보내 드립니다.`,
    ``,
    `■ 신청 내용`,
    `과정: ${d.course}`,
    `이름: ${d.name}`,
    `연락처: ${d.phone}`,
    `현금영수증: ${d.receipt === "현금영수증" ? "발행" : "필요 없음"}`,
    `접수 시각: ${at}`,
    ``,
    `궁금한 점은 이 메일에 답장하시거나 카카오톡 채널(https://pf.kakao.com/_xccHmG)로 물어봐 주세요.`,
    ``,
    `이츠코딩 대표 박매일 드림`,
    `https://itscoding.kr`,
  ].filter((l, i, a) => !(l === "" && a[i - 1] === ""));
  const text = lines.join("\n");
  const html =
    `<div style="font-family:'Apple SD Gothic Neo','Malgun Gothic',sans-serif;max-width:560px;color:#0B1A2A;line-height:1.75;font-size:15px;word-break:keep-all">` +
    `<p style="margin:0 0 20px"><img src="https://itscoding.kr/itscoding-logo.png" alt="이츠코딩" width="150" style="display:block"></p>` +
    lines
      .map((l) =>
        l === ""
          ? `<div style="height:10px"></div>`
          : l.startsWith("■ ")
          ? `<p style="margin:14px 0 4px;font-weight:700;color:#0F7A6F">${esc(l.slice(2))}</p>`
          : `<p style="margin:0">${esc(l).replace(/(https:\/\/[^\s)]+)/g, '<a href="$1" style="color:#0F7A6F">$1</a>')}</p>`
      )
      .join("") +
    `</div>`;
  return { text, html };
}

function safeJson(s) {
  try {
    return JSON.parse(s);
  } catch {
    return {};
  }
}
