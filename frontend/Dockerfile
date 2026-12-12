# Build a react application
FROM node:24-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

#Install denepndencies
RUN npm ci

# Copy the source 
COPY . .

# Build production frontend
RUN npm run build

# stage 2: Nginx production image
FROM nginxinc/nginx-unprivileged:alpine AS production

# Copy custom nginx configuration 
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy react production build
COPY --from=builder --chown=101:101 /app/dist /usr/share/nginx/html

# Nginx unprivileged port
EXPOSE 8080

# start Nginx
CMD ["nginx", "-g", "daemon off;"]