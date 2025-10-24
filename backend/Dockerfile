# Usa una imagen base oficial de Node.js (LTS - Long Term Support)
# Esto cumple el requisito de no usar 'alpine' sin justificación.
FROM node:18

# Establece el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copia los archivos de definición de paquetes PRIMERO
# Esto aprovecha el caché de Docker y no reinstala todo si solo cambias el código
COPY package.json package-lock.json ./

# Instala las dependencias de producción
RUN npm install --omit=dev

# Copia el resto del código de tu aplicación
COPY . .

# Expone el puerto que tu API usa (5000 o 8000 según tu requisito)
EXPOSE 5000

# El comando para iniciar tu aplicación
CMD ["node", "app.js"]