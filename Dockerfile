#Etapa 1 (compilación)
FROM node:22 AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci --cache /root/.npm --prefer-offline

COPY . .

RUN ng serve
