# StayFinder

A production-quality apartment booking web application — curated stays, seamless booking, and an admin dashboard for managing reservations.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 + shadcn-style UI
- React Router, Zustand, Framer Motion, Sonner
- React Hook Form + Zod
- TanStack Table, react-day-picker, Lucide Icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Typecheck and production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Features

- **Home** — hero search, destinations, popular apartments, benefits, testimonials
- **Search** — filters (price, rating, guests, type), sorting, empty/loading states
- **Apartment details** — gallery, amenities, host, reviews, booking form
- **Booking** — Zod-validated form, booking number, localStorage persistence
- **Admin** — protected dashboard with stats, searchable/sortable bookings table, status updates

## Admin credentials

- Email: `admin@mail.com`
- Password: `Pa55word`

## Project structure

```
src/
  app/           # Router
  components/    # UI + layout + shared
  features/      # Domain features (search, apartments, booking, admin)
  pages/         # Route pages
  data/          # Fake apartment data
  store/         # Zustand stores
  services/      # Filtering logic
  lib/           # Utils + validation
  types/         # Shared TypeScript types
```
