# Happy Caffeine

Landing page for **Happy Caffeine** — café de especialidad / coffee roasters in Centro, Ciudad del Carmen.

## Stack

- Vite + React
- **Prod host:** Vercel (personal master creds) → https://happy-caffeine.vercel.app  
  GitHub `main` is linked for continuous deploy. `netlify.toml` kept as optional alternate.

## Dev (ServerJS)

```bash
cd ~/Documents/projects/happy-caffeine
# needs Node >= 22.12 (fnm use 22)
npm install
npm run dev
```

## Brand

See [`.agents/brand.md`](./.agents/brand.md). Seal + social creatives under `public/brand` and `public/images` (scraped placeholders until a real shoot).

## SEO / share card

- Absolute OG/Twitter tags point at `https://happy-caffeine.vercel.app/share.jpg` (1200×630).
- Regenerate after brand changes: `npm run og:generate`
- WhatsApp/FB cache OG hard — after deploy, refresh with [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) (Scrape Again).

## Contacts wired in the LP

| Channel | Value |
|---------|--------|
| WhatsApp / phone | +52 938 278 2535 |
| Maps | Calle 25 entre 36 y 36C, Centro |
| Instagram | [@happycaffeine.cme](https://www.instagram.com/happycaffeine.cme/) |
| Facebook | [Happy Caffeine](https://www.facebook.com/profile.php?id=61596178871741) |
