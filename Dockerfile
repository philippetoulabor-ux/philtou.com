FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json .gitmodules ./
COPY index.html ./index.html
COPY previews ./previews
COPY scripts ./scripts
COPY apps/ar-archive/package.json apps/ar-archive/package-lock.json ./apps/ar-archive/
RUN npm install && npm install --prefix apps/ar-archive
COPY apps/ar-archive ./apps/ar-archive
RUN npm run build

# /home und /archive sind eigene Projekte: HOME_URL und ARCHIVE_URL beim Start setzen.
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/index.html ./index.html
COPY --from=builder /app/previews ./previews
COPY --from=builder /app/scripts/gateway.mjs ./scripts/gateway.mjs
COPY --from=builder /app/scripts/lan-address.mjs ./scripts/lan-address.mjs

EXPOSE 3000
CMD ["node", "scripts/gateway.mjs"]
