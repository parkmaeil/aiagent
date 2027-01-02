# 공지사항 쓰는 방법

공지는 **관리자 화면 https://itscoding.kr/admin** 에서 씁니다.
게시하면 글이 `content/notices/` 에 파일 하나로 저장(커밋)되고, 1분쯤 뒤 사이트에 반영됩니다.

공지가 보이는 곳

| 곳 | 주소 | 무엇이 보이나 |
|---|---|---|
| 공지사항 목록 | /notice | 고정 공지 먼저, 그다음 최신순. 10개씩 페이지로 나뉩니다 |
| 공지 본문 | /notice/글주소 | 본문, 대표 이미지, 연결 버튼, 이전 글과 다음 글 |
| 메인 하단 공지 띠 | / (맨 아래) | 최신 공지 5개가 위아래로 돌아갑니다 |
| 사이트 맨 위 한 줄 | /rag 등 | "한 줄 공지로도 띄우기"를 켠 공지 (메인에는 빨강만) |

카카오톡으로 `https://itscoding.kr/notice/글주소` 를 보내면 공지 제목과 대표 이미지가 미리보기로 나옵니다.

---

## 1. 새 공지 쓰기

1. https://itscoding.kr/admin 에서 **GitHub 로 로그인** (parkmaeil 계정)
2. **공지사항 → + 공지**
3. 제목과 본문을 쓰면 오른쪽에 실제 모습이 바로 보입니다
4. 위쪽 **게시 → 지금 게시**
5. 1분쯤 뒤 https://itscoding.kr/notice 에서 확인

고치기는 목록에서 글을 눌러 고친 뒤 다시 **게시**, 내리기는 "사이트에 보이기"를 끄고 게시합니다.
(글 자체를 지우려면 글 화면 오른쪽 위 **삭제**. 지운 글은 깃허브 기록에 남아 있어 되살릴 수 있습니다.)

## 2. 칸 설명

| 칸 | 꼭 | 설명 |
|---|---|---|
| 제목 | ✔ | 목록과 본문 맨 위, 카카오톡 미리보기 제목 |
| 작성일 | ✔ | 목록에 보이는 날짜. 기본은 오늘 |
| 사이트에 보이기 | | 끄면 저장만 되고 사이트에는 안 보입니다 (미리 써 두기, 내리기) |
| 목록 맨 위에 고정 | | 모집 중인 과정처럼 늘 먼저 보여야 할 때만 |
| 본문 | | 엔터 한 번은 줄바꿈, 빈 줄은 문단. 아래 "본문 꾸미기" 참고 |
| 대표 이미지 | | 본문 맨 위 그림이자 카카오톡 미리보기 그림 (가로 1200px 정도 권장) |
| 연결 주소 | | 본문 아래 버튼이 가는 곳. `/rag`, `/#next`, `https://...` |
| 버튼 글자 | | 비우면 "자세히 보기" |
| 휴대폰용 짧은 제목 | | 메인 하단 공지 띠에서 휴대폰일 때 대신 보입니다 |
| 공유 설명 | | 카카오톡·검색 미리보기 설명. 비우면 본문 앞부분 |
| 한 줄 공지로도 띄우기 | | 사이트 맨 위 한 줄 공지. 켜면 **마감일**도 꼭 넣으세요 |
| 한 줄 공지 마감일 | | 이 날까지만 한 줄 공지가 보입니다 |
| 한 줄 공지 색 | | 남색(모집·좋은 소식), 빨강(휴강·일정 변경·마감 임박) |

본문이 비어 있고 연결 주소만 있으면, 목록과 메인 공지 띠에서 누를 때 그 주소로 바로 갑니다.

## 3. 본문 꾸미기

```
**굵게**
- 목록 한 줄
1. 번호 목록
[링크 글자](https://itscoding.kr/rag)
## 소제목
> 인용(강조 상자)
```

본문에 HTML 태그를 넣으면 글자 그대로 보입니다. (안전을 위해 막아 두었습니다)

---

## 4. 처음 한 번만: 관리자 로그인 설정

관리자 화면의 깃허브 로그인에는 깃허브 OAuth App 이 하나 필요합니다.

1. 깃허브 → 오른쪽 위 프로필 → **Settings → Developer settings → OAuth Apps → New OAuth App**
   - Application name: `이츠코딩 관리자`
   - Homepage URL: `https://itscoding.kr`
   - Authorization callback URL: `https://itscoding.kr/api/callback`
2. 만든 뒤 **Client ID** 를 복사하고, **Generate a new client secret** 으로 비밀값을 만듭니다
3. Vercel → aiagent 프로젝트 → **Settings → Environment Variables** 에 두 개를 넣습니다 (Production)
   - `GITHUB_OAUTH_ID` = Client ID
   - `GITHUB_OAUTH_SECRET` = Client secret
4. Vercel 에서 **Redeploy** 한 번

Client secret 은 비밀번호처럼 다루고, 채팅·화면 녹화·캡처에 나오지 않게 해 주세요.
로그인은 누구나 시도할 수 있지만, 글을 게시하려면 `parkmaeil/aiagent` 저장소에 쓰기 권한이 있어야 합니다.
로그인은 https://itscoding.kr/admin 에서만 됩니다. (미리보기 주소에서는 안 됩니다)

---

## 5. 관리자 화면 없이 파일로 쓰기

깃허브 웹에서 `content/notices/` 에 새 파일을 만들어도 됩니다. 파일 이름이 글주소가 됩니다.
(영문 소문자·숫자·`-` 만, 예: `2027-01-20-rag-2nd.md`)

```md
---
title: 2기 모집을 시작합니다
date: 2027-01-20
published: true
pinned: false
link: /rag
cta: 신청하기
bar: true
until: 2027-02-01
tone: normal
---
본문은 여기에 씁니다.
```

## 6. 안 보일 때

- 게시 후 1~2분 기다린 뒤 새로고침 (Ctrl+F5)
- "사이트에 보이기"가 켜져 있는지
- 날짜가 `2027-01-20` 형식인지. 형식이 틀린 글은 빌드가 건너뛰고 나머지는 그대로 보입니다
- Vercel → Deployments 에서 마지막 배포가 Ready 인지

## 만든 구조 (개발 참고)

- `content/notices/*.md` — 공지 글 (원본)
- `scripts/notices.mjs` — 빌드 전 `public/notices/*.json`, 빌드 후 공지별 공유 페이지·`sitemap.xml`·`404.html` 생성, 관리자 화면 파일 복사
- `admin/index.html`, `public/admin/config.yml`, `src/admin.js` — 관리자 화면 (Decap CMS)
- `api/auth.js`, `api/callback.js` — 관리자 깃허브 로그인
- `src/pages/Notice.jsx` — /notice 목록·상세, `src/lib/notices.js` — 데이터 읽기
