/**
 * 관리자 화면(/admin) 깃허브 로그인 마무리 (Vercel 서버 함수)
 * 깃허브가 돌려준 code 를 토큰으로 바꿔, 로그인 창을 연 관리자 화면에만 전달합니다.
 * 토큰은 서버 어디에도 저장하지 않습니다. 환경 변수는 api/auth.js 설명을 보세요.
 */
function readCookie(req, name) {
  const m = (req.headers.cookie || "").match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return m ? m[1] : "";
}

function reply(res, origin, status, payload) {
  // Decap CMS 의 로그인 약속: 창을 연 쪽에 "authorization:github:<status>:<json>" 을 보냅니다
  const msg = JSON.stringify(`authorization:github:${status}:${JSON.stringify(payload)}`);
  const org = JSON.stringify(origin);
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Set-Cookie", "ic_oauth_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0");
  res.end(`<!doctype html><html lang="ko"><meta charset="utf-8"><title>로그인 중</title>
<body style="font-family:sans-serif;padding:32px">${status === "success" ? "로그인했습니다. 이 창은 곧 닫힙니다." : "로그인하지 못했습니다. 창을 닫고 다시 시도해 주세요."}
<script>
(function () {
  var origin = ${org}, msg = ${msg};
  if (!window.opener) return;
  function receive(e) {
    if (e.origin !== origin) return;
    window.opener.postMessage(msg, origin);
    window.removeEventListener("message", receive);
    setTimeout(function () { window.close(); }, 400);
  }
  window.addEventListener("message", receive);
  window.opener.postMessage("authorizing:github", origin);
})();
</script></body></html>`);
}

export default async function handler(req, res) {
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const origin = `https://${host}`;
  const url = new URL(req.url, origin);
  const code = url.searchParams.get("code") || "";
  const state = url.searchParams.get("state") || "";
  const saved = readCookie(req, "ic_oauth_state");

  if (!code || !state || !saved || state !== saved) {
    return reply(res, origin, "error", { message: "로그인 요청이 만료되었거나 올바르지 않습니다. 다시 시도해 주세요." });
  }
  const id = process.env.GITHUB_OAUTH_ID;
  const secret = process.env.GITHUB_OAUTH_SECRET;
  if (!id || !secret) return reply(res, origin, "error", { message: "관리자 로그인이 아직 설정되지 않았습니다." });

  try {
    const r = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ client_id: id, client_secret: secret, code, redirect_uri: `${origin}/api/callback` }),
    });
    const d = await r.json();
    if (!d.access_token) return reply(res, origin, "error", { message: d.error_description || "깃허브 로그인에 실패했습니다." });
    return reply(res, origin, "success", { token: d.access_token, provider: "github" });
  } catch {
    return reply(res, origin, "error", { message: "깃허브와 연결하지 못했습니다. 잠시 뒤 다시 시도해 주세요." });
  }
}
