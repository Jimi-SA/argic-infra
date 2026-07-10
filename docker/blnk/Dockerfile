# syntax=docker/dockerfile:1
FROM node:22-alpine

WORKDIR /app

COPY package.json ./
RUN --network=host npm install

COPY server.js ./

EXPOSE 3001

CMD ["node", "server.js"]
