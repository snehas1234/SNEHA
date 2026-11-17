import Lenis from 'lenis'
import { useEffect } from 'react'

export function useLenis() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      autoRaf: true,
      anchors: { offset: -80 },
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    return () => lenis.destroy()
  }, [])
}
