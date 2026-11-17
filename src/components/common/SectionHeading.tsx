import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: string
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`mx-auto max-w-2xl text-center ${className}`}>
      {eyebrow ? (
        <p className="eyebrow justify-center">
          <span className="eyebrow-line" aria-hidden="true" />
          {eyebrow}
          <span className="eyebrow-line" aria-hidden="true" />
        </p>
      ) : null}
      <h2 className="section-title mt-5">{title}</h2>
      {description ? <p className="section-intro mx-auto">{description}</p> : null}
    </div>
  )
}
