# Shiny Scout

A React-based Pokémon GO shiny collection tracker.

## Stack
- React 19 + Vite
- Zustand for local collection state and persistence
- TanStack React Virtual for large-grid rendering
- Lucide React icons
- html-to-image for image export
- clsx for conditional styling

## Development
```bash
npm install
npm run dev
npm run build
```

The catalogue and species names load from [Rplus/pokemongo-shiny](https://github.com/Rplus/pokemongo-shiny). The personal collection in `shiny-scout.json.gz.base64` is merged automatically on startup; existing local progress is retained. Browser progress is stored locally.

The GitHub Actions workflow builds and deploys `dist` to GitHub Pages on pushes to `main`. Configure Pages to use GitHub Actions in repository settings.
