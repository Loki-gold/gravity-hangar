import { Link as RouterLink } from 'react-router'
import './Link.scss'

const VARIANTS = {
  ember: 'text-ember hover:text-[#ffb27a]',
  ion: 'text-ion hover:text-[#a5f2ff]',
  muted: 'text-mute hover:text-white',
  underline: 'text-slate-200 underline decoration-ion/50 underline-offset-4 hover:text-ion',
}

/**
 * Link — стилизованная ссылка. Внутренние адреса идут через RouterLink.
 */
export default function Link({
  to,
  href,
  children,
  variant = 'ember',
  className = '',
  arrow = false,
  ...rest
}) {
  const classes = [
    'link inline-flex items-center gap-1.5 font-semibold transition',
    VARIANTS[variant] ?? VARIANTS.ember,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {children}
      {arrow && <span aria-hidden="true">→</span>}
    </>
  )

  if (to) {
    return (
      <RouterLink to={to} className={classes} {...rest}>
        {content}
      </RouterLink>
    )
  }

  return (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  )
}
