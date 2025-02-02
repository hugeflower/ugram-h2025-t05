# syntax=docker/dockerfile:1

ARG NODE_VERSION=22.13.0

FROM node:${NODE_VERSION}-alpine

WORKDIR /src/app

COPY package.json package-lock.json ./

RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev",  "--", "--host", "0.0.0.0", "--port", "3000"]
