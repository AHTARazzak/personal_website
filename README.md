## Ali Razzak — Personal Website

Personal portfolio/CV site, deployed at [alirazzak.info](https://alirazzak.info). Built with Create React App (v3) and `react-router-dom`, deployed as a static site on Netlify.

## Local Development

```bash
yarn        # install dependencies
yarn start  # runs the app at localhost:3000
```

## Build

```bash
yarn build  # outputs a static build to /build
```

## Structure

- `src/collection.js` — app shell: router, background animation, layout
- `src/components/` — page sections (`About`, `Portfolio`, `Resume`, `Aptitude`, `Aspiredom`, `Contact`) and per-project portfolio detail components
- `src/*.css` — global stylesheets, split across fixed-breakpoint variants (`Apph*.css`, `Appw*.css`)

## Deployment

Deployment is configured in `netlify.toml`: Netlify runs `yarn build` and serves the `/build` directory as a static site. `public/_redirects` handles the SPA fallback route.
