import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import BubbleToggle from '../BubbleToggle/BubbleToggle.jsx'
import Button from '../Button/Button.jsx'
import Icon from '../Icon/Icon.jsx'
import Logo from '../Logo/Logo.jsx'
import Menu from '../Menu/Menu.jsx'
import Tooltip from '../Tooltip/Tooltip.jsx'
import { HEADER_MENU } from '../../data/navigation.js'
import './Header.scss'

/**
 * Header — шапка сайта: логотип, навигация, регистрация/авторизация и бургер.
 */
export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  return (
    <header className="header sticky top-0 z-50 border-b border-line/80 glass">
      <div className="relative mx-auto flex h-16 w-full max-w-7xl items-center gap-3 px-4 sm:px-6 lg:h-20 lg:px-8">
        <Logo />

        <nav className="header__nav hidden lg:block" aria-label="Основная навигация">
          <Menu items={HEADER_MENU} variant="header" />
        </nav>

        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <BubbleToggle className="bubble-toggle--compact" />

          <Tooltip label="Создать аккаунт в ангаре" side="bottom">
            <Button to="/contacts" variant="ghost" size="sm" aria-label="Регистрация">
              <Icon name="user-plus" size={16} />
              <span className="hidden xl:inline">Регистрация</span>
            </Button>
          </Tooltip>

          <Tooltip label="Войти в личный ангар" side="bottom">
            <Button to="/contacts" size="sm" aria-label="Авторизация">
              <Icon name="login" size={16} />
              <span className="hidden xl:inline">Авторизация</span>
            </Button>
          </Tooltip>

          <Button to="/catalog" variant="soft" size="sm" className="hidden xl:inline-flex">
            В бой
            <Icon name="arrow-right" size={15} />
          </Button>
        </div>

        <BubbleToggle className="bubble-toggle--compact ml-auto lg:hidden" />

        <button
          type="button"
          className={`burger inline-flex lg:hidden ${open ? 'is-open' : ''}`.trim()}
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        >
          <span className="burger__line" />
          <span className="burger__line" />
          <span className="burger__line" />
        </button>
      </div>

      <div id="mobile-menu" className={`header__mobile lg:hidden ${open ? 'is-open' : ''}`.trim()}>
        <div className="header__mobile-inner">
          <div className="border-t border-line/70 px-4 pb-5 pt-4">
            <nav aria-label="Мобильная навигация">
              <Menu
                items={HEADER_MENU}
                variant="mobile"
                onNavigate={() => setOpen(false)}
              />
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line/70 pt-4">
              <Button to="/contacts" variant="ghost" size="sm" onClick={() => setOpen(false)}>
                <Icon name="user-plus" size={16} />
                Регистрация
              </Button>
              <Button to="/contacts" size="sm" onClick={() => setOpen(false)}>
                <Icon name="login" size={16} />
                Авторизация
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
