# TP3 — Conteneurisation de TaskFlow

## Objectif du TP
Conteneuriser une application TaskFlow composée d’un backend Node.js, d’un frontend statique et d’un cache Redis, puis la lancer entièrement avec une seule commande Docker Compose.

## Structure du projet
```text
tp3/
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── Dockerfile
│   └── index.html
├── docker-compose.yml
├── .env.example
├── .dockerignore
└── README.md
```

## Services mis en place
### backend
- Image de base : `node:20-alpine`
- Port interne : 3001 (variable `BACKEND_PORT`)
- Communique avec Redis via `REDIS_HOST=cache` et `REDIS_PORT=6379`

### frontend
- Image de base : `nginx:alpine`
- Sert les fichiers statiques sur le port 80
- Exposé sur l’hôte en `http://localhost:8080`

### cache
- Image : `redis:7-alpine`
- Non exposé sur l’hôte
- Volume nommé `redis_data` pour persister les données si nécessaire

## Fichier `.env.example`
```env
BACKEND_PORT=3001
REDIS_HOST=cache
REDIS_PORT=6379
REDIS_PASSWORD=change-me-if-needed
```

## Fichier `.dockerignore`
```dockerignore
node_modules
.git
.env
*.log
dist
build
```

## Commandes utilisées
```bash
docker compose up --build
docker compose ps
docker compose logs -f
docker compose down
docker compose up -d
```

## Tests effectués
- Frontend accessible sur `http://localhost:8080`
- Backend accessible sur `http://localhost:3001/health` (réponse `{"status":"ok"}`)
- Redis accessible uniquement depuis le backend (aucun port Redis publié sur l’hôte)
- Les conteneurs `tp3-backend`, `tp3-frontend` et `tp3-cache` sont `Up` (`docker compose ps`)

## Résultat
L’application TaskFlow est entièrement conteneurisée. Toute la stack se lance avec une seule commande `docker compose up --build` à partir du dossier `tp3/`.