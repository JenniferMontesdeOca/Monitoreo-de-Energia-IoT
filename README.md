# IoT Energy Monitor — versión de desarrollo estable

Esta versión está preparada para levantar rápido en Windows sin pelear con Auth0 durante el desarrollo.
La integración con Auth0 sigue en el código, pero por defecto viene desactivada para que primero puedas correr el dashboard, la API, PostgreSQL y el simulador.

## Requisitos
- Docker Desktop
- Node.js 20+

## 1) Base de datos
Desde la raíz del proyecto:

```bash
docker-compose up -d
```

La base queda publicada en `127.0.0.1:5433`.

## 2) Backend
```bash
cd backend
npm install
copy .env.example .env
npx prisma generate
npx prisma migrate dev --name init
node prisma/seed.js
npm run dev
```

## 3) Frontend
En otra terminal:

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Abre `http://localhost:5173`.

## 4) Simulador
En otra terminal:

```bash
cd backend
npm run simulate
```

## Modo Auth0 real
Si luego quieres activar Auth0:

### backend/.env
```env
AUTH_ENABLED=true
SOCKET_AUTH_ENABLED=true
AUTH0_DOMAIN=tu-tenant.us.auth0.com
AUTH0_AUDIENCE=https://iot-energy-api
AUTH0_ISSUER_BASE_URL=https://tu-tenant.us.auth0.com/
```

### frontend/.env
```env
VITE_AUTH_ENABLED=true
VITE_SOCKET_AUTH_ENABLED=true
VITE_AUTH0_DOMAIN=tu-tenant.us.auth0.com
VITE_AUTH0_CLIENT_ID=TU_CLIENT_ID
VITE_AUTH0_AUDIENCE=https://iot-energy-api
```

Y en Auth0 agrega estas URLs:
- Allowed Callback URLs: `http://localhost:5173`
- Allowed Logout URLs: `http://localhost:5173`
- Allowed Web Origins: `http://localhost:5173`

## Notas
- Esta versión evita que el desarrollo se bloquee por problemas de JWT mientras montas el dashboard.
- En modo desarrollo, la API y el socket no exigen token.
- El proyecto sigue usando PostgreSQL, Prisma, Express, Socket.io y React.
