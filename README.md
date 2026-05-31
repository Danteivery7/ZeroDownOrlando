# ZeroDownOrlando

ZeroDownOrlando is a Vite/React static site that recreates the provided funding funnel and integrates the REACH zero-down solar homeownership page under the ZeroDownOrlando brand.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production files are generated in `dist/`.

## Deploy

Use a standard Vite static deployment.

- Build command: `npm run build`
- Output directory: `dist`

The app uses hash-style page navigation, so it can be hosted from static providers without rewrite rules.
