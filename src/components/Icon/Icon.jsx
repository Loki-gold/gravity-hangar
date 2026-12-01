import './Icon.scss'

const ICONS = {
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" strokeLinecap="round" />
    </>
  ),
  'user-plus': (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19c.6-3 2.6-4.6 5.5-4.6s4.9 1.6 5.5 4.6" strokeLinecap="round" />
      <path d="M18 8v6M15 11h6" strokeLinecap="round" />
    </>
  ),
  login: (
    <>
      <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" strokeLinecap="round" />
      <path d="M10 8l4 4-4 4M14 12H4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  'arrow-right': (
    <>
      <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  'arrow-left': (
    <>
      <path d="M20 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  play: <path d="M8 5.5v13l11-6.5-11-6.5Z" strokeLinejoin="round" />,
  pause: (
    <>
      <path d="M9 5v14M15 5v14" strokeLinecap="round" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" strokeLinejoin="round" />
      <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  bolt: <path d="M13 2 5 14h6l-1 8 8-12h-6l1-8Z" strokeLinejoin="round" />,
  crosshair: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" strokeLinecap="round" />
      <circle cx="12" cy="12" r="1.6" />
    </>
  ),
  gauge: (
    <>
      <path d="M4 18a8 8 0 1 1 16 0" strokeLinecap="round" />
      <path d="m12 14 4-4" strokeLinecap="round" />
      <circle cx="12" cy="15" r="1.6" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" strokeLinejoin="round" />
      <path d="m4 12 8 4.5 8-4.5M4 16l8 4.5 8-4.5" strokeLinejoin="round" />
    </>
  ),
  spark: (
    <>
      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" strokeLinejoin="round" />
      <path d="m18.5 15 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" strokeLinejoin="round" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  phone: (
    <path
      d="M7 3h3l1.5 4-2 1.5a12 12 0 0 0 5 5L16 11l4 1.5V16a2 2 0 0 1-2 2A14 14 0 0 1 5 5a2 2 0 0 1 2-2Z"
      strokeLinejoin="round"
    />
  ),
  'map-pin': (
    <>
      <path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11Z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  telegram: <path d="m21 4-3.5 16-6-4.5L8 19l-1-5L3 12l18-8Z" strokeLinejoin="round" />,
  discord: (
    <>
      <path d="M7 17c-2-4-2-8 0-11l3-1 1 2h2l1-2 3 1c2 3 2 7 0 11l-3 1-1-2h-2l-1 2-3-1Z" strokeLinejoin="round" />
      <circle cx="9.5" cy="12" r="1" />
      <circle cx="14.5" cy="12" r="1" />
    </>
  ),
  youtube: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="4" />
      <path d="m11 9.5 4 2.5-4 2.5v-5Z" strokeLinejoin="round" />
    </>
  ),
  check: <path d="m5 12 4 4 10-10" strokeLinecap="round" strokeLinejoin="round" />,
  plus: <path d="M12 5v14M5 12h14" strokeLinecap="round" />,
  minus: <path d="M5 12h14" strokeLinecap="round" />,
  'chevron-down': <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />,
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  'trend-up': (
    <>
      <path d="m4 16 5-5 3 3 7-8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 6h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  bubbles: (
    <>
      <circle cx="9" cy="10" r="5.2" />
      <circle cx="16.6" cy="15.4" r="3.4" />
      <path d="M6.6 8.3c.3-.6.8-1 1.4-1.2" strokeLinecap="round" />
    </>
  ),
}

/**
 * Icon — универсальная SVG-иконка.
 * @param {string} name — ключ из набора ICONS
 * @param {number} size — размер в px
 */
export default function Icon({ name, size = 20, className = '', strokeWidth = 1.8, ...rest }) {
  const content = ICONS[name]
  if (!content) return null

  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {content}
    </svg>
  )
}
