import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import App from '../../App.jsx'
import Bubbles from '../Bubbles/Bubbles.jsx'
import Footer from '../Footer/Footer.jsx'
import Header from '../Header/Header.jsx'
import Main from '../Main/Main.jsx'
import './RootLayout.scss'

/**
 * RootLayout — layout-компонент с общей шапкой и подвалом.
 * <Outlet /> — место, куда React Router рендерит контент текущей страницы.
 */
export default function RootLayout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <App>
      <Header />
      <Bubbles />
      <Main>
        <Outlet />
      </Main>
      <Footer />
    </App>
  )
}
