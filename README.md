# 🚀 TechNova — Guide de déploiement MERN

## Architecture

```
technova/
├── backend/          → Node.js + Express + MongoDB  (Render.com)
│   ├── server.js
│   ├── models/
│   │   ├── Product.js
│   │   └── Cart.js
│   └── routes/
│       ├── products.js
│       └── cart.js
└── frontend/         → React  (GitHub Pages)
    └── src/
        ├── api.js
        ├── context/CartContext.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   ├── ProductCard.jsx
        │   └── CartDrawer.jsx
        └── pages/Home.jsx
```

---

## ÉTAPE 1 — MongoDB Atlas (base de données gratuite)

1. Allez sur [https://cloud.mongodb.com](https://cloud.mongodb.com) et créez un compte
2. Créez un cluster **M0 (gratuit)**
3. Dans **Database Access** → Ajoutez un utilisateur (notez login/mdp)
4. Dans **Network Access** → Ajoutez `0.0.0.0/0` (accès depuis partout)
5. Cliquez **Connect → Drivers** → copiez l'URI de connexion :
   ```
   mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/technova
   mongodb+srv://MatchPlay:<db_password>@matchplay.g2khj4u.mongodb.net/
   ```

---

## ÉTAPE 2 — Backend sur Render.com

1. Poussez le dossier `backend/` sur un dépôt GitHub public
2. Allez sur [https://render.com](https://render.com) → **New Web Service**
3. Connectez votre dépôt GitHub
4. Configurez :
   - **Runtime** : Node
   - **Build command** : `npm install`
   - **Start command** : `node server.js`
5. Dans **Environment Variables**, ajoutez :
   ```
   MONGO_URI = mongodb+srv://...   ← votre URI Atlas
   CLIENT_URL = https://medaminebensalem.github.io
   PORT = 5000
   ```
6. Cliquez **Deploy** → notez l'URL (ex: `https://technova-api.onrender.com`)

---

## ÉTAPE 3 — Frontend sur GitHub Pages

### 3a. Configurer l'URL de l'API
Dans `frontend/`, créez un fichier `.env` :
```
REACT_APP_API_URL=https://technova-api.onrender.com
```

### 3b. Mettre à jour `package.json`
Remplacez `votre-username` par votre vrai nom GitHub :
```json
"homepage": "https://votre-username.github.io/technova"
```

### 3c. Installer et déployer
```bash
cd frontend
npm install
npm run deploy
```
Cette commande build le projet et pousse automatiquement sur la branche `gh-pages`.

### 3d. Activer GitHub Pages
1. Allez dans votre dépôt GitHub → **Settings → Pages**
2. **Source** → Branch: `gh-pages` → `/root`
3. Sauvegardez → votre site est en ligne sur :
   ```
   https://votre-username.github.io/technova
   ```

---

## ÉTAPE 4 — Insérer les produits de démo

Une fois tout déployé, visitez votre site et cliquez sur le bouton
**"✦ Insérer les produits démo"** dans la section catalogue.

Ou directement via l'API :
```
POST https://technova-api.onrender.com/api/products/seed/demo
```

---

## API Reference

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/products` | Tous les produits |
| GET | `/api/products?category=laptop` | Filtrer par catégorie |
| GET | `/api/products/:id` | Un produit |
| POST | `/api/products` | Créer un produit |
| PUT | `/api/products/:id` | Modifier un produit |
| DELETE | `/api/products/:id` | Supprimer un produit |
| POST | `/api/products/seed/demo` | Insérer 9 produits démo |
| GET | `/api/cart/:sessionId` | Récupérer le panier |
| POST | `/api/cart/:sessionId/add` | Ajouter un article |
| PUT | `/api/cart/:sessionId/item/:productId` | Modifier la quantité |
| DELETE | `/api/cart/:sessionId/item/:productId` | Retirer un article |
| DELETE | `/api/cart/:sessionId` | Vider le panier |

---

## Développement local

```bash
# Terminal 1 — Backend
cd backend
cp .env.example .env    # remplissez avec votre MONGO_URI
npm install
npm run dev             # http://localhost:5000

# Terminal 2 — Frontend
cd frontend
cp .env.example .env    # REACT_APP_API_URL=http://localhost:5000
npm install
npm start               # http://localhost:3000
```

---

## Prochaines étapes suggérées

- [ ] Authentification utilisateur (JWT)
- [ ] Gestion des commandes
- [ ] Panel admin pour gérer les produits
- [ ] Intégration Stripe pour les paiements
- [ ] Upload d'images produits (Cloudinary)
