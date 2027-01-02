/**
 * 공지사항 빌드 스크립트
 *
 * content/notices/*.md (관리자 화면 /admin 에서 쓰는 글 파일)를 읽어서
 *   1) 빌드 전 : public/notices/index.json, public/notices/<글주소>.json 을 만듭니다.
 *                (메인 공지 띠, /notice 목록, /notice/<글주소> 상세가 이 파일을 읽습니다)
 *   2) 빌드 후 : dist/notice.html, dist/notice/<글주소>.html 에 공지별 제목·설명·공유 이미지를 넣고,
 *                dist/sitemap.xml, dist/404.html 을 만듭니다. (카카오톡 미리보기와 검색용)
 *
 *   node scripts/notices.mjs          → 1)
 *   node scripts/notices.mjs --pages  → 2)
 *
 * 글 파일 하나가 잘못돼도 빌드는 멈추지 않고 그 글만 건너뜁니다. (경고만 출력)
 */
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { marked } from "marked";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(ROOT, "content/notices");
const OUT = path.join(ROOT, "public/notices");
const DIST = path.join(ROOT, "dist");
const SITE = "https://itscoding.kr";
const DEFAULT_IMAGE = `${SITE}/og-home-v6.jpg`;

const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v || "");
const str = (v) => (v === undefined || v === null ? "" : String(v).trim());
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// 본문 안의 HTML 태그는 글자로 보여 줍니다. 줄바꿈 한 번도 그대로 줄바꿈이 됩니다.
marked.use({
  gfm: true,
  breaks: true,
  renderer: {
    html({ text }) {
      return esc(text);
    },
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const safe = /^(https?:|mailto:|tel:|\/|#)/i.test(href || "") ? href : "#";
      const ext = /^https?:/i.test(safe) && !safe.startsWith(SITE);
      return `<a href="${esc(safe)}"${title ? ` title="${esc(title)}"` : ""}${ext ? ' target="_blank" rel="noreferrer"' : ""}>${text}</a>`;
    },
  },
});

