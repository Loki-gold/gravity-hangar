import Image from '../Image/Image.jsx'
import './Avatar.scss'

const SIZES = {
  sm: 'h-8 w-8 text-[0.65rem]',
  md: 'h-11 w-11 text-sm',
  lg: 'h-16 w-16 text-lg',
}

/**
 * Avatar — аватар пользователя. Если нет картинки, показывает инициалы.
 */
export default function Avatar({ src, name = 'Игрок', size = 'md', className = '' }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <span className={`avatar ${SIZES[size] ?? SIZES.md} ${className}`.trim()} title={name}>
      {src ? (
        <Image src={src} alt={name} className="h-full w-full object-cover" />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </span>
  )
}
