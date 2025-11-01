# Anime Search App

A React-based anime search application using the Jikan API (MyAnimeList). Search for anime, view details, and save your favorites.

## Features

- **Search** - Find anime by title with real-time search
- **Details** - View comprehensive info including synopsis, ratings, and genres
- **Responsive** - Works on desktop, tablet, and mobile

### ⭐ Bonus Implementation

- **Favorites System** - Save anime to your personal watchlist with Redux state management and localStorage persistence

## Tech Stack

- React 18 + TypeScript
- Redux Toolkit (state management)
- React Router (navigation)
- TailwindCSS + shadcn/ui (styling)
- Vite (build tool)
- Jikan API v4


## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Page components (Search, Detail, Favorites)
├── features/       # Redux slices and types
├── hooks/          # Custom React hooks
└── lib/            # Utilities
```