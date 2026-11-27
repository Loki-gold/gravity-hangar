import './Title.scss'

const LEVELS = {
  1: 'text-4xl sm:text-5xl lg:text-6xl',
  2: 'text-2xl sm:text-3xl lg:text-4xl',
  3: 'text-xl sm:text-2xl',
  4: 'text-lg sm:text-xl',
  5: 'text-base sm:text-lg',
  6: 'text-sm sm:text-base',
}

/**
 * Title — заголовок с уровнями h1–h6.
 */
export default function Title({ level = 2, children, className = '', as }) {
  const Tag = as ?? `h${level}`
  const classes = [
    'title font-display font-bold leading-[1.08] tracking-tight text-white',
    LEVELS[level] ?? LEVELS[2],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <Tag className={classes}>{children}</Tag>
}
