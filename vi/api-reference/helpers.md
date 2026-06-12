# Helpers Toàn cục

Có sẵn toàn cục sau khi `meraki-core` được cài đặt qua Composer.

---

## `get_permissions()`

Trả về tất cả permission strings đã được khai báo bởi các Meraki package đã cài.

```php
function get_permissions(): array
```

### Tham số

Không có.

### Giá trị trả về

`array` các permission strings. Trả về `[]` nếu chưa có permissions nào được khai báo.

### Ví dụ

```php
$permissions = get_permissions();
// ['blog.view', 'blog.create', 'blog.update', 'blog.delete', 'user.view', ...]

// Cách dùng phổ biến: seed permissions vào database
foreach (get_permissions() as $permission) {
    \App\Models\Permission::firstOrCreate(['name' => $permission]);
}
```

### Lưu ý

Permissions được đăng ký trong giai đoạn `boot`. Chỉ gọi `get_permissions()` sau khi ứng dụng đã boot xong:
- Trong các Artisan command
- Trong các event listener (ví dụ: `PermissionsRegistered`)
- Sau khi `AppServiceProvider::boot()` hoàn thành

Không gọi trong các `register()` method — registry sẽ trống tại thời điểm đó.
