import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds: string[], fallback: string) {
  const [activeSection, setActiveSection] = useState(fallback)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let current = fallback
        let bestRatio = 0

        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio
            current = entry.target.id
          }
        })

        setActiveSection((previous) => (previous === current ? previous : current))
      },
      // Top margin accounts for the fixed header height so a section only
      // becomes "active" once its heading is fully visible below the header.
      { root: null, rootMargin: '-80px 0% -60% 0%', threshold: 0 }
    )

    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [sectionIds, fallback])

  return { activeSection, setActiveSection }
}
