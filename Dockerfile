# Use lightweight Node.js 18 base image
FROM node:18-alpine

WORKDIR /app

# Install production dependencies first for better layer caching
COPY package*.json ./
RUN npm install --production --no-audit --no-fund

# Copy the rest of the app source
COPY . .

EXPOSE 3000

CMD ["node", "index.js"]


