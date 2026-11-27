import './Main.scss'

/**
 * Main — обёртка для уникального контента страницы.
 * Отделяет шапку/подвал от содержимого и растягивается на всю высоту.
 */
export default function Main({ children }) {
  return (
    <main id="main" className="main flex-1">
      {children}
    </main>
  )
}
