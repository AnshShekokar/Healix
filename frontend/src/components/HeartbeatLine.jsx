import React, { useEffect, useRef } from 'react'
import { animate } from 'animejs'

/**
 * Custom Anime.js SVG heartbeat pulse line drawing smoothly on mount.
 */
const HeartbeatLine = ({ color = '#E05A47', trackColor = '#E4DDD0', className = '' }) => {
  const pulseRef = useRef(null)

  useEffect(() => {
    const path = pulseRef.current
    if (!path) return
    const length = path.getTotalLength()
    path.style.strokeDasharray = `${length}`
    path.style.strokeDashoffset = `${length}`

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      path.style.strokeDashoffset = '0'
      return
    }

    const anim = animate(path, {
      strokeDashoffset: [length, 0],
      duration: 1800,
      delay: 350,
      easing: 'inOutCubic',
    })
    return () => anim?.revert?.()
  }, [])

  const d = 'M0 24 H135 L152 24 L162 8 L174 40 L186 14 L196 24 H340 L356 24 L366 12 L378 34 L388 24 H600'

  return (
    <svg
      viewBox="0 0 600 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-10 ${className}`}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path d={d} stroke={trackColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path
        ref={pulseRef}
        d={d}
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default HeartbeatLine
