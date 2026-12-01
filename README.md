# Gravity Hangar — лабораторные 8–10 (React + Tailwind + Router)

Объединённый проект по трём последним лабораторным работам. Предметная область —
фанатский портал по **Tanks Blitz**: каталог танков, карточки техники, карусель,
гайды и контактная форма. Контент и рендеры переиспользованы из `Lab5_Loki_pro` /
`Lab6_Loki`, интерфейс собран заново на React.

## Быстрый старт

```bash
npm install
npm run dev      # http://127.0.0.1:4300
npm run build    # production-сборка в dist/
npm run preview  # предпросмотр сборки
```

## Что закрывает какая лаба

| Лаба | Требование | Где реализовано |
| --- | --- | --- |
| 8 | Vite + React, чистый проект | `package.json`, `src/main.jsx`, `App.jsx` |
| 8 | 16 обязательных компонентов | `src/components/*` (см. таблицу ниже) |
| 8 | Структура `ComponentName/ComponentName.jsx` + `.scss` | каждая папка в `src/components` |
| 8 | SASS: вложенность, переменные, BEM | `*.scss`, `src/index.scss` |
| 9 | Tailwind CSS 4 + `@tailwindcss/vite` | `vite.config.js`, `src/index.css` |
| 9 | React Router, SPA без перезагрузки | `src/router/index.jsx` |
| 9 | `RootLayout` с `Header`, `Outlet`, `Footer` | `src/components/RootLayout` |
| 9 | `createBrowserRouter`, `children`, `index`, `*` | `src/router/index.jsx` |
| 9 | `RouterProvider` в `main.jsx` | `src/main.jsx` |
| 9 | `NavLink` + активный класс через `isActive` | `src/components/MenuItem` |
| 10 | 4 содержательные страницы + 404 | `/`, `/catalog`, `/about`, `/contacts`, `*` |
| 10 | Обязательные HTML-теги | `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `img`, `form`, `button` |
| 10 | Меню: brand / 4–5 пунктов / регистрация-авторизация с иконками | `Header`, `Menu`, `Icon` |
| 10 | Бургер с анимацией на мобильных | `Header.scss` (`.burger`) |
| 10 | Карусель: ручной и автоматический режим | `src/components/Carousel` |
| 10 | Карточки: 1 / 2 / 3 колонки | `grid sm:grid-cols-2 lg:grid-cols-3` |
| 10 | Адаптивность на 3 разрешениях | 390 / 768 / 1024+ px, breakpoints Tailwind |

> В лабе 8 требовался SASS, в лабах 9–10 — Tailwind. Чтобы закрыть оба требования,
> Tailwind отвечает за сетку, отступы, цвета и адаптивность, а SASS — за анимации,
> свечения, бургер, карусель и BEM-классы компонентов. Оба инструмента реально
> используются в проекте.

## Структура проекта

```
src/
├── components/
│   ├── Avatar/            Avatar.jsx + .scss
│   ├── BubbleToggle/      переключатель слоя пузырей (Поверх/Фон/Выкл)
│   ├── Bubbles/           плавающие сферы танков, физика и режимы слоя
│   ├── Button/            children, onClick, variant, size, to/href
│   ├── Card/              image, title, text, stats, badges, footer
│   ├── Carousel/          ручной + автопроигрывание, точки, пауза
│   ├── Footer/            копирайт, меню, классы, соцсети
│   ├── Header/            логотип, меню, регистрация/авторизация, бургер
│   ├── Icon/              SVG-набор (menu, login, search, shield…)
│   ├── Image/             alt + lazy loading
│   ├── Link/              внутренние/внешние ссылки
│   ├── Logo/              текст + ссылка
│   ├── Main/              <main> с flex-1
│   ├── Menu/              массив items → MenuItem через .map()
│   ├── MenuItem/          <li><NavLink>, активное состояние
│   ├── RootLayout/        Header + Outlet + Footer
│   ├── Section/           смысловой блок с заголовком
│   ├── Text/              варианты текста
│   ├── Title/             h1–h6
│   └── Tooltip/           подсказка при наведении/фокусе
├── data/
│   ├── navigation.js      меню шапки, подвала и классов
│   └── tanks.js           30 танков, нации, классы, уровни
├── pages/
│   ├── Home/              hero, карусель, классы, мета, CTA
│   ├── Catalog/           фильтры (поиск/класс/нация/сортировка), сетка карточек
│   ├── About/             история, гайды (якорь #guides), команда, FAQ
│   ├── Contacts/          форма обратной связи + контакты
│   └── NotFound/          404
├── router/index.jsx       createBrowserRouter + RouterProvider
├── App.jsx                корневая оболочка приложения
├── App.scss
├── index.css              @import "tailwindcss" + @theme
├── index.scss             глобальные стили и поля форм
└── main.jsx               RouterProvider
```

## Маршруты

| URL | Страница | Особенность |
| --- | --- | --- |
| `/` | Home | `index: true` |
| `/catalog` | Catalog | фильтры, query-параметры `?q=`, `?class=`, `?nation=` |
| `/about` | About | якорь `#guides` для гайдов |
| `/contacts` | Contacts | `?tank=is-7` подставляет танк в форму |
| `*` | NotFound | 404 |

Все страницы — дочерние маршруты `RootLayout`, поэтому шапка и подвал не
перемонтируются при переходах.

## Компоненты и их API (кратко)

- `Button` — `children`, `onClick`, `variant` (`primary/ghost/soft/outline/dark`), `size`, `to`, `href`.
- `Logo` — `text`, `subtitle`, `href`.
- `Menu` — `items: [{ label, to }]`, `variant` (`header/footer/mobile`), `onNavigate`.
- `MenuItem` — `label`, `to`; рендерит `<li><NavLink>`, активный класс через `isActive`.
- `Section` — `index`, `title`, `description`, `action`, `compact`.
- `Card` — `image`, `alt`, `title`, `text`, `eyebrow`, `badges`, `stats`, `footer`, `to`.
- `Carousel` — `items` (танки), `interval`; кнопки назад/вперёд, точки, пауза/авто.
- `Bubbles` — слой сфер с танками: дрейф, отталкивание от курсора, перетаскивание и клик по танку.
- `BubbleToggle` — циклически меняет режим пузырей: `Поверх` → `Фон` → `Выкл`; выбор хранится в `localStorage`.
- `Tooltip` — `label`, `side` (`bottom/top/right`).

## Данные

`src/data/tanks.js` содержит 30 машин с полями: уровень, класс, нация, прочность,
скорость, альфа-урон, пробитие, калибр, перезарядка, DPM, броня, роль и описание.
Изображения лежат в `public/assets/tanks` (`thumbs/` — для карточек, полноразмерные —
для карусели и hero).

## Что спросят на защите

1. **Команды терминала:** `npm create vite@latest`, `npm install`, `npm run dev`, `npm run build`.
2. **Структура:** `components` — переиспользуемые блоки, `pages` — экраны, `router` — маршруты, `data` — контент.
3. **`<a>` vs `<Link>`/`<NavLink>`:** `<a>` перезагружает страницу, `Link` делает клиентский переход, `NavLink` ещё и даёт `isActive`.
4. **`Outlet`:** место, куда вложенный маршрут рендерит свою страницу; позволяет держать общий layout.
5. **`createBrowserRouter`:** создаёт конфигурацию маршрутов; `RouterProvider` подключает её к React-дереву.
6. **Добавить страницу:** создать `pages/New/New.jsx`, добавить `{ path: 'new', element: <New /> }` в `children` и пункт в `navigation.js`.
7. **Адаптивность:** мобильный — 1 колонка, `sm` — 2, `lg` — 3; меню превращается в бургер до `lg`.
8. **Tailwind Grid:** `grid`, `grid-cols-*`, `gap-*`, `col-span-*`; выравнивание — `items-*`, `justify-*`.
9. **Отступы/цвета:** `p-*`, `m-*`, `px-*`, `py-*`, `gap-*`; `bg-*`, `text-*`, `border-*`.
10. **Breakpoints:** `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`.

## Дисклеймер

Учебный фанатский проект. Tanks Blitz и названия техники принадлежат правообладателям;
проект не связан с Lesta Games.
