# Proyecto Eventos - Backend II

API REST para una Plataforma de Eventos e Inscripciones, desarrollada como proyecto final del curso Backend II.

Esta pre-entrega agrega autenticación completa: login, generación de JWT, cookie HttpOnly, ruta protegida `/current` y logout, sobre la base de registro ya implementada.

## Temática
Plataforma de Eventos e Inscripciones: permite gestionar eventos y las inscripciones (sesiones) de usuarios a dichos eventos.

## Tecnologías
- Node.js
- Express
- Mongoose (MongoDB)
- bcrypt (hash de contraseñas)
- jsonwebtoken (JWT)
- cookie-parser
- dotenv
- Módulos ESM (import/export)

## Instalación
```bash
git clone <url-del-repositorio>
cd proyecto-eventos
npm install
```

## Configuración de variables de entorno

Copiar el archivo `.env.example` a `.env` y completar los valores:

```bash
cp .env.example .env
```

Variables disponibles:

| Variable | Descripción |
|---|---|
| PORT | Puerto en el que corre el servidor |
| NODE_ENV | Entorno de ejecución (development/production) |
| MONGO_URL | URL de conexión a MongoDB |
| JWT_SECRET | Secreto usado para firmar los JWT |
| JWT_EXPIRES_IN | Tiempo de expiración del JWT (ej: `1h`) |

## Cómo ejecutar
```bash
npm start
```
o en modo desarrollo (con recarga automática):
```bash
npm run dev
```
El servidor levanta por defecto en `http://localhost:8080`.

## Estructura de carpetas
