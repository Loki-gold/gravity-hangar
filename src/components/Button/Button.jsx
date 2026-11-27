import { Link } from 'react-router'
import './Button.scss'

const VARIANTS = {
  primary:
    'bg-ember text-ink shadow-[0_12px_35px_-14px_rgba(255,138,60,0.9)] hover:bg-[#ffa25f] active:translate-y-px',
  ghost:
    'border border-line bg-white/[0.03] text-slate-100 hover:border-ion/60 hover:bg-ion/10 hover:text-white',
  soft: 'bg-ion/10 text-ion hover:bg-ion/20',
  outline: 'border border-ember/60 text-ember hover:bg-ember/10',
  dark: 'bg-ink-2 text-slate-200 border border-line hover:border-ion/50',
}

const SIZES = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

/**
 * Button — переиспользуемая кнопка.
 * Принимает children, onClick, variant, size, а также to/href для рендера ссылки.
 */
export default function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  type = 'button',
  to,
  href,
  className = '',
  icon = null,
  ...rest
}) {
  const classes = [
    'btn',
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-wide transition duration-200',
    VARIANTS[variant] ?? VARIANTS.primary,
    SIZES[size] ?? SIZES.md,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {children}
        {icon}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} {...rest}>
        {children}
        {icon}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      {children}
      {icon}
    </button>
  )
}
