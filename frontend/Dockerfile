# --- ETAPA 1: COMPILACIÓN (Build) ---
# Usamos una imagen de Node para compilar el proyecto
FROM node:18 AS builder

# Establece el directorio de trabajo
WORKDIR /app

# Copia los archivos de definición de paquetes
COPY package.json package-lock.json ./

# Instala todas las dependencias (incluyendo las de desarrollo)
RUN npm install --legacy-peer-deps

# Copia todo el código fuente de Angular
COPY . .

# ¡Importante! Aquí se compila tu app de Angular.
# Esto crea una carpeta 'dist/' con los archivos estáticos.
# Asegúrate de que el nombre 'aplicacionPlatinum' coincida con tu 'angular.json'
RUN npm run build -- --configuration production

# --- ETAPA 2: SERVIDOR (Serve) ---
# Requisito: No usar nginx. Usaremos un servidor de Node.
FROM node:18-slim

WORKDIR /app

# Instala 'serve', un servidor estático muy ligero
RUN npm install -g serve

# Copia SÓLO los archivos compilados de la etapa 'builder'
# ¡REVISA ESTA LÍNEA! Asegúrate de que 'aplicacionPlatinum' es el nombre 
# de tu proyecto en 'dist/'. Si tu app se llama 'frontend', cámbialo.
COPY --from=builder /app/dist/platinum .

# Expone el puerto 3000 (requisito)
EXPOSE 3000

# Comando para iniciar el servidor
# '-s' es crucial para que Angular (Single Page App) funcione
CMD ["serve", "-s", "browser", "-l", "3000"]