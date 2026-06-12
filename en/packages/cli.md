# meraki-cli

Command-line tool for scaffolding and managing Meraki projects.

## Overview

`meraki-cli` provides three commands:

| Command | Description |
|---------|-------------|
| `meraki new` | Scaffold a new project from meraki-template |
| `meraki install` | Install a Meraki package into an existing project |
| `meraki upgrade` | Upgrade all installed Meraki packages |

## Requirements

- PHP ^8.1
- Composer

## Installation

Clone the CLI repository:

```bash
git clone https://github.com/merakilabs/meraki-cli
cd meraki-cli
composer install
```

Add `bin/meraki` to your `PATH` for global access:

```bash
# Add to ~/.zshrc or ~/.bashrc
export PATH="$PATH:/path/to/meraki-cli/bin"
```

Verify:

```bash
meraki --version
```

## Commands

### `meraki new <project-name>`

Scaffold a new Meraki project:

```bash
meraki new my-app
cd my-app
```

This command:
1. Clones `meraki-template` into `<project-name>/`
2. Updates the project name in `composer.json`
3. Runs `composer setup` (install, key generate, migrate, npm build)

### `meraki install <package>`

Install a Meraki package into an existing Laravel project:

```bash
meraki install meraki-activity
```

This command:
1. Runs `composer require merakilab/<package>`
2. Publishes migrations: `php artisan vendor:publish --tag=<package>-migrations`
3. Publishes config: `php artisan vendor:publish --tag=<package>-config`
4. Prints next steps specific to the installed package

### `meraki upgrade`

Upgrade all installed Meraki packages:

```bash
meraki upgrade
```

This command:
1. Runs `composer update merakilab/*`
2. Re-publishes updated assets (config, migrations) with `--force` for changed files
