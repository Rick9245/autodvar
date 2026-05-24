# AutoDvar — דְּבַר תּוֹרָה

Application web de génération de Dvar Torah hebdomadaire avec calendrier hébraïque **perpétuel et illimité**.

## Stack
- **Frontend** : React 18 + Vite
- **Serverless** : Vercel (`/api/dvar.js`) — proxy sécurisé vers Anthropic
- **IA** : Claude Sonnet 4 via Anthropic API
- **Calendrier** : API Hebcal (live, toutes les années, Diaspora)

## Architecture sécurisée
```
Browser
  ├── Hebcal API         ← calendrier (appel direct, CORS public)
  └── /api/dvar (POST)   ← Vercel serverless
           └── Anthropic API  ← clé cachée côté serveur
```

## Déploiement Vercel

### 1. Push sur GitHub
```bash
git init && git add . && git commit -m "AutoDvar init"
git remote add origin https://github.com/VOTRE_USER/autodvar.git
git push -u origin main
```

### 2. Import sur Vercel
- vercel.com → New Project → importer le repo
- Framework : **Vite** (auto-détecté)
- Build command : `npm run build`
- Output directory : `dist`

### 3. Variable d'environnement
Vercel > Settings > Environment Variables :
```
ANTHROPIC_API_KEY = sk-ant-...
```

### 4. Deploy ✅

## Dev local
```bash
npm install
cp .env.example .env.local
# Renseigner ANTHROPIC_API_KEY dans .env.local
npm install -g vercel
vercel dev   # Lance Vite + les serverless functions ensemble
```

## Fonctionnalités
- 📅 Calendrier hébraïque **illimité** — navigation par année (passé et futur)
- 🔁 Parashot doubles automatiquement gérées (Tazria-Metzora, Matot-Masei, etc.)
- ⚡ Cache Hebcal par année (une seule requête par an)
- ✨ Dvar Torah structuré : texte, 2 commentateurs classiques, éclairage hassidique, vie contemporaine
- 💾 Cache des Dvars générés (session)
- 📱 Mobile-first, 480px max
