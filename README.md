# Laya Website

Official website for **Laya — Feel the Rhythm**, the open-source Android music player (`https://github.com/spidertox/Laya-`).

## Local Development

```bash
pnpm install
pnpm dev
```

## Production Build

```bash
pnpm build
```

## Deploy on Cloudflare Pages (Connect to Git)

1. Connect `spidertox/laya-website` inside **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Use these build settings:
   - **Project name:** `laya-music` (gives `https://laya-music.pages.dev`)
   - **Production branch:** `main`
   - **Framework preset:** `Vite`
   - **Build command:** `pnpm build`
   - **Build output directory:** `dist`
