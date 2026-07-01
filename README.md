# Logistics Suite

Logistics Suite is a production-minded SaaS MVP for small and medium logistics companies. It includes a React + TypeScript frontend, an Express.js API, PostgreSQL persistence, JWT authentication, role-based permissions, and Docker support.

## Stack

- React
- TypeScript
- Tailwind CSS
- Node.js
- Express.js
- PostgreSQL
- Docker

## Local setup

1. Copy `.env.example` to `.env` and adjust the values.
2. Create the database and run `database/01-schema.sql` followed by `database/02-seed.sql`.
3. Install dependencies with `npm install`.
4. Start the API and web apps with the workspace scripts.

## Docker

1. Build and start the full stack with `docker compose up --build`.
2. The API runs on `http://localhost:4000` and the web app runs on `http://localhost:5173`.
3. The frontend is built with `VITE_API_URL=http://localhost:4000` so it can talk to the API from the browser without additional proxy config.
4. Use `DATABASE_SSL=false` in local Docker, which is already set in `docker-compose.yml`.

## Demo credentials

- Email: `admin@logistics-suite.com`
- Password: `Admin123!`

## Architecture

- `apps/api`: Express API, auth, validation, permissions, reporting endpoints.
- `apps/web`: React dashboard, tables, forms, charts, auth flow, responsive UI.
- `database`: PostgreSQL schema, seed data, and the database diagram.
- `docs`: API documentation.