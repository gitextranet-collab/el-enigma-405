import React, { useEffect, useRef, useState } from 'react'

/**
 * YouTube video background component.
 * Embeds a YouTube video as a full-cover background using the IFrame API.
 * Falls back to a gradient when no videoId is provided.
 */
export default function VideoBackground({ videoId, fallbackGradient = 'from-gray-900 to-black', children, overlay = true, overlayOpacity = 0.5 }) {
  const containerRef = useRef(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    if (!videoId) return

    // Load YouTube IFrame API if not already loaded
    if (!window.YT) {
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      const firstScriptTag = document.getElementsByTagName('script')[0]
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)
    }

    let player

    const onYouTubeReady = () => {
      if (!containerRef.current) return
      const playerDiv = containerRef.current.querySelector('.yt-player')
      if (!playerDiv) return

      player = new window.YT.Player(playerDiv, {
        videoId: videoId,
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          showinfo: 0,
          rel: 0,
          loop: 1,
          playlist: videoId,
          modestbranding: 1,
          playsinline: 1,
          iv_load_policy: 3,
          disablekb: 1,
          fs: 0,
          cc_load_policy: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            event.target.mute()
            event.target.playVideo()
            setIsReady(true)
          },
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.ENDED) {
              event.target.playVideo()
            }
          },
        },
      })
    }

    if (window.YT && window.YT.Player) {
      onYouTubeReady()
    } else {
      window.onYouTubeIframeAPIReady = onYouTubeReady
    }

    return () => {
      if (player && player.destroy) {
        player.destroy()
      }
    }
  }, [videoId])

  if (!videoId) {
    return (
      <div className={`relative bg-gradient-to-br ${fallbackGradient}`}>
        {overlay && (
          <div className="absolute inset-0 bg-black" style={{ opacity: overlayOpacity * 0.5 }} />
        )}
        <div className="relative z-10">
          {children}
        </div>
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      {/* Video container - scaled up to hide YouTube chrome */}
      <div className="absolute inset-0 pointer-events-none" style={{ transform: 'scale(1.3)', transformOrigin: 'center center' }}>
        <div
          className="yt-player absolute inset-0 w-full h-full"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '100vw',
            height: '56.25vw',
            minHeight: '100vh',
            minWidth: '177.78vh',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>

      {/* Gradient fallback visible until video loads */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${fallbackGradient} transition-opacity duration-1000`}
        style={{ opacity: isReady ? 0 : 1 }}
      />

      {/* Dark overlay */}
      {overlay && (
        <div className="absolute inset-0 bg-black z-[1]" style={{ opacity: overlayOpacity }} />
      )}

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
