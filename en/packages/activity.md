# meraki-activity

User activity logging with a clean, one-line facade API.

## Overview

`meraki-activity` records who did what to which resource. Each log entry captures:
- **actor** — the user or entity performing the action
- **subject** — the model being acted upon
- **action** — a dot-notation string identifying the action (e.g. `post.published`)
- **description** — a human-readable summary
- **meta** — arbitrary key-value metadata (optional)

## Requirements

- PHP ^8.2
- Laravel ^12.0
- `merakilab/meraki-core`

## Installation

```bash
composer require merakilab/meraki-activity
```

## Publish & Migrate

```bash
php artisan vendor:publish --tag=meraki-activity-migrations
php artisan migrate
```

This creates the `activity_logs` table.

## Configuration

```bash
php artisan vendor:publish --tag=meraki-activity-config
```

File: `config/meraki-activity.php`

```php
return [
    'model' => \Meraki\Activity\Models\ActivityLog::class,
];
```

## Usage

**Basic log:**

```php
use Meraki\Activity\Facades\Activity;

Activity::log(
    action: 'post.published',
    actor: $user,
    subject: $post,
    description: 'Published the blog post',
);
```

**With metadata:**

```php
Activity::log(
    action: 'order.status_changed',
    actor: auth()->user(),
    subject: $order,
    description: 'Order status updated',
    meta: ['from' => 'pending', 'to' => 'shipped'],
);
```

## Querying Logs

```php
use Meraki\Activity\Models\ActivityLog;

// All logs for a specific subject
ActivityLog::where('subject_type', Post::class)
           ->where('subject_id', $post->id)
           ->latest()
           ->get();

// All actions performed by a specific actor
ActivityLog::where('actor_type', User::class)
           ->where('actor_id', $user->id)
           ->get();

// All logs for a specific action
ActivityLog::where('action', 'post.published')->get();
```

## API

See [Activity Facade](../api-reference/activity-facade) for the full `Activity::log()` method signature and `ActivityLog` model schema.
