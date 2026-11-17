import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

interface TypewriterProps {
  roles: string[]
  className?: string
}

export function Typewriter({ roles, className = '' }: TypewriterProps) {
  const shouldReduceMotion = useReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const displayedText = shouldReduceMotion ? (roles[0] ?? '') : text

  useEffect(() => {
    if (shouldReduceMotion || roles.length === 0) return

    const currentRole = roles[roleIndex] ?? ''

    if (!isDeleting && text === currentRole) {
      const pause = window.setTimeout(() => setIsDeleting(true), 2200)
      return () => window.clearTimeout(pause)
    }

    if (isDeleting && text === '') {
      const pause = window.setTimeout(() => {
        setIsDeleting(false)
        setRoleIndex((index) => (index + 1) % roles.length)
      }, 140)
      return () => window.clearTimeout(pause)
    }

    const delay = isDeleting ? 38 : 82
    const timer = window.setTimeout(() => {
      setText(currentRole.slice(0, text.length + (isDeleting ? -1 : 1)))
    }, delay)

    return () => window.clearTimeout(timer)
  }, [isDeleting, roleIndex, roles, shouldReduceMotion, text])

  return (
    <span className={className}>
      <span aria-hidden="true" data-typewriter>
        {displayedText}
        {!shouldReduceMotion ? <span className="typewriter-caret" /> : null}
      </span>
      <span className="sr-only">{roles[0] ?? ''}</span>
    </span>
  )
}
