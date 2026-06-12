# Installation

The fastest way to start a new Meraki project is with **meraki-template** — the official Laravel skeleton that comes with all packages pre-configured.

## Prerequisites

- PHP 8.2 or higher
- Composer
- Node.js 18+
- Docker Desktop (for PostgreSQL — see [Docker Setup](./docker))

## Clone the Template

```bash
git clone https://github.com/merakilabs/meraki-template my-project
cd my-project
```

## Run Setup

```bash
composer setup
```

This single command runs in sequence:
1. `composer install` — installs PHP dependencies
2. Copies `.env.example` to `.env`
3. `php artisan key:generate` — generates the application key
4. `php artisan migrate` — runs all database migrations
5. `npm install` — installs JS dependencies
6. `npm run build` — builds frontend assets

## Start the Development Server

```bash
composer dev
```

This starts four processes concurrently:

| Process | Command | Port |
|---------|---------|------|
| server | `php artisan serve` | 8000 |
| queue | `php artisan queue:listen` | — |
| logs | `php artisan pail` | — |
| vite | `npm run dev` | 5173 |

Open `http://localhost:8000` to verify the application runs.

## Verify Meraki Packages Are Loaded

```bash
php artisan about
```

Look for the **Packages** section. You should see `meraki-core`, `meraki-activity`, and `meraki-data-safety` listed.
