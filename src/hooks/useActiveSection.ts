import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'

export function useActiveSection(
  sectionIds: string[],
  fallback: string,
  lockedIdRef?: RefObject<string | null>
) {
  const [activeSection, setActiveSection] = useState(fallback)
  const ratiosRef = useRef<Map<string, number>>(new Map())

  useEffect(() => {
    const ratios = ratiosRef.current
    ratios.clear()
    sectionIds.forEach((id) => ratios.set(id, 0))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        })

        if (lockedIdRef?.current) return

        let bestId: string | null = null
        let bestRatio = 0

        sectionIds.forEach((id) => {
          const ratio = ratios.get(id) ?? 0
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        })

        if (bestId !== null && bestRatio > 0) {
          const nextId = bestId
          setActiveSection((previous) => (previous === nextId ? previous : nextId))
        }
      },
      // Top margin accounts for the fixed header height so a section only
      // becomes "active" once its heading is fully visible below the header.
      { root: null, rootMargin: '-80px 0px -60% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    )

    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [sectionIds, fallback, lockedIdRef])

  return { activeSection, setActiveSection }
}
