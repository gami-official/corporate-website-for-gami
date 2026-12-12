
"use client"

import { useState } from "react"
import { IMAGES } from "@/lib/images"

export function HeroVideoSlider() {
  const [videoError, setVideoError] = useState(false)

  return (
    <section
      className="hero-full relative h-[calc(100vh-57px)] min-h-[60vh] max-h-[80vh] w-full max-w-full overflow-hidden sm:max-h-none"
      aria-label="株式会社GAMIの物流サービス紹介動画"
    >
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">

        {videoError ? (
          <img
            src={IMAGES.heroLogistics || IMAGES.placeholder}
            alt="株式会社GAMIの物流サービス"
            className="h-full w-full max-h-full max-w-full object-cover object-center"
            fetchPriority="high"
          />
        ) : (
          <video
            className="h-full w-full max-h-full max-w-full object-cover object-center"
            src="/video/hero-logistics.mp4"
            poster={IMAGES.heroLogistics}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedMetadata={(e) => {
              const video = e.currentTarget

              if (video.duration > 3) {
                video.currentTime = 3
              }
            }}
            onTimeUpdate={(e) => {
              const video = e.currentTarget

              if (
                Number.isFinite(video.duration) &&
                video.duration > 5 &&
                video.currentTime >= video.duration - 0.5
              ) {
                video.currentTime = Math.max(
                  3,
                  video.duration - 2
                )
              }
            }}
            onEnded={(e) => {
              const video = e.currentTarget

              if (Number.isFinite(video.duration)) {
                video.currentTime =
                  video.duration > 5
                    ? Math.max(3, video.duration - 2)
                    : 0

                void video.play().catch(() => {})
              }
            }}
            onError={() => {
              setVideoError(true)
            }}
          />
        )}

      </div>

      {/* Existing video overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-black/20"
        aria-hidden="true"
      />

      {/* Existing scroll indicator */}
      <div
        className="pointer-events-none absolute bottom-20 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-white/50"
        aria-hidden="true"
      >
        <span className="text-[10px] tracking-[0.2em]">
          スクロール
        </span>

        <div className="h-6 w-px bg-white/30" />
      </div>

    </section>
  )
}
