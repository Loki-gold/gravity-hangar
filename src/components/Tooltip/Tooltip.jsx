import './Tooltip.scss'

/**
 * Tooltip — подсказка при наведении и фокусе.
 */
export default function Tooltip({ label, children, side = 'bottom', className = '' }) {
  return (
    <span className={`tooltip tooltip--${side} ${className}`.trim()}>
      {children}
      <span role="tooltip" className="tooltip__bubble">
        {label}
      </span>
    </span>
  )
}
