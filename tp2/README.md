# TP2 — Docker Compose : stack multi-services

## Objectif du TP
Créer une stack Docker Compose qui lance ensemble :
- une API Node.js,
- une base PostgreSQL,
- un frontend Nginx,
- Adminer.

## Structure du projet
```text
tp2/
├── api/
│   ├── Dockerfile
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── Dockerfile
│   └── index.html
├── docker-compose.yml
├── .env
└── README.md
```

## Services mis en place
### database
- Image : `postgres:16-alpine`
- Volume nommé : `db_data`
- Pas de port publié vers l’hôte

### api
- Build depuis `./api`
- Port : `3000:3000`
- Connexion à la base via `database`
- Redémarrage : `restart: on-failure`

### frontend
- Build depuis `./frontend`
- Port : `8080:80`

### adminer
- Image : `adminer`
- Port : `8081:8080`
- Serveur par défaut : `database`

## Variables d’environnement
Fichier `.env` utilisé :
```env
DB_NAME=tp2db
DB_USER=tp2user
DB_PASSWORD=change-me
```

## Commandes utilisées
```bash
docker compose up --build   ← lancement de l'application
docker compose ps
docker compose logs -f
docker compose down
docker compose up -d
```

## Tests effectués
- Le frontend répond sur `http://localhost:8080`
- L’API répond sur `http://localhost:3000/health`
- Adminer s’ouvre sur `http://localhost:8081`
- La base PostgreSQL reste interne au réseau Docker
- Les données sont persistées grâce au volume `db_data`

## Résultat
La stack fonctionne correctement et tous les services communiquent ensemble via Docker Compose.