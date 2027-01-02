import React, { useState } from "react";

/* 이츠코딩 유튜브 채널 */
export const YOUTUBE_CHANNEL = "https://www.youtube.com/@itiscoding";

/*
  누르기 전에는 미리보기 그림만 보여 주고, 누르면 그때 유튜브 플레이어를 엽니다.
  (페이지가 빨리 뜨고, 누르기 전에는 유튜브 쿠키가 생기지 않습니다)
*/
export function YouTubeVideo({ id, title, start = 0, className = "", vertical = false, poster = "" }) {
  const [on, setOn] = useState(false);
  const src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${start ? `&start=${start}` : ""}`;
  return (
    <div className={`relative ${vertical ? "aspect-[9/16]" : "aspect-video"} overflow-hidden rounded-lg bg-[#08131F] ${className}`}>
      {on ? (
        <iframe
          src={src}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setOn(true)}
          className="group absolute inset-0 h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5EDBC4]"
          aria-label={`${title} 영상 재생`}
        >
          <img src={poster || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-85 transition-opacity group-hover:opacity-100" />
          <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-white/95 shadow-[0_8px_24px_rgba(0,0,0,.35)] transition-transform group-hover:scale-105">
              <svg width="22" height="22" viewBox="0 0 24 24">
                <path d="M8 5.5v13l11-6.5z" fill="#0B1A2A" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
