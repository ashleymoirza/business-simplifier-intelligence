'use client'

import { useRef, useState } from 'react'

export function VideoHero() {
  const ref = useRef<HTMLVideoElement>(null)
  const [expanded, setExpanded] = useState(false)

  const toggleFullscreen = async () => {
    const el = ref.current
    if (!el) return
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen()
        setExpanded(true)
      } else {
        await document.exitFullscreen()
        setExpanded(false)
      }
    } catch {
      setExpanded((v) => !v)
    }
  }

  return (
    <div className="group relative w-full overflow-hidden rounded-xl border border-teal-500/40 shadow-[0_0_40px_-10px_rgba(45,212,191,0.5)]">
      <video
        ref={ref}
        autoPlay
        loop
        muted={false}
        controls
        playsInline
        preload="auto"
        poster="/video-poster.jpg"
        className="aspect-video w-full object-cover"
      >
        <source src="/build-demo.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <button
        onClick={toggleFullscreen}
        className="absolute bottom-3 right-3 rounded-lg border border-teal-500/50 bg-slate-950/70 px-3 py-2 font-mono text-xs text-teal-300 backdrop-blur transition hover:bg-teal-500/20"
        aria-label={expanded ? 'Exit fullscreen' : 'Expand video'}
      >
        {expanded ? '⤡ Exit' : '⤢ Expand'}
      </button>
    </div>
  )
}