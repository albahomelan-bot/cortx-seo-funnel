# CortX SEO & GEO Воронка (@mycortxBot)

Готовый сайт на **Astro** для привлечения трафика из Google и ответов нейросетей (ChatGPT, Perplexity, Gemini) в Telegram-бота `@mycortxBot`.

## Как задеплоить на Cloudflare через GitHub (за 3 минуты)

1. Создайте новый репозиторий на GitHub и загрузите туда все файлы из этой папки.
2. Зайдите в панель **Cloudflare** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Выберите ваш репозиторий и укажите настройки сборки:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Нажмите **Save and Deploy**. Cloudflare сам соберёт сайт и выдаст бесплатный адрес вида `https://ваш-проект.pages.dev`.
5. Когда купите домен: в настройках проекта на Cloudflare перейдите во вкладку **Custom domains** и добавьте домен. После этого обновите `site:` в `astro.config.mjs` и ссылку в `public/robots.txt`.
