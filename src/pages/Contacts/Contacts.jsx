import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import Avatar from '../../components/Avatar/Avatar.jsx'
import Button from '../../components/Button/Button.jsx'
import Icon from '../../components/Icon/Icon.jsx'
import Link from '../../components/Link/Link.jsx'
import Section from '../../components/Section/Section.jsx'
import Text from '../../components/Text/Text.jsx'
import Title from '../../components/Title/Title.jsx'
import Tooltip from '../../components/Tooltip/Tooltip.jsx'
import { getTank } from '../../data/tanks.js'
import './Contacts.scss'

const INITIAL_FORM = {
  name: '',
  email: '',
  topic: 'dossier',
  message: '',
  agree: false,
}

const CONTACTS = [
  { icon: 'mail', label: 'Почта', value: 'hangar@example.com', href: 'mailto:hangar@example.com' },
  { icon: 'telegram', label: 'Telegram', value: '@gravity_hangar', href: 'https://t.me' },
  { icon: 'phone', label: 'Телефон', value: '+7 (900) 000-00-00', href: 'tel:+79000000000' },
  { icon: 'map-pin', label: 'Ангар', value: 'Москва, ул. Танковая, 7', href: null },
]

export default function Contacts() {
  const [searchParams] = useSearchParams()
  const [form, setForm] = useState(INITIAL_FORM)
  const [sent, setSent] = useState(false)

  const tankSlug = searchParams.get('tank')
  const tank = tankSlug ? getTank(tankSlug) : null

  useEffect(() => {
    if (!tank) return
    setForm((current) => ({
      ...current,
      topic: 'dossier',
      message: `Здравствуйте! Интересует боевое досье на ${tank.name} (${tank.role}). Пришлите, пожалуйста, подробные ТТХ.`,
    }))
    setSent(false)
  }, [tank])

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <>
      <section className="page-head relative overflow-hidden border-b border-line/60">
        <div className="grid-overlay absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <nav aria-label="Хлебные крошки" className="mb-5 flex items-center gap-2 text-xs text-mute">
            <Link to="/" variant="muted">Ангар</Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-300">Контакты</span>
          </nav>

          <Title level={1}>
            Связаться с <span className="text-gradient">ангаром</span>
          </Title>
          <Text variant="lead" className="mt-4 max-w-2xl">
            Нашли ошибку в ТТХ, хотите предложить гайд или просто поблагодарить команду?
            Напишите — отвечаем в течение рабочего дня.
          </Text>
        </div>
      </section>

      <Section compact>
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.8fr]">
          <div className="contact-form-panel">
            {sent ? (
              <div className="contact-success" role="status" aria-live="polite">
                <span className="contact-success__icon">
                  <Icon name="check" size={28} />
                </span>
                <Title level={2} className="mt-5">
                  Сообщение отправлено
                </Title>
                <Text variant="muted" className="mt-3 max-w-md">
                  Спасибо, {form.name || 'друг'}! Мы получили заявку по теме
                  «{form.topic === 'dossier' ? 'досье на танк' : form.topic === 'guide' ? 'гайд' : 'другое'}»
                  и ответим на {form.email || 'указанную почту'}.
                </Text>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button
                    onClick={() => {
                      setSent(false)
                      setForm(INITIAL_FORM)
                    }}
                  >
                    Отправить ещё
                  </Button>
                  <Button to="/catalog" variant="ghost">
                    Вернуться в каталог
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-white">Форма обратной связи</h2>
                    <Text variant="muted" className="mt-1">
                      Поля со звёздочкой обязательны.
                    </Text>
                  </div>
                  <span className="hidden rounded-full border border-ion/25 bg-ion/10 px-3 py-1 text-[0.62rem] uppercase tracking-[0.16em] text-ion sm:inline-flex">
                    Ответ до 24 ч
                  </span>
                </div>

                {tank && (
                  <div className="mt-5 flex items-center gap-3 rounded-xl border border-ember/30 bg-ember/5 p-3">
                    <img src={tank.thumb} alt={tank.name} className="h-12 w-12 rounded-lg object-contain" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">{tank.name}</p>
                      <p className="text-xs text-mute">Тема заявки подставлена из каталога</p>
                    </div>
                  </div>
                )}

                <form className="mt-6 grid gap-4" onSubmit={handleSubmit} noValidate={false}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="field">
                      <span className="field-label">
                        Имя <span className="text-ember">*</span>
                      </span>
                      <input
                        className="field-input"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={(event) => update('name', event.target.value)}
                        placeholder="Как к вам обращаться"
                        required
                        minLength={2}
                      />
                    </label>

                    <label className="field">
                      <span className="field-label">
                        Email <span className="text-ember">*</span>
                      </span>
                      <input
                        className="field-input"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={(event) => update('email', event.target.value)}
                        placeholder="you@example.com"
                        required
                      />
                    </label>
                  </div>

                  <label className="field">
                    <span className="field-label">Тема</span>
                    <span className="relative block">
                      <select
                        className="field-select"
                        name="topic"
                        value={form.topic}
                        onChange={(event) => update('topic', event.target.value)}
                      >
                        <option value="dossier">Досье на танк</option>
                        <option value="guide">Предложить гайд</option>
                        <option value="bug">Ошибка на сайте</option>
                        <option value="other">Другое</option>
                      </select>
                      <Icon name="chevron-down" size={16} className="field-chevron" />
                    </span>
                  </label>

                  <label className="field">
                    <span className="field-label">
                      Сообщение <span className="text-ember">*</span>
                    </span>
                    <textarea
                      className="field-textarea"
                      name="message"
                      rows={6}
                      value={form.message}
                      onChange={(event) => update('message', event.target.value)}
                      placeholder="Расскажите, что хотите изменить или уточнить…"
                      required
                      minLength={10}
                    />
                  </label>

                  <label className="flex cursor-pointer items-start gap-3 text-xs text-mute">
                    <input
                      type="checkbox"
                      name="agree"
                      checked={form.agree}
                      onChange={(event) => update('agree', event.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-line bg-ink accent-[#ff8a3c]"
                      required
                    />
                    <span>
                      Согласен с обработкой данных. Это учебный проект — письма никуда не
                      отправляются, а форма показывает локальное состояние успеха.
                    </span>
                  </label>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button type="submit" size="lg">
                      Отправить сообщение
                      <Icon name="arrow-right" size={16} />
                    </Button>
                    <Tooltip label="Форма работает без бэкенда: данные остаются в браузере" side="top">
                      <span className="cursor-help text-xs text-mute underline decoration-dotted">
                        Как это работает?
                      </span>
                    </Tooltip>
                  </div>
                </form>
              </>
            )}
          </div>

          <aside className="space-y-5">
            <div className="contact-info">
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white">
                Контакты команды
              </h2>
              <ul className="mt-4 space-y-3">
                {CONTACTS.map((contact) => {
                  const content = (
                    <>
                      <span className="contact-info__icon">
                        <Icon name={contact.icon} size={17} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.6rem] uppercase tracking-[0.16em] text-mute">
                          {contact.label}
                        </span>
                        <span className="block truncate text-sm text-slate-200">{contact.value}</span>
                      </span>
                    </>
                  )

                  return (
                    <li key={contact.label}>
                      {contact.href ? (
                        <a
                          href={contact.href}
                          className="contact-info__row"
                          target={contact.href.startsWith('http') ? '_blank' : undefined}
                          rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="contact-info__row">{content}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="contact-info">
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white">
                Ваш менеджер
              </h2>
              <div className="mt-4 flex items-center gap-3">
                <Avatar name="Мария Северова" size="lg" />
                <div>
                  <p className="font-semibold text-white">Мария Северова</p>
                  <p className="text-xs text-mute">Комьюнити-менеджер</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[0.65rem] text-acid">
                    <span className="h-1.5 w-1.5 rounded-full bg-acid" />
                    онлайн
                  </p>
                </div>
              </div>
              <p className="mt-4 border-t border-line/70 pt-3 text-xs leading-relaxed text-mute">
                Пн–Пт: 10:00–19:00 МСК. В выходные отвечаем медленнее, но обязательно отвечаем.
              </p>
            </div>

            <div className="contact-info contact-info--accent">
              <Icon name="shield" size={22} className="text-ember" />
              <p className="mt-3 text-sm font-semibold text-white">Не связаны с Lesta Games</p>
              <p className="mt-2 text-xs leading-relaxed text-mute">
                Это фанатский учебный проект. По вопросам правообладания пишите на почту —
                мы оперативно отреагируем.
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  )
}
