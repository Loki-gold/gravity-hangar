import Icon from '../Icon/Icon.jsx'
import { BUBBLE_MODE_LABELS, cycleBubbleMode, useBubbleMode } from '../Bubbles/bubbleMode.js'
import './BubbleToggle.scss'

/**
 * BubbleToggle — переключатель слоя пузырей: Поверх → Фон → Выкл.
 */
export default function BubbleToggle({ className = '' }) {
  const mode = useBubbleMode()
  const label = BUBBLE_MODE_LABELS[mode]

  return (
    <button
      type="button"
      className={`bubble-toggle inline-flex ${className}`.trim()}
      data-mode={mode}
      onClick={cycleBubbleMode}
      aria-label={`Пузыри: ${label}. Переключить режим`}
      title={`Пузыри: ${label}`}
    >
      <span className="bubble-toggle__icon" aria-hidden="true">
        <Icon name="bubbles" size={17} />
      </span>
      <span className="bubble-toggle__label">{label}</span>
      <span className="bubble-toggle__dot" aria-hidden="true" />
    </button>
  )
}
