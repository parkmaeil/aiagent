/**
 * 위탁교육 문의 접수 (Vercel 서버 함수)
 *
 * 문의 내용을 강사 메일로 보냅니다. 문의 정보는 어디에도 저장하지 않습니다.
 * 환경 변수는 수강 신청(api/apply.js)과 같은 값을 씁니다.
 *   RESEND_API_KEY  (필수)
 *   APPLY_TO_EMAIL  (선택) 기본값 bitcocom@empas.com
 *   APPLY_FROM      (선택) 기본값 "이츠코딩 컨설팅·교육 문의 <onboarding@resend.dev>"
 */

const TARGETS = ["기업 재직자", "공공기관 직원", "대학생", "고등학생(특성화고·마이스터고)", "기타"];
const TOPICS = ["기업 AI 도입 컨설팅", "Spring AI 에이전트", "사내망 RAG", "Java·Spring 백엔드", "생성형 AI 활용", "기타"];
const MODES = ["출강(대면)", "온라인 실시간", "혼합", "미정"];

const clean = (v, n) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, n);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "POST만 받습니다." });
  }

  const body = typeof req.body === "string" ? safeJson(req.body) : req.body || {};
  if (clean(body.website, 200)) return res.status(200).json({ ok: true });

  const topics = Array.isArray(body.topics) ? body.topics.filter((t) => TOPICS.includes(t)) : [];
  const data = {
    org: clean(body.org, 80),
    name: clean(body.name, 40),
    phone: clean(body.phone, 30),
    email: clean(body.email, 120),
    target: TARGETS.includes(body.target) ? body.target : "",
    topics,
    people: clean(body.people, 30),
    when: clean(body.when, 60),
    mode: MODES.includes(body.mode) ? body.mode : "미정",
    message: String(body.message ?? "").trim().slice(0, 2000),
    agree: body.agree === true,
  };

  const problems = [];
  if (!data.org) problems.push("기관·회사명");
  if (!data.name) problems.push("담당자 이름");
  if (!/^[0-9+\-\s()]{9,}$/.test(data.phone)) problems.push("연락처");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) problems.push("이메일");
  if (!data.message) problems.push("문의 내용");
  if (!data.agree) problems.push("개인정보 수집·이용 동의");
  if (problems.length) {
    return res.status(400).json({ ok: false, error: `${problems.join(", ")}을(를) 확인해 주세요.` });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return res.status(503).json({ ok: false, error: "문의 접수가 아직 준비되지 않았습니다. 카카오톡으로 문의해 주세요." });
  }

  const to = process.env.APPLY_TO_EMAIL || "bitcocom@empas.com";
  const from = process.env.APPLY_FROM || "이츠코딩 컨설팅·교육 문의 <onboarding@resend.dev>";
  const at = new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" });

  const rows = [
    ["기관·회사", data.org],
    ["담당자", data.name],
    ["연락처", data.phone],
    ["이메일", data.email],
    ["교육 대상", data.target || "-"],
    ["희망 분야", data.topics.join(", ") || "-"],
    ["예상 인원", data.people || "-"],
    ["희망 시기", data.when || "-"],
    ["교육 방식", data.mode],
    ["문의 내용", data.message],
    ["접수 시각", at],
  ];

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html =
    `<h2 style="font-family:sans-serif">컨설팅·교육 문의가 들어왔습니다</h2>` +
    `<table style="font-family:sans-serif;border-collapse:collapse">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><th style="text-align:left;padding:6px 12px;border-bottom:1px solid #ddd;color:#555;white-space:nowrap">${esc(k)}</th>` +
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
        subject: `[컨설팅·교육 문의] ${data.org} - ${data.name}`,
        text,
        html,
      }),
    });
    if (!r.ok) {
      console.error("Resend error", r.status, await r.text());
      return res.status(502).json({ ok: false, error: "문의 메일을 보내지 못했습니다. 잠시 뒤 다시 시도하거나 카카오톡으로 문의해 주세요." });
    }
  } catch (e) {
    console.error("Resend fetch failed", e);
    return res.status(502).json({ ok: false, error: "문의 메일을 보내지 못했습니다. 잠시 뒤 다시 시도하거나 카카오톡으로 문의해 주세요." });
  }

  return res.status(200).json({ ok: true });
}

function safeJson(s) {
  try {
    return JSON.parse(s);
  } catch {
    return {};
  }
}
