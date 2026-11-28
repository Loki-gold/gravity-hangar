import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import Button from '../../components/Button/Button.jsx'
import Card from '../../components/Card/Card.jsx'
import Icon from '../../components/Icon/Icon.jsx'
import Link from '../../components/Link/Link.jsx'
import Section from '../../components/Section/Section.jsx'
import Text from '../../components/Text/Text.jsx'
import Title from '../../components/Title/Title.jsx'
import { CLASSES, NATIONS, TANKS, TIER_LABELS } from '../../data/tanks.js'
import './Catalog.scss'

const SORTS = {
  tier: (a, b) => b.tier - a.tier || b.damage - a.damage,
  damage: (a, b) => b.damage - a.damage,
  dpm: (a, b) => b.dpm - a.dpm,
  health: (a, b) => b.health - a.health,
  name: (a, b) => a.name.localeCompare(b.name, 'ru'),
}

const EMPTY_FILTERS = { q: '', className: '', nation: '', sort: 'tier' }

export default function Catalog() {
  const [searchParams] = useSearchParams()
  const [filters, setFilters] = useState(EMPTY_FILTERS)

  useEffect(() => {
    setFilters({
      q: searchParams.get('q') ?? '',
      className: searchParams.get('class') ?? '',
      nation: searchParams.get('nation') ?? '',
      sort: searchParams.get('sort') ?? 'tier',
    })
  }, [searchParams])

  const update = (key, value) => setFilters((current) => ({ ...current, [key]: value }))

  const filtered = useMemo(() => {
    const query = filters.q.trim().toLowerCase()

    return TANKS.filter((tank) => {
      if (filters.className && tank.className !== filters.className) return false
      if (filters.nation && tank.nation !== filters.nation) return false
      if (!query) return true

      const haystack = [
        tank.name,
        tank.nameEn,
        tank.role,
        tank.tagline,
        tank.description,
        NATIONS[tank.nation]?.label,
        CLASSES[tank.className]?.label,
        ...tank.tags,
        `${tank.tier}`,
        TIER_LABELS[tank.tier],
      ]
        .join(' ')
        .toLowerCase()

      return haystack.includes(query)
    }).sort(SORTS[filters.sort] ?? SORTS.tier)
  }, [filters])

  const classCounts = useMemo(
    () =>
      Object.keys(CLASSES).map((key) => ({
        key,
        label: CLASSES[key].label,
        color: CLASSES[key].color,
        count: TANKS.filter((tank) => tank.className === key).length,
      })),
    [],
  )

  const topAlpha = useMemo(() => [...TANKS].sort((a, b) => b.damage - a.damage).slice(0, 4), [])

  const isFiltered = Boolean(filters.q || filters.className || filters.nation)

  return (
    <>
      <section className="page-head relative overflow-hidden border-b border-line/60">
        <div className="grid-overlay absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <nav aria-label="Хлебные крошки" className="mb-5 flex items-center gap-2 text-xs text-mute">
            <Link to="/" variant="muted">
              Ангар
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-300">Танкопедия</span>
          </nav>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Title level={1}>
                Танко<span className="text-gradient">педия</span>
              </Title>
              <Text variant="lead" className="mt-4 max-w-2xl">
                Тридцать машин Tanks Blitz с ТТХ, классами и ролями. Фильтруй по классу,
                нации и характеристикам — таблица обновляется сразу.
              </Text>
            </div>
            <div className="flex gap-2">
              <span className="stat-pill">
                <strong>{TANKS.length}</strong> машин
              </span>
              <span className="stat-pill">
                <strong>{classCounts.length}</strong> класса
              </span>
              <span className="stat-pill">
                <strong>{Object.keys(NATIONS).length}</strong> наций
              </span>
            </div>
          </div>
        </div>
      </section>

      <Section compact>
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="space-y-5">
            <form
              className="catalog-panel"
              onSubmit={(event) => event.preventDefault()}
              aria-label="Фильтры танкопедии"
            >
              <div className="flex items-center justify-between">
                <h2 className="catalog-panel__title">Фильтры</h2>
                {isFiltered && (
                  <button
                    type="button"
                    className="text-xs font-semibold text-ion hover:text-white"
                    onClick={() => setFilters(EMPTY_FILTERS)}
                  >
                    Сбросить
                  </button>
                )}
              </div>

              <label className="field">
                <span className="field-label">Поиск</span>
                <span className="relative block">
                  <Icon
                    name="search"
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mute"
                  />
                  <input
                    type="search"
                    className="field-input field-input--search"
                    placeholder="ИС-7, СССР, барабан…"
                    value={filters.q}
                    onChange={(event) => update('q', event.target.value)}
                  />
                </span>
              </label>

              <label className="field">
                <span className="field-label">Класс</span>
                <span className="relative block">
                  <select
                    className="field-select"
                    value={filters.className}
                    onChange={(event) => update('className', event.target.value)}
                  >
                    <option value="">Все классы</option>
                    {Object.entries(CLASSES).map(([key, value]) => (
                      <option key={key} value={key}>
                        {value.label}
                      </option>
                    ))}
                  </select>
                  <Icon name="chevron-down" size={16} className="field-chevron" />
                </span>
              </label>

              <label className="field">
                <span className="field-label">Нация</span>
                <span className="relative block">
                  <select
                    className="field-select"
                    value={filters.nation}
                    onChange={(event) => update('nation', event.target.value)}
                  >
                    <option value="">Все нации</option>
                    {Object.entries(NATIONS).map(([key, value]) => (
                      <option key={key} value={key}>
                        {value.label}
                      </option>
                    ))}
                  </select>
                  <Icon name="chevron-down" size={16} className="field-chevron" />
                </span>
              </label>

              <label className="field">
                <span className="field-label">Сортировка</span>
                <span className="relative block">
                  <select
                    className="field-select"
                    value={filters.sort}
                    onChange={(event) => update('sort', event.target.value)}
                  >
                    <option value="tier">По уровню</option>
                    <option value="damage">По альфа-урону</option>
                    <option value="dpm">По DPM</option>
                    <option value="health">По прочности</option>
                    <option value="name">По названию</option>
                  </select>
                  <Icon name="chevron-down" size={16} className="field-chevron" />
                </span>
              </label>
            </form>

            <div className="catalog-panel hidden lg:block">
              <h2 className="catalog-panel__title">Классы в ангаре</h2>
              <ul className="mt-4 space-y-3">
                {classCounts.map((item) => (
                  <li key={item.key}>
                    <button
                      type="button"
                      className="w-full text-left"
                      onClick={() => update('className', filters.className === item.key ? '' : item.key)}
                    >
                      <span className="mb-1 flex items-center justify-between text-xs">
                        <span className="text-slate-300">{item.label}</span>
                        <span className="font-display text-white">{item.count}</span>
                      </span>
                      <span className="catalog-bar block">
                        <span
                          className="catalog-bar__fill"
                          style={{
                            width: `${(item.count / TANKS.length) * 100}%`,
                            background: item.color,
                          }}
                        />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="catalog-panel hidden lg:block">
              <h2 className="catalog-panel__title">Топ по альфе</h2>
              <ol className="mt-4 space-y-3">
                {topAlpha.map((tank, index) => (
                  <li key={tank.slug} className="flex items-center gap-3">
                    <span className="font-display text-xs text-mute">0{index + 1}</span>
                    <span className="min-w-0 flex-1 truncate text-sm text-slate-300">{tank.name}</span>
                    <span className="font-display text-sm font-bold text-ember">{tank.damage}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <Text variant="muted">
                Найдено <strong className="text-white">{filtered.length}</strong> из {TANKS.length} машин
              </Text>
              {isFiltered && (
                <Button variant="ghost" size="sm" onClick={() => setFilters(EMPTY_FILTERS)}>
                  <Icon name="close" size={14} />
                  Очистить фильтры
                </Button>
              )}
            </div>

            {filtered.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((tank) => (
                  <Card
                    key={tank.slug}
                    image={tank.thumb}
                    alt={`${tank.name} — ${tank.role}`}
                    badges={[`${TIER_LABELS[tank.tier]} ур.`, CLASSES[tank.className]?.short]}
                    eyebrow={`${NATIONS[tank.nation]?.label} · ${tank.role}`}
                    title={tank.name}
                    text={tank.tagline}
                    stats={[
                      { value: tank.damage, label: 'альфа' },
                      { value: tank.pen, label: 'пробитие' },
                      { value: tank.health, label: 'прочность' },
                    ]}
                    footer={
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-mute">{tank.caliber} мм орудие</span>
                        <Link to={`/contacts?tank=${tank.slug}`} variant="ion" arrow>
                          Досье
                        </Link>
                      </div>
                    }
                  />
                ))}
              </div>
            ) : (
              <div className="catalog-empty">
                <Icon name="crosshair" size={38} className="text-ion" />
                <Title level={3} className="mt-4">
                  Ничего не найдено
                </Title>
                <Text variant="muted" className="mt-2">
                  Попробуйте другой запрос или сбросьте фильтры — в ангаре точно есть подходящая машина.
                </Text>
                <Button className="mt-5" onClick={() => setFilters(EMPTY_FILTERS)}>
                  Сбросить фильтры
                </Button>
              </div>
            )}
          </div>
        </div>
      </Section>
    </>
  )
}
