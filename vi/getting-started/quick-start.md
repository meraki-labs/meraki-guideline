# Quick Start

Ghi nhật ký hành động người dùng đầu tiên — cách sử dụng Meraki đơn giản nhất từ đầu đến cuối.

## Bước 1: Publish và chạy Migrations

Package `meraki-activity` cần một bảng cơ sở dữ liệu. Publish và chạy migration:

```bash
php artisan vendor:publish --tag=meraki-activity-migrations
php artisan migrate
```

Kỳ vọng: bảng `activity_logs` được tạo trong cơ sở dữ liệu.

## Bước 2: Ghi một Activity

Mở bất kỳ controller nào và thêm lệnh ghi log. Ví dụ, `app/Http/Controllers/UserController.php`:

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
            description: 'Đã tạo tài khoản người dùng mới',
        );

        return redirect()->route('users.index');
    }
}
```

## Bước 3: Xác nhận Log

```bash
php artisan tinker
```

```php
>>> \Meraki\Activity\Models\ActivityLog::latest()->first()
```

Output kỳ vọng (rút gọn):

```
Meraki\Activity\Models\ActivityLog {
  id: 1,
  action: "user.created",
  actor_type: "App\Models\User",
  actor_id: 1,
  subject_type: "App\Models\User",
  subject_id: 2,
  description: "Đã tạo tài khoản người dùng mới",
  meta: null,
  created_at: "2026-05-24 10:00:00",
}
```

## Tiếp theo

- [meraki-activity](../packages/activity) — tài liệu facade đầy đủ và truy vấn logs
- [meraki-core](../packages/core) — permission registry và lifecycle events
- [meraki-data-safety](../packages/data-safety) — bảo vệ dữ liệu bảng trong quá trình migration
