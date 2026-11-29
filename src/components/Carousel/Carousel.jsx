import { useEffect, useRef, useState } from 'react'
import Button from '../Button/Button.jsx'
import Icon from '../Icon/Icon.jsx'
import Image from '../Image/Image.jsx'
import Text from '../Text/Text.jsx'
import Title from '../Title/Title.jsx'
import { TIER_LABELS } from '../../data/tanks.js'
import './Carousel.scss'

/**
 * Carousel — витрина танков с ручным и автоматическим режимом просмотра.
 * Автопрокрутка останавливается при наведении, фокусе и нажатии «Пауза».
 */
export default function Carousel({ items = [], interval = 5000, className = '' }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const timerRef = useRef(null)
  const count = items.length

  const goTo = (nextIndex) => {
    if (!count) return
    setIndex(((nextIndex % count) + count) % count)
  }

  const next = () => goTo(index + 1)
  const prev = () => goTo(index - 1)

  useEffect(() => {
    if (!playing || hovered || count < 2) return undefined

    timerRef.current = window.setInterval(() => {
      setIndex((current) => (current + 1) % count)
    }, interval)

    return () => window.clearInterval(timerRef.current)
  }, [playing, hovered, count, interval])

  if (!count) return null

  const active = items[index]

  return (
    <div
      className={`carousel relative overflow-hidden rounded-3xl border border-line bg-ink-2 ${className}`.trim()}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') next()
        if (event.key === 'ArrowLeft') prev()
      }}
      tabIndex={0}
      role="region"
      aria-roledescription="карусель"
      aria-label="Витрина танков"
    >
      <div
        className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {items.map((tank, slideIndex) => (
          <div
            key={tank.slug}
            className="carousel__slide relative w-full shrink-0"
            role="group"
            aria-roledescription="слайд"
            aria-label={`${slideIndex + 1} из ${count}: ${tank.name}`}
            aria-hidden={slideIndex !== index}
          >
            <div className="carousel__media">
              <Image
                src={tank.image}
                alt={`${tank.name} — ${tank.role}`}
                className="h-full w-full object-contain drop-shadow-[0_30px_60px_rgba(94,231,255,0.18)]"
                loading="eager"
              />
            </div>

            <div className="carousel__caption">
              <div className="max-w-xl">
                <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-ion">
                  {TIER_LABELS[tank.tier]} уровень · {tank.role}
                </p>
                <Title level={2} className="text-3xl sm:text-4xl">
                  {tank.name}
                </Title>
                <Text variant="muted" className="mt-3 hidden max-w-md sm:block">
                  {tank.tagline}
                </Text>

                <dl className="mt-5 flex flex-wrap gap-5">
                  <div>
                    <dd className="font-display text-xl font-bold text-ember">{tank.damage}</dd>
                    <dt className="text-[0.6rem] uppercase tracking-[0.18em] text-mute">альфа-урон</dt>
                  </div>
                  <div>
                    <dd className="font-display text-xl font-bold text-ion">{tank.pen}</dd>
                    <dt className="text-[0.6rem] uppercase tracking-[0.18em] text-mute">пробитие</dt>
                  </div>
                  <div>
                    <dd className="font-display text-xl font-bold text-acid">{tank.health}</dd>
                    <dt className="text-[0.6rem] uppercase tracking-[0.18em] text-mute">прочность</dt>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button to={`/catalog?q=${encodeURIComponent(tank.name)}`} size="sm">
                    Открыть в танкопедии
                    <Icon name="arrow-right" size={16} />
                  </Button>
                  <Button to="/catalog" variant="ghost" size="sm">
                    Весь каталог
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="carousel__topbar">
        <span className="carousel__counter">
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
        <span className={`carousel__status ${playing && !hovered ? 'is-live' : ''}`}>
          <span className="carousel__dot" aria-hidden="true" />
          {playing ? (hovered ? 'Пауза при наведении' : 'Автопрокрутка') : 'Ручной режим'}
        </span>
      </div>

      <div className="carousel__controls">
        <button type="button" className="carousel__arrow" onClick={prev} aria-label="Предыдущий танк">
          <Icon name="arrow-left" size={20} />
        </button>

        <button
          type="button"
          className="carousel__toggle"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? 'Остановить автопрокрутку' : 'Включить автопрокрутку'}
          aria-pressed={playing}
        >
          <Icon name={playing ? 'pause' : 'play'} size={16} />
          <span>{playing ? 'Пауза' : 'Авто'}</span>
        </button>

        <button type="button" className="carousel__arrow" onClick={next} aria-label="Следующий танк">
          <Icon name="arrow-right" size={20} />
        </button>
      </div>

      <div className="carousel__dots" role="tablist" aria-label="Выбор слайда">
        {items.map((tank, dotIndex) => (
          <button
            key={tank.slug}
            type="button"
            role="tab"
            aria-selected={dotIndex === index}
            aria-label={`Показать ${tank.name}`}
            className={`carousel__dot-button ${dotIndex === index ? 'is-active' : ''}`.trim()}
            onClick={() => goTo(dotIndex)}
          />
        ))}
      </div>
    </div>
  )
}
