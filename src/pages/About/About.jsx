import Avatar from '../../components/Avatar/Avatar.jsx'
import Button from '../../components/Button/Button.jsx'
import Card from '../../components/Card/Card.jsx'
import Icon from '../../components/Icon/Icon.jsx'
import Link from '../../components/Link/Link.jsx'
import Section from '../../components/Section/Section.jsx'
import Text from '../../components/Text/Text.jsx'
import Title from '../../components/Title/Title.jsx'
import Tooltip from '../../components/Tooltip/Tooltip.jsx'
import './About.scss'
import { asset } from '../../utils/asset.js'

const GUIDES = [
  {
    key: 'heavy',
    title: 'Тяжёлые танки: как держать фланг',
    text: 'Углы, ромбование и работа с бронёй. Разбираем, когда продавливать направление, а когда отступать.',
    image: asset('/assets/tanks/is-4.webp'),
    badge: 'ТТ',
    time: '8 мин',
  },
  {
    key: 'medium',
    title: 'Средние танки: карта и темп',
    text: 'Фланговые удары, контроль высот и своевременный размен. Учимся играть от мобильности, а не от брони.',
    image: asset('/assets/tanks/leopard-1.webp'),
    badge: 'СТ',
    time: '11 мин',
  },
  {
    key: 'td',
    title: 'ПТ-САУ: позиция и первый выстрел',
    text: 'Как выбрать точку, не выдать себя и реализовать альфу. Спойлер: стоять весь бой в кустах — плохая идея.',
    image: asset('/assets/tanks/grille-15.webp'),
    badge: 'ПТ',
    time: '7 мин',
  },
]

const TEAM = [
  { name: 'Алексей Локтионов', role: 'Frontend · React', initials: 'АЛ' },
  { name: 'Мария Северова', role: 'UI/UX · Tailwind', initials: 'МС' },
  { name: 'Игорь Танков', role: 'Контент · ТТХ', initials: 'ИТ' },
]

const FAQ = [
  {
    q: 'Откуда взяты характеристики танков?',
    a: 'Из открытых источников и учебного набора данных Tanks Blitz. Значения округлены и используются только в демонстрационных целях.',
  },
  {
    q: 'Почему в витрине только 30 машин?',
    a: 'В полной коллекции 705 танков, но для лабораторной работы мы взяли 30 высокодетализированных рендеров, чтобы показать карточки, карусель и фильтры.',
  },
  {
    q: 'Какие технологии использованы?',
    a: 'React 19, Vite, React Router, Tailwind CSS 4 и SASS. Tailwind отвечает за адаптивную сетку и утилиты, SASS — за анимации, свечения и компонентные стили.',
  },
  {
    q: 'Это официальный сайт Lesta Games?',
    a: 'Нет. Это фанатский учебный проект. Tanks Blitz и названия техники принадлежат правообладателям.',
  },
]

