#Etapa 1 (compilación)
FROM node:22 AS build

WORKDIR /app

COPY . .

RUN npm install

RUN npm run build

# Etapa 2 (despliegue)
FROM nginx

COPY nginx/nginx.conf /etc/nginx/nginx.conf

RUN rm -rf /usr/share/nginx/html/*

COPY --from=build /app/dist/hla-frontend/browser /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off"]
