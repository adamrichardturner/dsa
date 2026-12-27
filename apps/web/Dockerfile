# syntax=docker/dockerfile:1
# Build context is the repository root, because the web app re-exports article
# content from apps/api/src/content:
#   docker build -f apps/web/Dockerfile -t kiln-web:latest .
FROM node:24-bookworm-slim AS build
WORKDIR /repo
COPY apps/web/package.json apps/web/package-lock.json apps/web/
RUN cd apps/web && npm ci
COPY apps/web apps/web
COPY apps/api/src/content apps/api/src/content
# NEXT_PUBLIC_* values are compiled into the bundle, so they are build args.
ARG NEXT_PUBLIC_GRAPHQL_URL
ENV NEXT_PUBLIC_GRAPHQL_URL=$NEXT_PUBLIC_GRAPHQL_URL NEXT_TELEMETRY_DISABLED=1
RUN cd apps/web && npm run build

FROM node:24-bookworm-slim
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
WORKDIR /app
# Tracing from the repository root keeps the monorepo layout in the output.
COPY --from=build --chown=node:node /repo/apps/web/.next/standalone ./
COPY --from=build --chown=node:node /repo/apps/web/.next/static ./apps/web/.next/static
COPY --from=build --chown=node:node /repo/apps/web/public ./apps/web/public
USER node
EXPOSE 3000
CMD ["node", "apps/web/server.js"]
