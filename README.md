# JBK FILMS - Next.js

Site vitrine JBK FILMS migre vers **Next.js App Router** avec Tailwind CSS v4.

## Prerequis

- Node.js 20+
- npm 10+

## Lancer en local

1. Installer les dependances
   ```bash
   npm install
   ```
2. Lancer le serveur de developpement
   ```bash
   npm run dev
   ```
3. Ouvrir [http://localhost:3000](http://localhost:3000)

## Scripts

- `npm run dev` : mode developpement
- `npm run build` : build production (commande recommandee pour Vercel)
- `npm run start` : demarrer le build
- `npm run lint` : verification TypeScript

## Deploiement Vercel

- Framework preset : **Next.js**
- Build command : `npm run build`
- Root directory : racine du repository
- En cas de cache stale : redeployer avec clear build cache

## Assets

- Images servies depuis `public/images`
- Logo utilise dans header/footer : `/images/logo.jpg`
- Favicon fourni via `src/app/icon.jpg`
