# Friendship Group — site vitrine

Vue 3 + Vite + Vue Router + Bootstrap 5.

## Démarrer
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # génère le dossier dist/
npm run preview   # teste le build
```
Prérequis : Node 18 ou plus.

## Structure
```
src/
  assets/main.css      thème (couleurs, typographie, composants)
  components/          AppNavbar, AppFooter
  views/               une vue par page (Home, About, Poles, Pole, Catalogue, Partners, Contact, NotFound)
  data/                poles.js, catalogue.js, site.js : le contenu à modifier
  router/index.js      routes (mode hash : fonctionne sur tout hébergement statique)
  utils/contact.js     numéro WhatsApp, e-mail, génération des liens
public/favicon.svg
```

## Modifier le contenu
- Textes des pôles : `src/data/poles.js`
- Prestations du catalogue : `src/data/catalogue.js`
- Valeurs, partenaires, sujets du formulaire : `src/data/site.js`
- Numéro WhatsApp et e-mail : `src/utils/contact.js`

## Déployer
Envoyez le contenu de `dist/` sur votre hébergement (Netlify, Vercel, cPanel, GitHub Pages…).
Les adresses utilisent `#/` : aucune configuration serveur n'est nécessaire.