export default function About() {
  return (
    <>
      <section className="page-head relative overflow-hidden border-b border-line/60">
        <div className="grid-overlay absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <nav aria-label="Хлебные крошки" className="mb-5 flex items-center gap-2 text-xs text-mute">
            <Link to="/" variant="muted">Ангар</Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-300">О проекте</span>
          </nav>

          <Title level={1}>
            Ангар, собранный <span className="text-gradient">вручную</span>
          </Title>
          <Text variant="lead" className="mt-4 max-w-2xl">
            Gravity Hangar — учебный портал по Tanks Blitz. Здесь живут карточки техники,
            карусель недели, фильтры и гайды. Всё сделано на React, Tailwind CSS и SASS.
          </Text>
        </div>
      </section>

      <Section index="// 01 · история" title="Как появился проект">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
          <article className="prose-panel">
            <Text variant="lead">
              Проект вырос из простой идеи: собрать танки Tanks Blitz в одном месте так,
              чтобы по ним было удобно ориентироваться новичку. Сначала это был статичный
              HTML-макет, затем — версия на SASS, а теперь полноценное SPA на React.
            </Text>
            <Text className="mt-4">
              Мы сознательно оставили в витрине только 30 машин: этого достаточно, чтобы
              показать карточки, карусель, фильтры и адаптивную сетку, но не превращать
              страницу в бесконечную таблицу. Полная коллекция — 705 танков — упоминается
              как метрика проекта.
            </Text>
            <Text className="mt-4">
              Отдельная гордость — визуальный язык: неоновые акценты, сетка ангара,
              «гравитационные пузыри» и спокойная типографика. Всё это работает на
              <Tooltip label="Alpha damage — разовый урон одного выстрела" side="top">
                <span className="mx-1 cursor-help border-b border-dashed border-ion/60 text-ion">альфу</span>
              </Tooltip>
              и не отвлекает от характеристик.
            </Text>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { icon: 'layers', value: '3', label: 'лабы в одной' },
                { icon: 'target', value: '30', label: 'танков в витрине' },
                { icon: 'spark', value: '4', label: 'страницы SPA' },
              ].map((item) => (
                <div key={item.label} className="fact-tile">
                  <Icon name={item.icon} size={18} className="text-ion" />
                  <strong className="font-display text-xl text-white">{item.value}</strong>
                  <span className="text-[0.62rem] uppercase tracking-[0.14em] text-mute">{item.label}</span>
                </div>
              ))}
            </div>
          </article>

          <aside className="prose-panel prose-panel--accent">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white">Досье проекта</h2>
            <dl className="mt-4 grid gap-3 text-sm">
              {[
                ['Стек', 'React · Tailwind · SASS'],
                ['Роутинг', 'React Router 7'],
                ['Сборка', 'Vite 7'],
                ['Данные', '30 танков, 8 наций'],
                ['Формат', 'SPA, 4 страницы + 404'],
              ].map(([key, value]) => (
                <div key={key} className="flex items-start justify-between gap-3 border-b border-line/70 pb-2">
                  <dt className="text-mute">{key}</dt>
                  <dd className="text-right text-slate-200">{value}</dd>
                </div>
              ))}
            </dl>
            <Button to="/contacts" variant="ghost" size="sm" className="mt-5 w-full">
              Написать команде
              <Icon name="arrow-right" size={15} />
            </Button>
          </aside>
        </div>
      </Section>

      <Section
        id="guides"
        index="// 02 · гайды"
        title="Гайды по классам"
        description="Три коротких материала, с которых удобно начать. Каждый — про свою роль в бою."
        action={<Button to="/catalog" variant="ghost" size="sm">Подобрать танк</Button>}
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((guide) => (
            <Card
              key={guide.key}
              image={guide.image}
              alt={guide.title}
              eyebrow={`Гайд · ${guide.badge} · ${guide.time}`}
              title={guide.title}
              text={guide.text}
              footer={
                <div className="flex items-center justify-between">
                  <span className="text-xs text-mute">Уровень: базовый</span>
                  <Link to="/contacts" variant="ion" arrow>
                    Запросить
                  </Link>
                </div>
              }
            />
          ))}
        </div>
      </Section>

      <Section index="// 03 · команда" title="Кто собирает ангар">
        <div className="grid gap-4 sm:grid-cols-3">
          {TEAM.map((member) => (
            <article key={member.name} className="team-card">
              <Avatar name={member.name} size="lg" />
              <div>
                <h3 className="font-display text-base font-bold text-white">{member.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-ion">{member.role}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section index="// 04 · вопросы" title="Частые вопросы" compact>
        <div className="grid gap-3 lg:grid-cols-2">
          {FAQ.map((item) => (
            <details key={item.q} className="faq">
              <summary className="faq__summary">
                <span>{item.q}</span>
                <Icon name="chevron-down" size={18} className="faq__chevron" />
              </summary>
              <p className="faq__answer">{item.a}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  )
}
