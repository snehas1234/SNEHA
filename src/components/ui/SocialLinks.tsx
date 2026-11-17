import type { SocialLink } from '../../types'

interface SocialLinksProps {
  links: SocialLink[]
  size?: 'sm' | 'md'
  tone?: 'default' | 'inverse'
  className?: string
  label?: string
}

export function SocialLinks({
  links,
  size = 'md',
  tone = 'default',
  className = '',
  label = 'Social links',
}: SocialLinksProps) {
  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`} aria-label={label}>
      {links.map((link) => {
        const Icon = link.icon
        const classes = [
          'social-btn',
          size === 'sm' ? 'social-btn--sm' : '',
          tone === 'inverse' ? 'social-btn--inverse' : '',
        ]
          .filter(Boolean)
          .join(' ')

        if (!link.href) {
          return (
            <li key={link.label}>
              <span
                className={classes}
                role="link"
                aria-disabled="true"
                aria-label={`${link.label} — link coming soon`}
                title={`${link.label} link is not added yet`}
              >
                <Icon size={18} aria-hidden="true" />
              </span>
            </li>
          )
        }

        return (
          <li key={link.label}>
            <a
              href={link.href}
              className={classes}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer noopener' : undefined}
              aria-label={link.label}
              title={link.label}
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
