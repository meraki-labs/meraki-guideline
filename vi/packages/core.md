# meraki-core

Package nền tảng của hệ sinh thái Meraki. Cung cấp shared contracts, permission registry và lifecycle events.

## Tổng quan

`meraki-core` là package Meraki duy nhất không phụ thuộc vào bất kỳ Meraki package nào khác. Tất cả các package khác đều phụ thuộc vào nó.

**Trách nhiệm:**
- Khởi động Meraki lifecycle
- Thu thập permission metadata được khai báo bởi các package khác
- Phát sinh lifecycle events để các package khác hook vào
- Cung cấp global helper `get_permissions()`

**Không có trách nhiệm:**
- Quyết định phân quyền
- Quản lý roles
- Lưu trữ permissions
- Bảo vệ routes

## Yêu cầu

- PHP ^8.2
- Laravel ^12.0

## Cài đặt

`meraki-core` đã được bao gồm trong `meraki-template`. Để thêm vào dự án Laravel hiện có:

```bash
composer require merakilab/meraki-core
```

Auto-discovery đăng ký `CoreServiceProvider` tự động. Không cần đăng ký thủ công.

## Cấu hình

```bash
php artisan vendor:publish --tag=meraki-core-config
```

File: `config/meraki-core.php`

```php
return [
    'modules' => [],
];
```

## Khai báo Permissions

Các package khai báo permissions trong file config của chúng:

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

Core thu thập tất cả mảng `permissions` từ tất cả package configs trong quá trình boot.

## Truy cập Permissions

```php
$permissions = get_permissions();

// Trả về tất cả permissions từ tất cả packages:
// ['blog.view', 'blog.create', 'blog.update', 'blog.delete', ...]
```

## Events

| Class event | Kích hoạt khi |
|-------------|--------------|
| `Meraki\Core\Events\PermissionsRegistered` | Tất cả packages đã khai báo xong permissions trong quá trình boot |

Lắng nghe trong `AppServiceProvider::boot()`:

```php
use Meraki\Core\Events\PermissionsRegistered;
use Illuminate\Support\Facades\Event;

Event::listen(PermissionsRegistered::class, function () {
    // Đồng bộ permissions vào database, xây dựng role maps, v.v.
});
```

## API

| Symbol | Loại | Mô tả |
|--------|------|-------|
| `get_permissions()` | global function | Trả về `array` tất cả permission strings đã khai báo |
| `PermissionsRegistered` | event | Được dispatch sau khi tất cả packages boot xong |

Tài liệu helper đầy đủ: [Helpers](../api-reference/helpers)
