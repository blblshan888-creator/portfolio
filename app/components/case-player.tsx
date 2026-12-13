"use client";

import { useCallback, useRef, useState } from "react";
import type { Locale } from "./studio-header";

export default function CasePlayer({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const label = zh ? "播放 AI 视频作品《龙之征服》" : "Play the AI film Dragon Conquest";
  const player = useRef<HTMLVideoElement | null>(null);
  const [showCover, setShowCover] = useState(false);

  // The static mirror keeps native controls. Only enhance a player that hasn't started.
  const attach = useCallback((video: HTMLVideoElement | null) => {
    player.current = video;
    if (video?.paused && !video.currentTime && !video.error) setShowCover(true);
  }, []);

  function play() {
    const video = player.current;
    if (!video) return;
    setShowCover(false);
    video.focus({ preventScroll: true });
    // If the browser blocks play(), it still offers the native play button.
    void video.play().catch(() => setShowCover(false));
  }

  return (
    <div className="case-player">
      <video
        ref={attach}
        aria-label={label}
        controls={!showCover}
        tabIndex={showCover ? -1 : 0}
        playsInline
        preload="metadata"
        poster="/images/work/dragon-flight.jpg"
        onPlay={() => setShowCover(false)}
        onError={() => setShowCover(false)}
      >
        <source src="/videos/dragon-conquest-web.m4v" type="video/mp4" />
        <track kind="captions" src="/videos/dragon-conquest-captions.vtt" srcLang={locale}
          label={zh ? "中文说明" : "English descriptions"} default />
        {zh ? "当前浏览器不支持视频播放。" : "Your browser does not support video playback."}
      </video>
      {showCover && (
        <button className="case-cover" type="button" aria-label={label} onClick={play}>
          <span aria-hidden="true" />
          <time dateTime="PT1M52S">01:52</time>
        </button>
      )}
    </div>
  );
}
