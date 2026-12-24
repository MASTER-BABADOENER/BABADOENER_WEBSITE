# Baba Döner – Website (Nienburg / Weser)

Moderne, schnelle und DSGVO-freundliche Restaurant-Website für **Baba Döner** (Inh. Dewran Baydak), Verdener Landstraße 170, 31582 Nienburg (Weser).

Erstellt mit **Astro 5**, **Tailwind CSS**, lokal eingebundenen Schriftarten (`@fontsource-variable`), vollständigem **Restaurant + Menu JSON-LD**, **PWA / Offline-Speisekarte**, **WhatsApp- & Telefon-Warenkorb** sowie automatischem **GitHub Pages Deployment**.

## Lokale Entwicklung

```bash
npm install
npm run dev
```

Produktions-Build testen:

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment (Testphase)

1. Dieses Repository auf GitHub hochladen (`main`-Branch).
2. In GitHub unter **Settings → Pages → Build and deployment** als Source **`GitHub Actions`** auswählen.
3. Beim nächsten Push baut `.github/workflows/deploy.yml` die Seite automatisch für die generierte URL `https://<user>.github.io/<repo>/`.

Alle internen Links, Bilder, `manifest.webmanifest`, `sw.js` und `robots.txt` werden dabei automatisch mit dem richtigen Basispfad (`BASE_PATH`) erzeugt.

## Später auf Custom Domain (`baba-doener-nienburg.de`) umstellen

1. Beim Domain-Anbieter (DNS) die GitHub Pages DNS-Records anlegen:
   - `A`-Records für `@` auf GitHubs aktuelle IP-Adressen (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`)
   - `CNAME` für `www` auf `<user>.github.io`
2. In GitHub unter **Settings → Pages → Custom domain** `baba-doener-nienburg.de` eintragen und **Enforce HTTPS** aktivieren.
3. Das Repository-Deployment automatisch neu laufen lassen (oder einmal manuell unter **Actions → Run workflow** starten). Code-Änderungen sind nicht nötig!

## Wichtige Stellen zum Pflegen

- **Stammdaten, Öffnungszeiten, USt-IdNr., Promo-Aktion:** [src/data/siteConfig.ts](src/data/siteConfig.ts)
  - Sobald die `USt-IdNr.` vorliegt, einfach bei `vatId: 'DE...'` eintragen – sie erscheint automatisch im Impressum.
  - Die Neueröffnungs-Aktion (`30.12.2026`, Döner Tasche `2,50 €` bei Abholung) blendet sich nach `2026-12-30T22:00:00+01:00` automatisch aus.
- **Speisekarte, Preise, Soßen & Allergene:** [src/data/menu.ts](src/data/menu.ts)
- **Echte Fotos der Gerichte später hinzufügen:**
  1. Optimierte Bilder (`.webp` / `.jpg`) in `public/images/dishes/` ablegen.
  2. In `src/data/menu.ts` beim jeweiligen Gericht `image: '/images/dishes/dateiname.webp'` ergänzen.
- **Logo/Icons neu generieren:** `npm run assets` (`scripts/generate-assets.mjs`).
