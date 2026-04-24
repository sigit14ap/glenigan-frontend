# Glenigan Frontend

Web client for browsing projects, companies, and areas. AngularJS 1.8 with UI-Router, built and served by Vite, styled with Tailwind.

## Assumptions

- Node 18 or newer with npm.
- A backend reachable at the URL set in NG_APP_API_BASE_URL. Local default is http://localhost:3000.

## Design choices

- Feature first layout. Each feature under src/app/features owns its components, routes, and HTTP calls.
- UI-Router for nested states and resolves.
- Runtime config. load-env.js reads .env and writes public/config.json. The app fetches it before bootstrap and exposes it as APP_CONFIG, so one build works across environments.
- Vite for fast dev server and a simple static production bundle. Plain ES modules, no TypeScript.
- Tailwind for styling with a small CSS layer for the awkward bits.

## Tradeoffs

- AngularJS 1.8 is in long term support, not actively developed. Fits the scope but limits modern conveniences.
- No global state container. Shared state goes through services. Will need rethinking if features need to share live state.
- No test runner or linter wired up yet. Kept the dependency surface small for the first cut.
- Runtime config adds one round trip before bootstrap. The payoff is one build per environment.
- Vite plus AngularJS is off the beaten path. Works well so far but answers may be harder to find online.

## Run locally

```
npm install
cp .env.example .env
npm start
```

App runs at http://localhost:4200. Edit .env for a different backend URL, then restart. Pass a different port with `npm start -- --port 4300`.

## Build

```
npm run build
npm run preview
```

## Tests

No automated suite yet. Test by walking the projects, companies, and areas screens against a running backend and checking the network tab.
