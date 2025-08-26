# Use Node.js as base image
FROM node:22.11.0

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json (if exists)
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application
COPY . .

# Copy .env file into the container
COPY .env .env

# Install curl for health checks
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

# Expose backend port
EXPOSE 8000

# Command to run the backend
CMD ["node", "index.js"]