# Master Fastify API

Modern authentication-ready Fastify v5 starter powered by Prisma, PostgreSQL, and Zod. It ships with JWT-based auth, secure defaults (CORS + Helmet), request validation, and a Prisma-powered user model so you can begin prototyping immediately.

## Highlights

- ⚡️ **Fastify 5** with typed request/response schemas via `fastify-type-provider-zod`
- 🛡️ **Security hardening** using Helmet, CORS, and centralized auth guards
- 🗄️ **Prisma ORM** configured for PostgreSQL, with a ready-to-run `User` model
- 🔐 **JWT authentication** helpers and bcrypt password hashing utilities
- ✅ **Zod validation** for login & registration flows with consistent error handling

## Prerequisites

- Node.js 18+ (ESM + `fastify@5`) and npm
- PostgreSQL database (local Docker container works great)

## Getting Started

```bash
git clone https://github.com/TusharVashishth/master-fastify.git
cd master-fastify
npm install

# Copy environment template and fill in secrets
cp .env.example .env

# Generate Prisma client and apply the initial migration
npx prisma generate
npx prisma migrate dev

# Start the dev server with hot reload
npm run dev
```

The API boots on the `PORT` you specify in `.env` (default logging reports the actual value). Visit `http://localhost:<PORT>/` for a quick health check.

## Environment Variables

| Name           | Required                       | Description                                             |
| -------------- | ------------------------------ | ------------------------------------------------------- |
| `APP_NAME`     | No (defaults to `Fastify App`) | Display name returned by the root route.                |
| `PORT`         | Yes                            | Port Fastify listens on; `8000` is a good local choice. |
| `JWT_SECRET`   | Yes                            | Secret used to sign JWT access tokens.                  |
| `DATABASE_URL` | Yes                            | PostgreSQL connection string used by Prisma.            |

See `.env.example` for sample values.

## Available Scripts

| Command         | Description                                 |
| --------------- | ------------------------------------------- |
| `npm run dev`   | Start the API in watch mode via `tsx`.      |
| `npm run build` | Compile TypeScript to `dist/`.              |
| `npm run start` | Run the compiled server (`dist/server.js`). |

## Database Schema

Prisma defines a `User` model (email, name, password, timestamps) stored in the `users` table. Default migration lives in `prisma/migrations/20251007162009_user_schema`.

Run additional schema changes with:

```bash
npx prisma migrate dev --name <your_migration_name>
```

## Authentication Flow

| Method | Route                | Description                                                                   |
| ------ | -------------------- | ----------------------------------------------------------------------------- |
| `POST` | `/api/auth/register` | Register a new user; hashes passwords with bcrypt and stores them via Prisma. |
| `POST` | `/api/auth/login`    | Validate credentials and return a signed JWT (7-day expiry).                  |
| `GET`  | `/api/user`          | Example protected route. Requires `Authorization: Bearer <token>` header.     |

Request payloads are validated with Zod. Validation failures respond with HTTP `422` and a standard error structure from the global error handler.

## Project Structure

```
src/
	app.ts                # Fastify instance, plugins, error handling
	server.ts             # Bootstraps Fastify
	plugins/
		db-plugin.ts        # Prisma lifecycle management
		auth-plugin.ts      # JWT guard that whitelists public routes
	routes/
		auth-route.ts       # Register & login endpoints
		user-routes.ts      # Example authenticated route
	utils/
		env.ts              # Environment variable accessors
		helper.ts           # bcrypt helpers
		jwt-config.ts       # Central JWT configuration
	validations/
		auth-validation.ts  # Zod schemas for auth flows
prisma/
	schema.prisma         # Prisma schema & datasource
```

## Testing & Linting

Formal test suites are not yet included. You can add unit tests with your preferred runner (Vitest, Jest, etc.).

## Troubleshooting

- **`Database URL must be provided`** – ensure `.env` contains a valid `DATABASE_URL` and rerun `npx prisma generate`.
- **`FST_ERR_SCH_VALIDATION_BUILD`** – means the Zod schema setup is missing; verify `app.setValidatorCompiler` / `serializerCompiler` calls run before registering routes.
- **JWT verification failures** – confirm the `Authorization` header uses the `Bearer <token>` format and that your `JWT_SECRET` matches the signing key used on login.

## Next Steps

- Add integration tests for auth flows
- Extend the Prisma schema with domain models relevant to your project
- Introduce rate limiting with `@fastify/rate-limit` for production deployments
