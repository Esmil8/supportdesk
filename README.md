# SupportDesk Lite

Sistema de gestión de tickets de soporte técnico para la asignatura Programación III (ITLA).

## Stack

- Backend: Node.js, Express, TypeScript, Prisma.
- Base de datos: PostgreSQL 16.
- Frontend: React, TypeScript, Vite, React Router.
- Pruebas E2E: Python, Pytest, Selenium con Page Object Model.

## Estructura

```
supportdesk-backend/   API REST, Prisma y seed de usuarios demo
supportdesk-frontend/  Aplicación React
tests/                 Harness E2E de Selenium
docs/                  Arquitectura, patrones, sprints y estrategia Git
docker-compose.yml     PostgreSQL local
```

## Requisitos

- Node.js 20 o superior.
- Docker con Docker Compose.
- Python 3.10 o superior (solo para pruebas E2E).

## Puesta en marcha

1. Levantar la base de datos:

```bash
docker compose up -d
```

2. Configurar y arrancar el backend:

```bash
cd supportdesk-backend
cp .env.example .env
npm install
npx prisma db push
npm run db:seed
npm run dev
```

3. Configurar y arrancar el frontend:

```bash
cd supportdesk-frontend
cp .env.example .env
npm install
npm run dev
```

Frontend en `http://localhost:5173` y API en `http://localhost:3000/api`.

## Usuarios demo

| Correo          | Contraseña | Rol         |
| --------------- | ---------- | ----------- |
| admin@test.com  | 123456     | ADMIN       |
| agent@test.com  | 123456     | AGENTE      |
| req@test.com    | 123456     | SOLICITANTE |

Estos usuarios los crea `npm run db:seed` y son solo para desarrollo.

## Pruebas E2E

Con backend, frontend y base de datos en ejecución:

```bash
cd tests
pip install -r requirements.txt
pytest
```

## Ramas y commits

- `main`: base estable del proyecto.
- `feature/hu-NN-descripcion`: una rama por historia de usuario.
- Los commits siguen Conventional Commits en español: `feat`, `fix`, `test`, `docs`, `chore`.

## Documentación

La carpeta `docs/` contiene:

- `01-arquitectura.md`
- `02-patrones-diseno.md`
- `03-estilo-codigo.md`
- `05-testing-e2e-harness.md`
- `06-estrategia-git.md`
- `07-ruta-sprints.md`
