# meraki-core

Foundation package of the Meraki ecosystem. Provides shared contracts, a permission registry, and lifecycle events.

## Overview

`meraki-core` is the only Meraki package with no dependencies on other Meraki packages. All other packages depend on it.

**Responsibilities:**
- Boot the Meraki lifecycle
- Collect permission metadata declared by other packages
- Emit lifecycle events that other packages can hook into
- Provide the `get_permissions()` global helper

**Not responsible for:**
- Authorization decisions
- Role management
- Permission persistence
- Route protection

## Requirements

- PHP ^8.2
- Laravel ^12.0

## Installation

`meraki-core` is already included in `meraki-template`. To add it to an existing Laravel project:

```bash
composer require merakilab/meraki-core
```

Auto-discovery registers `CoreServiceProvider` automatically. No manual registration needed.

## Configuration

```bash
php artisan vendor:publish --tag=meraki-core-config
```

File: `config/meraki-core.php`

```php
return [
    'modules' => [],
];
```

## Declaring Permissions

Packages declare their permissions in their own config file:

```php
// config/meraki-blog.php
return [
    'permissions' => [
        'blog.view',
        'blog.create',
        'blog.update',
        'blog.delete',
    ],
];
```

Core collects all `permissions` arrays from all package configs at boot time.

## Accessing Permissions

```php
$permissions = get_permissions();

// Returns all permissions from all packages:
// ['blog.view', 'blog.create', 'blog.update', 'blog.delete', ...]
```

## Events

| Event class | Fired when |
|-------------|-----------|
| `Meraki\Core\Events\PermissionsRegistered` | All packages have finished declaring permissions during boot |

Listen in `AppServiceProvider::boot()`:

```php
use Meraki\Core\Events\PermissionsRegistered;
use Illuminate\Support\Facades\Event;

Event::listen(PermissionsRegistered::class, function () {
    // Sync permissions to database, build role maps, etc.
});
```

## API

| Symbol | Type | Description |
|--------|------|-------------|
| `get_permissions()` | global function | Returns `array` of all declared permission strings |
| `PermissionsRegistered` | event | Dispatched after all packages boot |

Full helper documentation: [Helpers](../api-reference/helpers)
