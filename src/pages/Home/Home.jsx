import { useState } from 'react'
import { useNavigate } from 'react-router'
import Button from '../../components/Button/Button.jsx'
import Card from '../../components/Card/Card.jsx'
import Carousel from '../../components/Carousel/Carousel.jsx'
import Icon from '../../components/Icon/Icon.jsx'
import Image from '../../components/Image/Image.jsx'
import Section from '../../components/Section/Section.jsx'
import Text from '../../components/Text/Text.jsx'
import Title from '../../components/Title/Title.jsx'
import { CLASSES, TANKS, TIER_LABELS } from '../../data/tanks.js'
import { asset } from '../../utils/asset.js'
import './Home.scss'

const CLASS_CARDS = [
  {
    key: 'HEAVY',
    title: 'Тяжёлые танки',
    glyph: 'ТТ',
    image: asset('/assets/tanks/is-7.webp'),
    alt: 'Тяжёлый танк ИС-7',
    text: 'Держат направление, продавливают фланг и не боятся смотреть в лицо врагу.',
    color: '#ff8a3c',
  },
  {
    key: 'MEDIUM',
    title: 'Средние танки',
    glyph: 'СТ',
    image: asset('/assets/tanks/t-62a.webp'),
    alt: 'Средний танк Т-62А',
    text: 'Универсалы войны: манёвр, поддержка, фланговые удары и контроль карты.',
    color: '#5ee7ff',
  },
  {
    key: 'LIGHT',
    title: 'Лёгкие танки',
    glyph: 'ЛТ',
    image: asset('/assets/tanks/sheridan.webp'),
    alt: 'Лёгкий танк Sheridan',
    text: 'Разведка, скорость и дерзкие рейды в тыл. Главное — вовремя уйти.',
    color: '#7cf7b1',
  },
  {
    key: 'TANK_DESTROYER',
    title: 'ПТ-САУ',
    glyph: 'ПТ',
    image: asset('/assets/tanks/fv215b-183.webp'),
    alt: 'ПТ-САУ FV215b 183',
    text: 'Засада, огромная альфа и один шанс, который нельзя упустить.',
    color: '#b69cff',
  },
]

const QUICK_SEARCH = ['ИС-7', 'ТТ', 'СССР', 'Барабан', 'X']

