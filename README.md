# AK Examencoach — vmbo Aardrijkskunde

Interactieve oefenwebapp voor het vmbo-examen aardrijkskunde (basis, kader en gl/tl). Werkt zonder account, zonder externe API en bewaart voortgang alleen lokaal op het apparaat.

## Publiceren via GitHub Pages (belangrijk!)

Deze app is gebouwd met React, TypeScript en Vite. GitHub Pages kan de bronbestanden (`src/main.tsx`) niet rechtstreeks uitvoeren zonder build-stap; als je in GitHub alleen de `main`-branch kiest, krijg je een leeg scherm.

Met de meegeleverde workflow in `.github/workflows/deploy.yml` bouwt GitHub de app automatisch voor je:

1. Zet alle bestanden (inclusief `.github/workflows/deploy.yml`) in je GitHub-repository.
2. Open in GitHub je repository en ga naar **Settings** → **Pages**.
3. Kies bij **Build and deployment → Source** voor **GitHub Actions** (niet *Deploy from a branch*).
4. Ga naar het tabblad **Actions** en kijk of de workflow **Publiceer naar GitHub Pages** groen wordt (je kunt hem daar eventueel ook handmatig starten met **Run workflow**).
5. Na ongeveer 1 minuut staat de werkende link bovenaan bij **Settings → Pages**.

## Lokaal testen op je eigen computer

```bash
npm install --legacy-peer-deps
npm run dev
```

Voor een losse productiebuild in de map `dist/`:

```bash
npm run build
```

## Vragen en onderwerpen aanpassen

- Onderwerpen: `src/data/topics.ts`
- Voorbeeldvragen per niveau: `src/data/questions.ts`
- Of pas vragen direct in de browser aan via **Docent & Vragen** en exporteer als JSON.
