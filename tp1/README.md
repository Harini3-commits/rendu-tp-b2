# TP1 — Réparer une image Docker cassée

## Objectif du TP
Corriger un Dockerfile Node.js pour le rendre adapté à la production : image légère (< 200MB), absence de secrets, exécution non-root et cache Docker optimisé.

## Problèmes identifiés
Le détail complet du diagnostic se trouve dans `reponses_tp1.pdf`.

### Résumé des problèmes
- Secrets (`API_KEY`, `DB_PASSWORD`, `DB_HOST`) codés en dur dans le Dockerfile.
- Mauvais usage du cache Docker : `COPY . .` avant `RUN npm install`.
- Image de base trop lourde (`node:18`).
- Container exécuté en root, car aucun `USER` n’est défini.
- Installation d’outils système inutiles (`curl`, `wget`, `vim`, `git`, `htop`, `net-tools`).
- Absence de fichier `.dockerignore`, ce qui envoie tout le dossier dans l’image.

## Corrections apportées
- Passage à `FROM node:18-alpine` pour utiliser une image plus légère.
- Utilisation du pattern `COPY package*.json ./` puis `RUN npm install` pour profiter du cache Docker.
- Suppression des variables d’environnement contenant des secrets dans le Dockerfile.
- Ajout d’un fichier `.dockerignore` pour exclure `node_modules`, `.git`, `.env`, les logs et autres fichiers inutiles.
- Création de `/app/data` avec les bons droits avant de passer en utilisateur non-root.
- Exécution du conteneur avec `USER node`.

## Dockerfile final
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

RUN mkdir -p /app/data && chown -R node:node /app

EXPOSE 3000

USER node

CMD ["node", "dist/index.js"]
```

## Fichier `.dockerignore`
```dockerignore
node_modules
.git
.env
*.log
tp1-enonce.docx
```

## Commandes utilisées pour les tests
- `docker build -t tp1:corrige .`
- `docker run --rm -p 3000:3000 tp1:corrige`
- `docker run --rm tp1:corrige whoami`
- `docker images tp1:corrige`
- `docker inspect tp1:corrige --format '{{range .Config.Env}}{{println .}}{{end}}'`

## Résultats obtenus
- L’application répond correctement sur `http://localhost:3000`.
- Le container s’exécute avec l’utilisateur `node`.
- L’image finale fait environ 193 MB.
- Aucun secret n’apparaît dans les variables d’environnement de l’image.