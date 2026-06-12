# Docker Setup

Meraki uses PostgreSQL 16. The `meraki-docker` package provides a ready-to-use Docker Compose configuration.

## Prerequisites

[Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

## Start PostgreSQL

```bash
cd sources/meraki-docker
docker compose up -d
```

Expected output:

```
[+] Running 1/1
 ✔ Container meraki-postgres  Started
```

## Connection Details

| Setting | Value |
|---------|-------|
| Host | `127.0.0.1` |
| Port | `5432` |
| Database | `meraki` |
| Username | `meraki` |
| Password | `secret` |

Your `.env` file should contain:

```ini
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=meraki
DB_USERNAME=meraki
DB_PASSWORD=secret
```

## Verify the Connection

```bash
php artisan db:show
```

Expected: output includes `PostgreSQL 16` and database name `meraki`.

## Stop PostgreSQL

```bash
docker compose down
```

Data is persisted in a named Docker volume — it survives restarts and `docker compose down`. To delete data permanently, run `docker compose down -v`.
