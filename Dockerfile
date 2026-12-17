FROM node:24-alpine
WORKDIR /web-front
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
CMD ["npm", "run", "dev"]
