import { createBrowserRouter } from 'react-router'
import RootLayout from '../components/RootLayout/RootLayout.jsx'
import About from '../pages/About/About.jsx'
import Catalog from '../pages/Catalog/Catalog.jsx'
import Contacts from '../pages/Contacts/Contacts.jsx'
import Home from '../pages/Home/Home.jsx'
import NotFound from '../pages/NotFound/NotFound.jsx'

/**
 * Маршруты приложения.
 * Все страницы — дочерние маршруты RootLayout через children.
 * Главная страница — index: true, страница 404 — path: '*'.
 * basename нужен для работы в подпапке GitHub Pages.
 */
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'catalog', element: <Catalog /> },
      { path: 'about', element: <About /> },
      { path: 'contacts', element: <Contacts /> },
      { path: '*', element: <NotFound /> },
    ],
  },
], { basename })

export default router
