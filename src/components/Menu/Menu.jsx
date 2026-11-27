import MenuItem from '../MenuItem/MenuItem.jsx'
import './Menu.scss'

/**
 * Menu — список ссылок навигации.
 * Принимает массив items через props и рендерит MenuItem через .map().
 * Используется в Header и Footer с разными наборами ссылок.
 */
export default function Menu({ items = [], variant = 'header', onNavigate, className = '' }) {
  const listStyles = {
    header: 'flex items-center gap-0.5',
    footer: 'grid gap-2.5',
    mobile: 'grid gap-1.5',
  }

  return (
    <ul className={`menu menu--${variant} ${listStyles[variant] ?? listStyles.header} ${className}`.trim()}>
      {items.map((item) => (
        <MenuItem
          key={item.to + item.label}
          label={item.label}
          to={item.to}
          variant={variant}
          onClick={onNavigate}
        />
      ))}
    </ul>
  )
}
