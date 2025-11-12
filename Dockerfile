FROM node:20-alpine

WORKDIR /app

# Kopiraj package.json i package-lock.json
COPY package*.json ./

# Instaliraj dependencies
RUN npm install --legacy-peer-deps

# Kopiraj ceo projekat
COPY . .

# Build aplikacije
RUN npm run build

# Eksponuj port
EXPOSE 3001

# Set NODE_ENV
ENV NODE_ENV=production

# Pokreni aplikaciju
CMD ["npm", "start"]
