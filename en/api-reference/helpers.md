# Global Helpers

Available globally after `meraki-core` is installed via Composer.

---

## `get_permissions()`

Returns all permission strings declared by installed Meraki packages.

```php
function get_permissions(): array
```

### Parameters

None.

### Return Value

`array` of permission strings. Returns `[]` if no permissions have been declared.

### Example

```php
$permissions = get_permissions();
// ['blog.view', 'blog.create', 'blog.update', 'blog.delete', 'user.view', ...]

// Typical use: seed permissions to database
foreach (get_permissions() as $permission) {
    \App\Models\Permission::firstOrCreate(['name' => $permission]);
}
```

### Notes

Permissions are registered during the `boot` phase. Call `get_permissions()` only after the application has fully booted:
- Inside Artisan commands
- Inside event listeners (e.g. `PermissionsRegistered`)
- After `AppServiceProvider::boot()` completes

Do not call it inside `register()` methods — the registry will be empty at that point.
