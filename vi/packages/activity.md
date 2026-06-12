# meraki-activity

Ghi nhật ký hành động người dùng với API facade gọn gàng, một dòng code.

## Tổng quan

`meraki-activity` ghi lại ai đã làm gì với tài nguyên nào. Mỗi bản ghi log chứa:
- **actor** — người dùng hoặc entity thực hiện hành động
- **subject** — model bị tác động
- **action** — chuỗi dot-notation định danh hành động (ví dụ: `post.published`)
- **description** — mô tả ngắn gọn dễ đọc
- **meta** — metadata key-value tùy ý (tùy chọn)

## Yêu cầu

- PHP ^8.2
- Laravel ^12.0
- `merakilab/meraki-core`

## Cài đặt

```bash
composer require merakilab/meraki-activity
```

## Publish & Migrate

```bash
php artisan vendor:publish --tag=meraki-activity-migrations
php artisan migrate
```

Lệnh này tạo bảng `activity_logs`.

## Cấu hình

```bash
php artisan vendor:publish --tag=meraki-activity-config
```

File: `config/meraki-activity.php`

```php
return [
    'model' => \Meraki\Activity\Models\ActivityLog::class,
];
```

## Sử dụng

**Log cơ bản:**

```php
use Meraki\Activity\Facades\Activity;

Activity::log(
    action: 'post.published',
    actor: $user,
    subject: $post,
    description: 'Đã xuất bản bài viết',
);
```

**Kèm metadata:**

```php
Activity::log(
    action: 'order.status_changed',
    actor: auth()->user(),
    subject: $order,
    description: 'Đã cập nhật trạng thái đơn hàng',
    meta: ['from' => 'pending', 'to' => 'shipped'],
);
```

## Truy vấn Logs

```php
use Meraki\Activity\Models\ActivityLog;

// Tất cả logs cho một subject cụ thể
ActivityLog::where('subject_type', Post::class)
           ->where('subject_id', $post->id)
           ->latest()
           ->get();

// Tất cả hành động của một actor cụ thể
ActivityLog::where('actor_type', User::class)
           ->where('actor_id', $user->id)
           ->get();

// Tất cả logs cho một action cụ thể
ActivityLog::where('action', 'post.published')->get();
```

## API

Xem [Activity Facade](../api-reference/activity-facade) để biết đầy đủ signature của `Activity::log()` và schema model `ActivityLog`.
