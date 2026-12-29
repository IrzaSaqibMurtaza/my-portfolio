FROM node:24-alpine

WORKDIR /app

COPY package.json ./
COPY server.js ./
COPY index.html ./

EXPOSE 3000

CMD ["npm", "start"]