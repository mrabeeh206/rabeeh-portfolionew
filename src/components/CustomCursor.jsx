import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(max-width: 768px)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    const glow = glowRef.current

    const ringPos = { x: 0, y: 0 }
    const glowPos = { x: 0, y: 0 }

    const move = (e) => {
      gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.05 })
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.3, ease: 'power3.out' })
      gsap.to(glow, { x: e.clientX, y: e.clientY, duration: 0.6, ease: 'power3.out' })
    }

    const handleOver = (e) => {
      if (e.target.closest('[data-hover]')) {
        ring.classList.add('hovered')
      }
    }
    const handleOut = (e) => {
      if (e.target.closest('[data-hover]')) {
        ring.classList.remove('hovered')
      }
    }

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', handleOver)
    document.addEventListener('mouseout', handleOut)

    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', handleOver)
      document.removeEventListener('mouseout', handleOut)
    }
  }, [])

  return (
    <div className="hidden md:block">
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-[420px] h-[420px] rounded-full pointer-events-none z-[1] -translate-x-1/2 -translate-y-1/2 bg-radial-glow blur-3xl"
      />
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </div>
  )
}
