
# Menggunakan Node.js 24 sebagai base image
FROM node:24-alpine

# Menentukan direktori kerja di dalam container
WORKDIR /app

# Menyalin file package ke container
COPY package*.json ./

# Menginstal dependencies
RUN npm ci

# Menyalin seluruh source code
COPY . .

# Build frontend React
RUN npm run build

# Menentukan environment
ENV NODE_ENV=production
ENV PORT=8787

# Memberi informasi port aplikasi
EXPOSE 8787

# Menjalankan backend Express
CMD ["npm", "run", "server"]
