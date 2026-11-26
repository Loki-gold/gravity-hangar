import './App.scss'

/**
 * App — корневая оболочка приложения.
 * Задаёт общий фон и колонку на всю высоту экрана.
 * Роутер подключается в main.jsx через RouterProvider.
 */
export default function App({ children }) {
  return <div className="app-shell flex min-h-screen flex-col bg-ink">{children}</div>
}
