/**
 * 관리자 화면(/admin) 깃허브 로그인 시작 (Vercel 서버 함수)
 *
 * 필요한 환경 변수 (Vercel → Settings → Environment Variables):
 *   GITHUB_OAUTH_ID      깃허브 OAuth App 의 Client ID
 *   GITHUB_OAUTH_SECRET  깃허브 OAuth App 의 Client secret (비밀번호처럼 다루세요)
 * OAuth App 의 Authorization callback URL 은 https://itscoding.kr/api/callback 입니다.
 *
 * 로그인은 누구나 시도할 수 있지만, 글을 저장하려면 parkmaeil/aiagent 저장소에
 * 쓰기 권한이 있는 깃허브 계정이어야 합니다.
 */
import crypto from "node:crypto";

export default function handler(req, res) {
  const id = process.env.GITHUB_OAUTH_ID;
  if (!id) {
    res.status(500).setHeader("Content-Type", "text/plain; charset=utf-8");
    return res.end("관리자 로그인이 아직 설정되지 않았습니다. (GITHUB_OAUTH_ID 환경 변수 필요)");
  }
  const state = crypto.randomBytes(24).toString("hex");
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const redirect = `https://${host}/api/callback`;
  res.setHeader("Set-Cookie", `ic_oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`);
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", id);
  url.searchParams.set("redirect_uri", redirect);
  url.searchParams.set("scope", "public_repo");
  url.searchParams.set("state", state);
  res.statusCode = 302;
  res.setHeader("Location", url.toString());
  res.setHeader("Cache-Control", "no-store");
  res.end();
}
