# Node version select karein
FROM node:18

# Working directory set karein
WORKDIR /app

# Dependencies copy aur install karein
COPY package*.json ./
RUN npm install

# Baki saara code copy karein
COPY . .

# Port 3001 open karein (jo aapne server.js mein rakha tha)
EXPOSE 3001

# Server start karein
CMD ["node", "server.js"]