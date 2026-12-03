import { Link } from 'react-router'
import './Logo.scss'
import { asset } from '../../utils/asset.js'

/**
 * Logo — логотип проекта. Принимает текст, подпись и ссылку.
 */
export default function Logo({ text = 'TANKS BLITZ', subtitle = 'GRAVITY HANGAR', href = '/' }) {
  const words = text.trim().split(' ')
  const head = words.slice(0, -1).join(' ')
  const tail = words.at(-1)

  return (
    <Link to={href} className="logo group" aria-label={`${text} — на главную`}>
      <span className="logo__mark">
        <img src={asset('/assets/logo.svg')} alt="" width="34" height="34" loading="eager" />
      </span>
      <span className="logo__text">
        <strong className="logo__title">
          {head && `${head} `}
          <span className="text-ember">{tail}</span>
        </strong>
        <small className="logo__subtitle">{subtitle}</small>
      </span>
    </Link>
  )
}
