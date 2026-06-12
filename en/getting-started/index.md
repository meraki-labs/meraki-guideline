# Introduction

Meraki is a **Laravel package ecosystem** — a collection of independent packages that extend Laravel applications with clean, modular architecture.

## Architecture

Meraki is built around two concepts:

**Core** — `merakilab/meraki-core` is the foundation. It provides shared contracts, a `PermissionRegistry` that aggregates declared permissions from all packages, and lifecycle events. Core does **not** depend on any other Meraki package.

**Packages** — each package extends Core with a focused feature. They depend on Core, declare permissions via config, and never create circular dependencies.

```
meraki-core           ← foundation, no Meraki dependencies
    ↑
meraki-activity       ← activity logging
meraki-data-safety    ← migration data protection
meraki-auth           ← authentication (in development)
```

## Package Overview

| Package | Composer name | Purpose |
|---------|---------------|---------|
| `meraki-core` | `merakilab/meraki-core` | Foundation: registry, events, contracts |
| `meraki-activity` | `merakilab/meraki-activity` | User activity logging |
| `meraki-data-safety` | `merakilab/meraki-data-safety` | Migration data backup/restore |
| `meraki-cli` | — | CLI: `meraki new`, `install`, `upgrade` |

## When to Use Meraki

Meraki is a good fit when you:
- Build Laravel applications that need modular, independently installable features
- Want activity logging, data-safe migrations, or permission metadata out of the box
- Prefer packages that follow consistent conventions (one service provider per package, auto-discovery, standard publish tags)
