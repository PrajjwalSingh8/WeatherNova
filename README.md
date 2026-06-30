# WeatherNova

### Weather, beautifully clear.

WeatherNova is a production-ready weather dashboard built around live, location-aware forecasts. It pairs a restrained glass interface with fast data fetching, resilient caching, accessible interactions, and zero mandatory API keys.

> Every weather value comes from Open-Meteo. There is no mock, random, or hardcoded forecast data.

## Features

- Live current conditions, feels-like temperature, humidity, pressure, visibility, cloud cover, wind speed, gusts, direction, UV index, precipitation, sunrise, and sunset
- 24-hour forecast with condition icons and rain probability
- Full 7-day forecast with min/max temperatures
- Global location search with debounced suggestions
- Browser geolocation with graceful permission and lookup fallbacks
- Favourite locations and recent searches persisted on-device
- Celsius/Fahrenheit switching
- Light, dark, and system-aware themes
- Animated weather-responsive ambience with reduced-motion support
- Responsive layouts for phones, tablets, laptops, and wide displays
- Skeleton loading, explicit error states, and cached offline fallback
- Keyboard search shortcut (`/`) and Escape-to-dismiss
- Lazy-loaded routes and chart bundle

## Tech stack

| Layer                | Technology                             |
| -------------------- | -------------------------------------- |
| Application          | React 19, Vite, TypeScript             |
| Styling              | Tailwind CSS, shadcn/ui conventions    |
| Motion and icons     | Framer Motion, Lucide React            |
| Server state         | TanStack Query, Axios                  |
| Forms and validation | React Hook Form, Zod                   |
| Visualization        | Recharts                               |
| Routing              | React Router                           |
| Quality              | ESLint, Prettier                       |
| Data                 | Open-Meteo Forecast and Geocoding APIs |

## Architecture

WeatherNova separates external data, application state, presentation, and page composition:

- `services/` owns API communication.
- `hooks/` turns services and browser capabilities into reusable state.
- `contexts/` owns preferences and persisted location collections.
- `features/` contains domain-level weather modules.
- `components/ui/` contains shadcn-style primitives.
- `pages/` composes features and owns route-level states.

TanStack Query handles request deduplication, stale-time management, retries, and in-memory caching. The latest successful forecast is also persisted locally and used as initial data, allowing the dashboard to remain useful when the network disappears.

## Installation

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
git clone <your-repository-url>
cd weathernova
npm install
npm run dev
```

Open the local URL printed by Vite. No `.env` file or API key is required.

## Scripts

```bash
npm run dev          # Start the Vite development server
npm run build        # Type-check and create a production build
npm run preview      # Preview the production build
npm run typecheck    # Run strict TypeScript checks
npm run lint         # Run ESLint with zero warnings allowed
npm run format       # Format the project with Prettier
```

## Folder structure

```text
weathernova/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── search/
│   │   ├── ui/
│   │   └── weather/
│   ├── constants/
│   ├── contexts/
│   ├── features/
│   │   ├── current-weather/
│   │   ├── daily-forecast/
│   │   ├── hourly-forecast/
│   │   ├── temperature-chart/
│   │   └── weather-details/
│   ├── hooks/
│   ├── layouts/
│   ├── lib/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── components.json
├── eslint.config.js
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

## Deployment

Build the static production bundle:

```bash
npm run build
```

Deploy the generated `dist/` directory to Vercel, Netlify, Cloudflare Pages, GitHub Pages, or any static host. Configure the host to serve `index.html` as the fallback for client-side routes.

## Screenshots

Add product captures here after deployment:

| Light mode                              | Dark mode                              |
| --------------------------------------- | -------------------------------------- |
| `docs/screenshots/light-dashboard.webp` | `docs/screenshots/dark-dashboard.webp` |

## Data and privacy

Forecast and search requests are sent directly to Open-Meteo. When geolocation is used, the browser asks for permission first. Preferences, favourites, recent searches, and the latest forecast are stored only in the browser's local storage.

## License

Released under the [MIT License](LICENSE).
