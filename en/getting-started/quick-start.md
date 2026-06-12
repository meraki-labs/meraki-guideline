# Quick Start

Log your first user activity — the simplest end-to-end use of Meraki.

## Step 1: Publish and Run Migrations

The `meraki-activity` package needs a database table. Publish and run the migration:

```bash
php artisan vendor:publish --tag=meraki-activity-migrations
php artisan migrate
```

Expected: `activity_logs` table is created in the database.

## Step 2: Log an Activity

Open any controller and add a log call. For example, `app/Http/Controllers/UserController.php`:

```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Meraki\Activity\Facades\Activity;

class UserController extends Controller
{
    public function store(Request $request)
    {
        $user = User::create($request->validated());

        Activity::log(
            action: 'user.created',
            actor: auth()->user(),
            subject: $user,
            description: 'Created a new user account',
        );

        return redirect()->route('users.index');
    }
}
```

## Step 3: Verify the Log

```bash
php artisan tinker
```

```php
>>> \Meraki\Activity\Models\ActivityLog::latest()->first()
```

Expected output (abbreviated):

```
Meraki\Activity\Models\ActivityLog {
  id: 1,
  action: "user.created",
  actor_type: "App\Models\User",
  actor_id: 1,
  subject_type: "App\Models\User",
  subject_id: 2,
  description: "Created a new user account",
  meta: null,
  created_at: "2026-05-24 10:00:00",
}
```

## Next Steps

- [meraki-activity](../packages/activity) — full facade documentation and querying logs
- [meraki-core](../packages/core) — permission registry and lifecycle events
- [meraki-data-safety](../packages/data-safety) — protect table data during migrations
