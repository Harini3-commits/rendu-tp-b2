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