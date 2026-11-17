import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary'

interface CommonProps {
  children: ReactNode
  variant?: ButtonVariant
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  className?: string
  small?: boolean
}

interface LinkProps extends CommonProps {
  href: string
  download?: boolean | string
  target?: string
  rel?: string
  onClick?: () => void
  'aria-label'?: string
}

interface ActionProps extends CommonProps {
  href?: undefined
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
  disabled?: boolean
  'aria-label'?: string
}

type ButtonProps = LinkProps | ActionProps

export function Button(props: ButtonProps) {
  const {
    children,
    variant = 'primary',
    icon,
    iconPosition = 'right',
    className = '',
    small = false,
  } = props
  const classes = ['btn', `btn--${variant}`, small ? 'btn--small' : '', className]
    .filter(Boolean)
    .join(' ')

  if ('href' in props && props.href) {
    return (
      <a
        href={props.href}
        className={classes}
        download={props.download}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        aria-label={props['aria-label']}
      >
        {icon && iconPosition === 'left' ? icon : null}
        {children}
        {icon && iconPosition === 'right' ? icon : null}
      </a>
    )
  }

  const actionProps = props as ActionProps

  return (
    <button
      type={actionProps.type ?? 'button'}
      className={classes}
      onClick={actionProps.onClick}
      disabled={actionProps.disabled}
      aria-label={actionProps['aria-label']}
    >
      {icon && iconPosition === 'left' ? icon : null}
      {children}
      {icon && iconPosition === 'right' ? icon : null}
    </button>
  )
}
