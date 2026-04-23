# RGB Test Task - Next.js 15+ Posts App

## Технології
- **Framework**: Next.js 16 (App Router)
- **Architecture**: Feature-Sliced Design (FSD)
- **State Management**: TanStack Query (React Query)
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS + shadcn/ui
- **Language**: TypeScript

## Як запустити
1. Клонувати репозиторій:
   `git clone <link>`
2. Встановити залежності:
   `npm install`
3. Запустити в dev-режимі:
   `npm run dev`

## Особливості реалізації
- Реалізовано чітку ієрархію шарів за FSD.
- Використано Angular-like неймінг файлів (`name.type.ts`).
- Налаштовано кешування даних (5 хвилин) через TanStack Query.
- Додано Skeleton loading для кращого UX.
- Обробка помилок на рівні запитів та компонентів.