import Button from '../../components/Button/Button.jsx'
import Icon from '../../components/Icon/Icon.jsx'
import Image from '../../components/Image/Image.jsx'
import Link from '../../components/Link/Link.jsx'
import Section from '../../components/Section/Section.jsx'
import Text from '../../components/Text/Text.jsx'
import Title from '../../components/Title/Title.jsx'
import './NotFound.scss'
import { asset } from '../../utils/asset.js'

export default function NotFound() {
  return (
    <Section compact className="not-found">
      <div className="relative overflow-hidden rounded-3xl border border-line bg-ink-2 px-5 py-12 sm:px-10 lg:py-20">
        <div className="grid-overlay absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="font-display text-6xl font-bold tracking-tight text-ember sm:text-8xl">404</p>
            <Title level={1} className="mt-4">
              Этот танк ушёл в <span className="text-gradient">архив</span>
            </Title>
            <Text variant="lead" className="mt-4 max-w-lg">
              Страница не найдена: возможно, маршрут переехал или ссылка устарела.
              Вернитесь в ангар — там точно есть что посмотреть.
            </Text>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/">
                <Icon name="arrow-left" size={16} />
                Вернуться в ангар
              </Button>
              <Button to="/catalog" variant="ghost">
                Открыть танкопедию
              </Button>
            </div>
            <p className="mt-6 text-xs text-mute">
              Или напишите нам:{' '}
              <Link to="/contacts" variant="ion">
                страница контактов
              </Link>
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="not-found__glow" aria-hidden="true" />
            <Image
              src={asset('/assets/tanks/maus.webp')}
              alt="Танк Maus, потерявшийся в архиве"
              className="relative z-10 w-full object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.6)]"
            />
            <span className="not-found__label">Архив · 705 машин</span>
          </div>
        </div>
      </div>
    </Section>
  )
}
