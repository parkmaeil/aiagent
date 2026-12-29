/**
 * 수강 신청 접수 (Vercel 서버 함수)
 *
 * 신청서 내용을 강사 메일로 보냅니다. 신청 정보는 어디에도 저장하지 않습니다.
 *
 * Vercel 프로젝트 Settings → Environment Variables 에 아래 값을 넣어 주세요.
 *   RESEND_API_KEY  (필수) Resend(resend.com)에서 만든 API 키
 *   APPLY_TO_EMAIL  (선택) 신청서를 받을 메일. 기본값 bitcocom@empas.com
 *   APPLY_FROM      (선택) 보내는 사람. 기본값 "이츠코딩 수강신청 <onboarding@resend.dev>"
 *                   Resend에서 도메인(itscoding.kr)을 인증하기 전에는 기본값을 쓰고,
 *                   이때 받는 메일은 Resend 가입 메일과 같아야 합니다.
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
  const from = process.env.APPLY_FROM || "이츠코딩 수강신청 <onboarding@resend.dev>";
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
  return res.status(200).json({ ok: true, bank: clean(process.env.APPLY_BANK_INFO, 200) || null });
}

function safeJson(s) {
  try {
    return JSON.parse(s);
  } catch {
    return {};
  }
}
