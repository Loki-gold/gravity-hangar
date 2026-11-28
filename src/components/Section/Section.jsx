import Title from '../Title/Title.jsx'
import Text from '../Text/Text.jsx'
import './Section.scss'

/**
 * Section — обёртка для смыслового блока с заголовком.
 */
export default function Section({
  id,
  index,
  title,
  description,
  action,
  children,
  className = '',
  compact = false,
}) {
  return (
    <section id={id} className={`section ${compact ? 'section--compact' : ''} ${className}`.trim()}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {(title || description || action) && (
          <div className="section__head flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl">
              {index && <p className="section__index">{index}</p>}
              {title && <Title level={2}>{title}</Title>}
              {description && (
                <Text variant="muted" className="mt-3">
                  {description}
                </Text>
              )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </div>
        )}
        <div className={title || description ? 'mt-9 sm:mt-11' : ''}>{children}</div>
      </div>
    </section>
  )
}
