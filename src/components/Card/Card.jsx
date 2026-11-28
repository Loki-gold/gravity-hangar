import { Link } from 'react-router'
import Image from '../Image/Image.jsx'
import Title from '../Title/Title.jsx'
import Text from '../Text/Text.jsx'
import './Card.scss'

/**
 * Card — карточка с изображением, заголовком и текстом.
 * Используется для танков, классов техники и информационных блоков.
 *
 * @param {string} image — путь к изображению
 * @param {string} alt — альтернативный текст
 * @param {string} title — заголовок
 * @param {string} text — описание
 * @param {string} to — внутренняя ссылка (необязательно)
 * @param {Array<{value: string|number, label: string}>} stats — мини-статистика
 * @param {string[]} badges — теги
 */
export default function Card({
  image,
  alt,
  title,
  text,
  eyebrow,
  to,
  stats = [],
  badges = [],
  footer,
  className = '',
  imageClassName = '',
  children,
}) {
  return (
    <article className={`card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel/70 ${className}`.trim()}>
      <span className="card__corner" aria-hidden="true" />

      {image && (
        <div className="relative aspect-[4/3] overflow-hidden border-b border-line/70 bg-[radial-gradient(circle_at_50%_45%,rgba(94,231,255,0.14),transparent_62%)]">
          <Image
            src={image}
            alt={alt ?? title}
            className={`h-full w-full object-contain p-3 transition duration-500 group-hover:scale-[1.06] ${imageClassName}`.trim()}
          />
          {badges.length > 0 && (
            <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
              {badges.map((badge) => (
                <span key={badge} className="card__badge">
                  {badge}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {eyebrow && <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-ion">{eyebrow}</p>}

        {title && (
          <Title level={3} className="text-[1.05rem] sm:text-lg">
            {to ? (
              <Link to={to} className="transition hover:text-ember">
                {title}
              </Link>
            ) : (
              title
            )}
          </Title>
        )}

        {text && (
          <Text variant="muted" className="mt-2 line-clamp-3">
            {text}
          </Text>
        )}

        {stats.length > 0 && (
          <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-line/70 pt-3">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <strong className="block font-display text-sm text-white">{stat.value}</strong>
                  <span className="text-[0.6rem] uppercase tracking-wide text-mute">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        )}

        {children}

        {footer && <div className="mt-auto pt-4">{footer}</div>}
      </div>
    </article>
  )
}