export default function Home() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const featured = TANKS.filter((tank) => tank.featured)
  const showcase = featured.length >= 5 ? featured.slice(0, 6) : TANKS.slice(0, 6)

  const submitSearch = (value) => {
    const search = value.trim()
    if (!search) {
      navigate('/catalog')
      return
    }
    navigate(`/catalog?q=${encodeURIComponent(search)}`)
  }

  return (
    <>
      <section className="hero relative overflow-hidden border-b border-line/60">
        <div className="hero__glow hero__glow--ember" aria-hidden="true" />
        <div className="hero__glow hero__glow--ion" aria-hidden="true" />
        <div className="grid-overlay absolute inset-0 opacity-50" aria-hidden="true" />

        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-20">
          <div>
            <Text variant="eyebrow">Lesta Games · Tanks Blitz · патч 26.11</Text>
            <Title level={1} className="mt-4">
              Гравитационный <span className="text-gradient">ангар</span>
            </Title>
            <Text variant="lead" className="mt-5 max-w-xl">
              Тридцать легендарных машин Tanks Blitz в одной танкопедии: ТТХ, классы,
              роли и боевые досье. Выбирай технику под свой стиль игры и собирай ангар.
            </Text>

            <form
              className="mt-7 flex max-w-xl flex-col gap-2 sm:flex-row"
              role="search"
              onSubmit={(event) => {
                event.preventDefault()
                submitSearch(query)
              }}
            >
              <label htmlFor="hero-search" className="sr-only">
                Поиск по танкопедии
              </label>
              <div className="relative flex-1">
                <Icon
                  name="search"
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mute"
                />
                <input
                  id="hero-search"
                  name="q"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="ИС-7, Бабаха, барабан, 183 мм…"
                  autoComplete="off"
                  className="field-input field-input--search"
                />
              </div>
              <Button type="submit" size="md" className="sm:px-7">
                Найти
                <Icon name="arrow-right" size={16} />
              </Button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-mute">
              <span>Попробуйте:</span>
              {QUICK_SEARCH.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="hero__chip"
                  onClick={() => {
                    setQuery(tag)
                    submitSearch(tag)
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>

            <dl className="mt-9 grid max-w-lg grid-cols-3 gap-3">
              {[
                { value: '705', label: 'танков в коллекции' },
                { value: String(TANKS.length), label: 'в витрине' },
                { value: '183', label: 'мм макс. калибр' },
              ].map((stat) => (
                <div key={stat.label} className="hero__stat">
                  <dd className="font-display text-2xl font-bold text-white">{stat.value}</dd>
                  <dt className="mt-1 text-[0.62rem] uppercase tracking-[0.14em] text-mute">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <aside className="hero__stage" aria-label="Танк недели — ИС-7">
            <div className="hero__stage-head">
              <span className="text-[0.62rem] uppercase tracking-[0.24em] text-ion">Танк недели · онлайн</span>
              <span className="hero__badge">X уровень</span>
            </div>

            <div className="hero__reticle" aria-hidden="true" />
            <Image
              src={asset('/assets/tanks/is-7.webp')}
              alt="Тяжёлый танк ИС-7 в гравитационном ангаре"
              className="hero__image animate-float"
              loading="eager"
            />

            <div className="hero__float hero__float--alpha">
              <strong>460</strong>
              <span>альфа-урон</span>
            </div>
            <div className="hero__float hero__float--dpm">
              <strong>2226</strong>
              <span>урон в минуту</span>
            </div>
            <div className="hero__float hero__float--armor">
              <strong>240</strong>
              <span>лоб башни</span>
            </div>

            <div className="hero__stage-foot">
              <div>
                <strong className="font-display text-lg text-white">ИС-7</strong>
                <p className="text-xs text-mute">Тяжёлый танк · СССР</p>
              </div>
              <div className="flex gap-1.5">
                <span className="hero__badge">Прорыв</span>
                <span className="hero__badge hero__badge--ember">Мета</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Section
        index="// 01 · витрина ангара"
        title="Танки, которые решают"
        description="Ручной и автоматический режим просмотра. Листай стрелками, выбирай точкой или доверься автопрокрутке."
        action={<Button to="/catalog" variant="ghost" size="sm">Вся коллекция</Button>}
      >
        <Carousel items={showcase} />
      </Section>

      <Section
        index="// 02 · выбор класса"
        title="Четыре стиля игры"
        description="От броневых стен до стеклянных снайперов. Найди свою роль и посмотри, кто её представляет в ангаре."
        action={<Button to="/catalog" variant="ghost" size="sm">Открыть танкопедию</Button>}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLASS_CARDS.map((item) => {
            const count = TANKS.filter((tank) => tank.className === item.key).length
            return (
              <Card
                key={item.key}
                image={item.image}
                alt={item.alt}
                eyebrow={`${item.glyph} · ${CLASSES[item.key]?.short ?? ''}`}
                title={item.title}
                text={item.text}
                to={`/catalog?class=${item.key}`}
                className="class-card"
                footer={
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-mute">{count} машин в витрине</span>
                    <span className="text-sm font-semibold" style={{ color: item.color }}>
                      Смотреть →
                    </span>
                  </div>
                }
              />
            )
          })}
        </div>
      </Section>

      <Section
        index="// 03 · мета патча"
        title="Избранная техника"
        description="Машины, вокруг которых крутится мета. Нажми на название, чтобы найти танк в каталоге."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {showcase.slice(0, 6).map((tank) => (
            <Card
              key={tank.slug}
              image={tank.thumb}
              alt={`${tank.name} — ${tank.role}`}
              eyebrow={`${TIER_LABELS[tank.tier]} · ${tank.role}`}
              title={tank.name}
              text={tank.tagline}
              to={`/catalog?q=${encodeURIComponent(tank.name)}`}
              badges={tank.tags.slice(0, 2)}
              stats={[
                { value: tank.damage, label: 'альфа' },
                { value: tank.pen, label: 'пробитие' },
                { value: tank.health, label: 'прочность' },
              ]}
            />
          ))}
        </div>
      </Section>

      <Section compact>
        <div className="cta-panel relative overflow-hidden rounded-3xl border border-line p-6 sm:p-10 lg:p-12">
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <Text variant="eyebrow">Внешние гайды · проверено вручную</Text>
              <Title level={2} className="mt-3">
                Хочешь играть сильнее?
              </Title>
              <Text variant="muted" className="mt-3">
                Собрали материалы по классам, броне и прицеливанию. Без пересказов и воды —
                только проверенные авторы.
              </Text>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/about#guides">
                Открыть гайды
                <Icon name="arrow-right" size={16} />
              </Button>
              <Button to="/catalog" variant="ghost">
                Смотреть каталог
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
