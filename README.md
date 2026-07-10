# Argic Infrastructure

Docker services for local development of the Argic platform. Plug-and-play infrastructure that can be replaced with managed services in production by changing environment variables.

## Services

| Service | Image | Port | Description |
|---------|-------|------|-------------|
| `postgres` | postgres:16-alpine | 5432 | Primary database |
| `keycloak` | quay.io/keycloak/keycloak:26.1 | 8080 | OpenID Connect / auth provider |
| `blnk-mock` | custom (docker/blnk) | 3001 | Mock BLNK wallet API |

## Quick Start

```bash
# Copy environment file
cp .env.example .env

# Start all services
docker compose up -d

# Check status
docker compose ps

# View logs
docker compose logs -f
```

## Usage with local development

```bash
# Terminal 1: Start services
cd argic-infra
docker compose up -d

# Terminal 2: Start backend
cd ../argic-server
npm install
npm run dev

# Terminal 3: Start frontend
cd ../argic-client
npm install
npm run dev
```

Services are accessible on localhost ports so the backend (running locally) can connect directly:

| Service | Connection (from host) | Connection (from Docker) |
|---------|----------------------|------------------------|
| PostgreSQL | `localhost:5432` | `postgres:5432` |
| Keycloak | `localhost:8080` | `keycloak:8080` |
| BLNK Mock | `localhost:3001` | `blnk-mock:3001` |

## Commands

```bash
docker compose up -d           # Start all services in background
docker compose down            # Stop all services
docker compose down -v         # Stop and remove volumes (WARNING: deletes data)
docker compose logs -f         # Follow logs
docker compose ps              # List service status
docker compose restart <service>  # Restart a specific service
docker compose pull            # Pull latest images
```

## Environment Variables

See `.env.example` for all configurable variables. Key ones:

| Variable | Default | Description |
|----------|---------|-------------|
| `POSTGRES_USER` | `postgres` | PostgreSQL user |
| `POSTGRES_PASSWORD` | `postgres` | PostgreSQL password |
| `POSTGRES_DB` | `argic` | Default PostgreSQL database |
| `KEYCLOAK_ADMIN_USER` | `admin` | Keycloak admin console user |
| `KEYCLOAK_ADMIN_PASSWORD` | `admin` | Keycloak admin console password |

## Production

In production, replace these Docker services with managed alternatives:

| Docker Service | Managed Alternative |
|---------------|-------------------|
| postgres | AWS RDS, Google Cloud SQL, Railway PostgreSQL, Supabase |
| keycloak | Auth0, Clerk, Firebase Auth, or managed Keycloak |
| blnk-mock | Real BLNK API or your chosen wallet provider |

No code changes are needed — just update the environment variables (e.g. `DATABASE_URL`, `KEYCLOAK_ISSUER_URL`, `BLNK_API_URL`) in the server's `.env` or deployment config.
