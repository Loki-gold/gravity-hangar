import Icon from '../Icon/Icon.jsx'
import Logo from '../Logo/Logo.jsx'
import Menu from '../Menu/Menu.jsx'
import Text from '../Text/Text.jsx'
import Link from '../Link/Link.jsx'
import { CLASS_MENU, FOOTER_MENU } from '../../data/navigation.js'
import './Footer.scss'

const SOCIALS = [
  { icon: 'telegram', label: 'Telegram', href: 'https://t.me' },
  { icon: 'discord', label: 'Discord', href: 'https://discord.com' },
  { icon: 'youtube', label: 'YouTube', href: 'https://youtube.com' },
]

/**
 * Footer — подвал сайта: копирайт, меню, классы техники и соцсети.
 */
export default function Footer() {
  return (
    <footer className="footer border-t border-line bg-ink-2">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr]">
          <div>
            <Logo />
            <Text variant="muted" className="mt-4 max-w-sm">
              Фанатский ангар техники Tanks Blitz. Тридцать машин, честные ТТХ из открытых
              данных и интерфейс, собранный на React, Tailwind CSS и SASS.
            </Text>

            <div className="mt-5 flex flex-wrap gap-2">
              {['React', 'Tailwind CSS', 'SASS', 'React Router'].map((tag) => (
                <span key={tag} className="footer__tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <nav aria-label="Навигация в подвале">
            <h2 className="footer__title">Разделы</h2>
            <Menu items={FOOTER_MENU} variant="footer" />
          </nav>

          <nav aria-label="Классы техники">
            <h2 className="footer__title">Классы</h2>
            <ul className="grid gap-2.5">
              {CLASS_MENU.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} variant="muted">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-11 flex flex-col gap-5 border-t border-line/80 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <Text variant="small" className="max-w-2xl">
            © 2026 Gravity Hangar. Учебный проект по React, Tailwind CSS и React Router.
            Не связан с Lesta Games: Tanks Blitz и названия техники принадлежат правообладателям.
          </Text>

          <div className="flex items-center gap-3">
            <span className="footer__meta">705 танков</span>
            <span className="footer__meta">30 в витрине</span>
            <div className="flex gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.icon}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="footer__social"
                >
                  <Icon name={social.icon} size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
