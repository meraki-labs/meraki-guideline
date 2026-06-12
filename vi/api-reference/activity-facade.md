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

### Tham số

| Tham số | Kiểu | Bắt buộc | Mô tả |
|---------|------|----------|-------|
| `$action` | `string` | Có | Định danh hành động dạng dot-notation. Quy ước: `<resource>.<verb>`, ví dụ: `post.published`, `order.status_changed` |
| `$actor` | `Illuminate\Database\Eloquent\Model` | Có | Entity thực hiện hành động |
| `$subject` | `Illuminate\Database\Eloquent\Model` | Có | Model bị tác động |
| `$description` | `string` | Không | Mô tả ngắn gọn dễ đọc. Mặc định: `''` |
| `$meta` | `array` | Không | Metadata key-value tùy ý, lưu dưới dạng JSON. Mặc định: `[]` |

### Giá trị trả về

Trả về instance `Meraki\Activity\Models\ActivityLog` đã được lưu vào database.

### Ví dụ

```php
use Meraki\Activity\Facades\Activity;

$log = Activity::log(
    action: 'invoice.sent',
    actor: auth()->user(),
    subject: $invoice,
    description: 'Đã gửi hóa đơn qua email cho khách hàng',
    meta: ['email' => $invoice->customer_email, 'amount' => $invoice->total],
);

echo $log->id;         // 42
echo $log->created_at; // 2026-05-24 10:00:00
```

---

## Model `ActivityLog`

Class: `Meraki\Activity\Models\ActivityLog`
Bảng: `activity_logs`

### Schema

| Cột | Kiểu | Nullable | Mô tả |
|-----|------|----------|-------|
| `id` | `bigint` | Không | Primary key tự tăng |
| `action` | `varchar` | Không | Định danh hành động |
| `actor_type` | `varchar` | Không | Fully-qualified class name của actor model |
| `actor_id` | `bigint` | Không | Primary key của actor |
| `subject_type` | `varchar` | Không | Fully-qualified class name của subject model |
| `subject_id` | `bigint` | Không | Primary key của subject |
| `description` | `varchar` | Không | Mô tả dễ đọc (chuỗi rỗng nếu bỏ qua) |
| `meta` | `json` | Có | Metadata bổ sung (null nếu bỏ qua) |
| `created_at` | `timestamp` | Không | Thời điểm ghi log |
| `updated_at` | `timestamp` | Không | Thời điểm cập nhật cuối |
