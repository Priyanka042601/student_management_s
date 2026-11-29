
# Use Node.js 24 as the base image
FROM node:24-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application source code
COPY . .

# Application port
EXPOSE 5000

# Start the application
CMD ["npm", "start"]
