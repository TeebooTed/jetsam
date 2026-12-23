# The Jetsam hub. Runs on amd64 and arm64, as an ordinary user, with everything it keeps in /data.
FROM node:22-slim AS build
WORKDIR /app
RUN npm install --global pnpm@10.28.0
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev && rm -rf steelmerc popblock alleyrunner mockups _tools test examples

FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production JETSAM_DATA=/data
COPY --from=build /app ./
RUN mkdir /data && chown node:node /data
VOLUME /data
USER node
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=4s --start-period=10s CMD ["node", "-e", "fetch('http://127.0.0.1:'+(process.env.JETSAM_PORT||8080)+'/healthz').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"]
CMD ["node", "server/port.mjs"]
