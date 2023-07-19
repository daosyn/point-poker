FROM --platform=linux/amd64 node:11.15

RUN mkdir -p /var/www/dockerize-nuxt/nuxt-app
WORKDIR /var/www/dockerize-nuxt/nuxt-app

COPY package*.json ./
RUN npm install -g npm@latest
RUN npm install nuxt
RUN npm list vue
RUN npm install vue@latest
RUN npm install
RUN npm cache clean --force

COPY . .

RUN npm run build

EXPOSE 3000

ENV NUXT_HOST=0.0.0.0/0

ENV NUXT_PORT=3000

CMD [ "npm", "start" ]
