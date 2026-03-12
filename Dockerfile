FROM node:22-bookworm-slim

# Install Chromium from apt — this pulls in all required system libraries automatically.
# We use the system Chromium instead of Puppeteer's bundled download to avoid
# missing shared library errors in slim container environments.
RUN apt-get update && apt-get install -y \
    chromium \
    --no-install-recommends \
    && rm -rf /var/lib/apt/lists/*

# Tell Puppeteer to skip its own Chrome download and use the system Chromium instead
ENV PUPPETEER_SKIP_DOWNLOAD=true
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

WORKDIR /app

# Copy and install server dependencies
COPY server/package.json ./server/
RUN npm install --prefix server

# Copy and install client dependencies
COPY client/package.json ./client/
RUN npm install --prefix client

# Copy source files
COPY server/ ./server/
COPY client/ ./client/

# Build the React frontend into client/dist/
RUN npm run build --prefix client

EXPOSE 3001

CMD ["node", "server/index.js"]
