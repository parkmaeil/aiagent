import { useEffect, useState } from "react";

/* public/notice.json 을 한 번만 읽어 공지바와 메인 공지사항이 함께 씁니다 */
let cache = null;
function load() {
  if (!cache) {
    cache = fetch("/notice.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => (Array.isArray(d) ? d : d ? [d] : []))
      .then((arr) => arr.filter((x) => x && typeof x.id === "string" && typeof x.text === "string"))
      .catch(() => []);
  }
  return cache;
}

export function useNotices() {
  const [list, setList] = useState([]);
  useEffect(() => {
    let off = false;
    load().then((l) => !off && setList(l));
    return () => {
      off = true;
    };
  }, []);
  return list;
}

export function todaySeoul() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" });
}

export const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v || "");
