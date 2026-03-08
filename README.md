# Internship-16-SpaceX

SpaceX mission tracker with launches and ships.

## Instructions

1. Install: `bun install`
2. Run: `bun dev`
3. Build: `bun run build`

## Features

- Home page with company info and next launch
- Launches page with pagination, search, and filters (persisted in URL)
- Ships page with infinite scroll and search (persisted in URL)
- Detail pages for both launches and ships
- Dark/Light mode (persisted in localStorage)
- Responsive design
- Mission frequency chart on home page

## Tech

- React 19 + TypeScript
- Tailwind v4
- TanStack Query
- React Router 7
- Lucide icons
- Recharts
- HOC for loading states
- Context + useReducer for theme
