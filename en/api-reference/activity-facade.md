# Activity Facade

`Meraki\Activity\Facades\Activity`

## `Activity::log()`

```php
Activity::log(
    string $action,
    Model  $actor,
    Model  $subject,
    string $description = '',
    array  $meta = [],
): ActivityLog
```

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `$action` | `string` | Yes | Dot-notation action identifier. Convention: `<resource>.<verb>`, e.g. `post.published`, `order.status_changed` |
| `$actor` | `Illuminate\Database\Eloquent\Model` | Yes | The entity performing the action |
| `$subject` | `Illuminate\Database\Eloquent\Model` | Yes | The model being acted upon |
| `$description` | `string` | No | Human-readable summary. Defaults to `''` |
| `$meta` | `array` | No | Arbitrary key-value metadata stored as JSON. Defaults to `[]` |

### Return Value

Returns the persisted `Meraki\Activity\Models\ActivityLog` instance.

### Example

```php
use Meraki\Activity\Facades\Activity;

$log = Activity::log(
    action: 'invoice.sent',
    actor: auth()->user(),
    subject: $invoice,
    description: 'Invoice emailed to customer',
    meta: ['email' => $invoice->customer_email, 'amount' => $invoice->total],
);

echo $log->id;         // 42
echo $log->created_at; // 2026-05-24 10:00:00
```

---

## `ActivityLog` Model

Class: `Meraki\Activity\Models\ActivityLog`
Table: `activity_logs`

### Schema

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| `id` | `bigint` | No | Auto-increment primary key |
| `action` | `varchar` | No | Action identifier |
| `actor_type` | `varchar` | No | Fully-qualified class name of the actor model |
| `actor_id` | `bigint` | No | Primary key of the actor |
| `subject_type` | `varchar` | No | Fully-qualified class name of the subject model |
| `subject_id` | `bigint` | No | Primary key of the subject |
| `description` | `varchar` | No | Human-readable description (empty string if omitted) |
| `meta` | `json` | Yes | Additional metadata (null if omitted) |
| `created_at` | `timestamp` | No | When the log was recorded |
| `updated_at` | `timestamp` | No | Last update timestamp |
