# Dockerfile (use this exact file)
FROM node:20-alpine

# Create app directory
WORKDIR /CALCULATOR_APP

# Copy package files first (leverage Docker cache)
COPY package*.json ./

# Install dependencies (runs as root inside image)
RUN npm install --production

# Copy application source
COPY . .

# Ensure node user owns app files (node exists in official image)
RUN chown -R node:node /CALCULATOR_APP

# Expose port
EXPOSE 3000

# Use non-root user
USER node

# Start app
CMD ["node", "server.js"]
