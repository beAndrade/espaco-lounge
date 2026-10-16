FROM node:22-bookworm-slim AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:22-bookworm-slim

WORKDIR /app

COPY --from=build /app/dist/espaco-lounge ./dist/espaco-lounge

CMD ["node", "dist/espaco-lounge/server/server.mjs"]
