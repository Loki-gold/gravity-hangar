import { copyFile } from 'node:fs/promises'

// GitHub Pages отдаёт 404.html для любого неизвестного пути.
// Копия index.html позволяет React Router самому разобрать маршрут.
await copyFile('dist/index.html', 'dist/404.html')
console.log('dist/404.html создан для SPA-маршрутов')
