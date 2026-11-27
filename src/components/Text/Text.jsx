import './Text.scss'

const VARIANTS = {
  body: 'text-[0.95rem] leading-relaxed text-slate-300',
  lead: 'text-base sm:text-lg leading-relaxed text-slate-300',
  muted: 'text-sm leading-relaxed text-mute',
  small: 'text-xs leading-relaxed text-mute',
  eyebrow:
    'text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-ion',
}

/**
 * Text — параграф/текст с вариантами оформления.
 */
export default function Text({ as: Tag = 'p', variant = 'body', children, className = '', ...rest }) {
  const classes = ['text-block', VARIANTS[variant] ?? VARIANTS.body, className].filter(Boolean).join(' ')
  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  )
}
