import { NavLink, useLocation } from 'react-router'
import './MenuItem.scss'

const STYLES = {
  header:
    'relative inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:text-white',
  footer: 'inline-flex text-sm text-mute transition hover:text-white',
  mobile:
    'flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/5',
}

/**
 * MenuItem — одна ссылка меню.
 * Рендерит <li><NavLink>…</NavLink></li>, принимает label и href (to).
 * NavLink автоматически получает активное состояние через isActive.
 */
export default function MenuItem({ label, to = '/', variant = 'header', onClick }) {
  const location = useLocation()
  const [targetPath, targetHash] = to.split('#')

  return (
    <li className={`menu-item menu-item--${variant}`}>
      <NavLink
        to={to}
        end={to === '/'}
        onClick={onClick}
        className={({ isActive }) => {
          const hashMatches = !targetHash || location.hash === `#${targetHash}`
          let active = targetHash
            ? location.pathname === targetPath && hashMatches
            : isActive

          // Если открыт якорь на той же странице, не подсвечиваем пункт без якоря.
          if (!targetHash && location.hash && location.pathname === targetPath) {
            active = false
          }

          return [STYLES[variant] ?? STYLES.header, active ? 'is-active' : ''].filter(Boolean).join(' ')
        }}
      >
        {variant === 'mobile' ? (
          <>
            <span>{label}</span>
            <span aria-hidden="true">↗</span>
          </>
        ) : (
          label
        )}
      </NavLink>
    </li>
  )
}
