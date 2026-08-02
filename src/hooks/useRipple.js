import { useEffect } from 'react'

/**
 * Adds a material-style ripple effect to any element with the
 * `.ripple-btn` class, globally, without needing per-button handlers.
 */
export default function useRipple() {
  useEffect(() => {
    const handler = (e) => {
      const btn = e.target.closest('.ripple-btn')
      if (!btn) return

      const rect = btn.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height)
      const ripple = document.createElement('span')
      ripple.className = 'ripple'
      ripple.style.width = ripple.style.height = `${size}px`
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`
      btn.appendChild(ripple)
      setTimeout(() => ripple.remove(), 600)
    }

    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])
}
