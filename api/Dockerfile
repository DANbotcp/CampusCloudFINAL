# Base Linux con Node.js 22
FROM node:22-bookworm-slim

# Directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm ci

# Copiar codigo fuente
COPY src/ ./src/

# Puerto de la API
EXPOSE 3000

# Iniciar aplicacion
CMD ["npm", "start"]