function plain(md, n = 120) {
  const t = md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*([-*+]|\d+\.)\s+/gm, "")
    .replace(/[#>*_`|]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return t.length > n ? t.slice(0, n - 1) + "…" : t;
}

export function readNotices() {
  if (!fs.existsSync(SRC)) return [];
  const list = [];
  for (const file of fs.readdirSync(SRC).filter((f) => f.endsWith(".md"))) {
    const slug = file.replace(/\.md$/, "");
    try {
      if (!/^[a-z0-9][a-z0-9-]{0,80}$/.test(slug)) throw new Error("파일 이름은 영문 소문자·숫자·- 만 쓸 수 있습니다");
      const raw = fs.readFileSync(path.join(SRC, file), "utf8").replace(/^\uFEFF/, "");
      const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
      if (!m) throw new Error("맨 위 --- 사이의 정보가 없습니다");
      // CORE_SCHEMA: 날짜(2027-01-01)를 글자 그대로 읽습니다
      const fm = yaml.load(m[1], { schema: yaml.CORE_SCHEMA }) || {};
      const body = m[2].trim();
      const n = {
        slug,
        title: str(fm.title),
        short: str(fm.short),
        date: str(fm.date).slice(0, 10),
        published: fm.published !== false,
        pinned: fm.pinned === true,
        link: str(fm.link),
        cta: str(fm.cta),
        bar: fm.bar === true,
        until: str(fm.until).slice(0, 10),
        tone: str(fm.tone) === "alert" ? "alert" : "normal",
        image: str(fm.image),
        summary: str(fm.summary),
      };
      if (!n.title) throw new Error("제목(title)이 없습니다");
      if (!isDate(n.date)) throw new Error("날짜(date)는 2027-01-01 형식이어야 합니다");
      if (n.until && !isDate(n.until)) n.until = "";
      if (n.link && !/^(https?:\/\/|\/)/.test(n.link)) n.link = "";
      if (n.image && !/^(https?:\/\/|\/)/.test(n.image)) n.image = "";
      n.excerpt = n.summary || plain(body);
      n.hasBody = body.length > 0;
      n.html = body ? marked.parse(body) : "";
      if (n.published) list.push(n);
    } catch (e) {
      console.warn(`[공지] ${file} 건너뜀: ${e.message}`);
    }
  }
  // 고정 공지 먼저, 그다음 최신순, 같은 날이면 파일 이름 역순
  return list.sort((a, b) => (b.pinned - a.pinned) || b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
}

function writeData(list) {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const index = list.map(({ html, ...rest }) => rest);
  fs.writeFileSync(path.join(OUT, "index.json"), JSON.stringify(index));
  list.forEach((n, i) => {
    const prev = list[i + 1];
    const next = list[i - 1];
    const pick = (x) => (x ? { slug: x.slug, title: x.title, date: x.date } : null);
    fs.writeFileSync(path.join(OUT, `${n.slug}.json`), JSON.stringify({ ...n, older: pick(prev), newer: pick(next) }));
  });
  console.log(`[공지] ${list.length}건 → public/notices/`);
}

function absolute(u) {
  if (!u) return DEFAULT_IMAGE;
  return u.startsWith("/") ? SITE + u : u;
}

function withMeta(html, { title, desc, url, image, body }) {
  const rep = (re, val) => {
    html = html.replace(re, val);
  };
  rep(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  rep(/(<meta name="description" content=")[^"]*"/, `$1${esc(desc)}"`);
  rep(/(<meta property="og:url" content=")[^"]*"/, `$1${esc(url)}"`);
  rep(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(title)}"`);
  rep(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(desc)}"`);
  rep(/(<meta property="og:image" content=")[^"]*"/, `$1${esc(image)}"`);
  if (image !== DEFAULT_IMAGE) {
    html = html.replace(/\s*<meta property="og:image:width"[^>]*>/, "").replace(/\s*<meta property="og:image:height"[^>]*>/, "");
  }
  html = html.replace(/<meta property="og:type" content="[^"]*"/, '<meta property="og:type" content="article"');
  html = html.replace("</head>", `  <link rel="canonical" href="${esc(url)}" />\n  </head>`);
  // 검색엔진이 읽을 본문. 화면이 뜨면 React가 이 자리를 바꿔 그립니다.
  if (body) html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  return html;
}

function writePages(list) {
  const tpl = path.join(DIST, "index.html");
  if (!fs.existsSync(tpl)) throw new Error("dist/index.html 이 없습니다. vite build 뒤에 실행하세요.");
  const base = fs.readFileSync(tpl, "utf8");

  const listBody =
    `<main><h1>공지사항</h1><ul>` +
    list.map((n) => `<li><a href="/notice/${n.slug}">${esc(n.title)}</a> ${n.date}</li>`).join("") +
    `</ul></main>`;
  fs.writeFileSync(
    path.join(DIST, "notice.html"),
    withMeta(base, {
      title: "공지사항 | 이츠코딩",
      desc: "이츠코딩의 교육 개강, 일정 변경, 새 소식을 알려 드립니다.",
      url: `${SITE}/notice`,
      image: DEFAULT_IMAGE,
      body: listBody,
    })
  );

  fs.mkdirSync(path.join(DIST, "notice"), { recursive: true });
  for (const n of list) {
    fs.writeFileSync(
      path.join(DIST, "notice", `${n.slug}.html`),
      withMeta(base, {
        title: `${n.title} | 이츠코딩 공지사항`,
        desc: n.excerpt || n.title,
        url: `${SITE}/notice/${n.slug}`,
        image: absolute(n.image),
        body: `<article><h1>${esc(n.title)}</h1><p>${n.date}</p>${n.html}</article>`,
      })
    );
  }

  // 없는 주소로 들어오면 화면이 "찾을 수 없음"을 보여 주도록 같은 앱을 씁니다
  fs.writeFileSync(path.join(DIST, "404.html"), base.replace("<title>", '<meta name="robots" content="noindex" />\n    <title>'));

  const urls = [
    [`${SITE}/`, null],
    [`${SITE}/rag`, null],
    [`${SITE}/notice`, list[0]?.date],
    [`${SITE}/card`, null],
    ...list.map((n) => [`${SITE}/notice/${n.slug}`, n.date]),
  ];
  fs.writeFileSync(
    path.join(DIST, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      urls.map(([u, d]) => `  <url><loc>${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}</url>`).join("\n") +
      `\n</urlset>\n`
  );
  console.log(`[공지] 공유용 페이지 ${list.length}건, sitemap.xml 생성`);
}

function copyAdmin() {
  // 관리자 화면(Decap CMS)을 우리 도메인에서 바로 읽도록 dist/admin/ 에 복사합니다
  const from = path.join(ROOT, "node_modules/decap-cms/dist");
  const to = path.join(DIST, "admin");
  if (!fs.existsSync(from)) {
    console.warn("[관리자] decap-cms 패키지가 없어 관리자 화면을 복사하지 못했습니다");
    return;
  }
  fs.mkdirSync(to, { recursive: true });
  let n = 0;
  for (const f of fs.readdirSync(from)) {
    if (/decap-cms\.js$/.test(f)) {
      fs.copyFileSync(path.join(from, f), path.join(to, f));
      n++;
    }
  }
  console.log(`[관리자] 관리자 화면 파일 ${n}개 복사`);
}

const list = readNotices();
if (process.argv.includes("--pages")) {
  writePages(list);
  copyAdmin();
} else {
  writeData(list);
}
