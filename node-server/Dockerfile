FROM node:24-alpine3.22

WORKDIR /app

COPY package*.json ./

RUN npm i

COPY . .

CMD ["node", "src/server.js"]