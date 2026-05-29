# --- Stage 1: build the Vite app
FROM node:20-alpine AS builder

WORKDIR /app

# Install deps (cached layer)
COPY package.json ./
RUN npm install --omit=dev=false

# Copy source and build
COPY . .
RUN npm run build

# --- Stage 2: serve with nginx
FROM nginx:alpine

# Replace default config with one that handles SPA fallback
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built assets
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
