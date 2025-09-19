FROM node:20-alpine
WORKDIR /app
COPY package*.json next.config.js ./
COPY . .
RUN npm install --production && npm run build
EXPOSE 3000
CMD ["npm", "start"]