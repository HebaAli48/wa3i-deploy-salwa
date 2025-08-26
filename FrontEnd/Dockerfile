# Use an official Node image to build the app
FROM node:22.11.0 AS builder

# Set working directory
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm install

# Copy the rest of the application
COPY . .

# Build the Vite app
RUN npm run build

# Production image using a lightweight static file server
FROM node:22.11.0 AS runner

# Install `serve` to serve the static files
RUN npm install -g serve

# Copy built files from the builder stage
COPY --from=builder /app/dist /app/dist

# Set working directory to serve from
WORKDIR /app

# Expose port 3000 to match docker-compose mapping
EXPOSE 8080

# Serve the built app on port 3000
CMD ["serve", "-s", "dist", "-l", "8080"]


# # Stage 1: Build React app
# FROM node:22.11.0 AS build

# # Set working directory
# WORKDIR /app

# # Copy package.json and package-lock.json to install dependencies
# COPY package.json package-lock.json ./

# # Install dependencies
# RUN npm install

# # Copy the entire project to the container
# COPY . .

# # Build the application
# RUN npm run build

# # Stage 2: Serve with Nginx
# FROM nginx:alpine

# # Copy built files from the build stage to the Nginx html directory
# COPY --from=build /app/dist /usr/share/nginx/html

# # Expose port 80
# EXPOSE 80

# # Start Nginx server //
# CMD ["nginx", "-g", "daemon off;"]