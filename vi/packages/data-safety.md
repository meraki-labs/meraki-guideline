# meraki-data-safety

Tự động backup và restore dữ liệu bảng quanh các database migration.

## Tổng quan

`meraki-data-safety` bảo vệ dữ liệu của bạn trong quá trình migration. Sử dụng trait `MigrationDataSafety` trong migration để:
- **Backup** một bảng hoặc các cột cụ thể thành snapshot JSON trước khi xóa hoặc sửa đổi
- **Restore** từ snapshot khi chạy lại migration

Tắt theo mặc định — phải được bật tường minh qua config.

## Yêu cầu

- PHP ^8.2
- Laravel ^12.0

## Cài đặt

```bash
composer require merakilab/meraki-data-safety
```

## Cấu hình

```bash
php artisan vendor:publish --tag=meraki-data-safety-config
```

File: `config/meraki-data-safety.php`

```php
return [
    'enabled' => env('MERAKI_DATA_SAFETY_ENABLED', false),
];
```

Bật trong `.env`:

```ini
MERAKI_DATA_SAFETY_ENABLED=true
```

## Sử dụng — Backup & Restore Toàn bộ Bảng

```php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Meraki\DataSafety\Traits\MigrationDataSafety;

return new class extends Migration
{
    use MigrationDataSafety;

    const BACKUP_VERSION = '2026_05_24';

    public function up(): void
    {
        Schema::create('posts', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->timestamps();
        });

        // Restore từ backup nếu có snapshot cho phiên bản này
        $this->restoreTable('posts', ['id'], self::BACKUP_VERSION);

        // Sửa sequence auto-increment của PostgreSQL sau khi restore
        DB::statement("SELECT setval('posts_id_seq', (SELECT MAX(id) FROM posts))");
    }

    public function down(): void
    {
        // Snapshot bảng trước khi xóa
        $this->backupTable('posts', ['id'], self::BACKUP_VERSION);

        Schema::dropIfExists('posts');
    }
};
```

## Sử dụng — Backup & Restore Cột Cụ thể

```php
use Meraki\DataSafety\Traits\MigrationDataSafety;

return new class extends Migration
{
    use MigrationDataSafety;

    const BACKUP_VERSION = '2026_05_24_drop_slug';

    public function up(): void
    {
        // Snapshot các cột cụ thể trước khi xóa chúng
        $this->backupColumns('posts', ['id', 'slug'], self::BACKUP_VERSION);

        Schema::table('posts', function (Blueprint $table) {
            $table->dropColumn('slug');
        });
    }

    public function down(): void
    {
        Schema::table('posts', function (Blueprint $table) {
            $table->string('slug')->nullable();
        });

        // Restore giá trị cột đã backup
        $this->restoreColumns('posts', ['id', 'slug'], self::BACKUP_VERSION);
    }
};
```

## API

| Method | Tham số | Mô tả |
|--------|---------|-------|
| `backupTable()` | `string $table, array $primaryKeys, string $version` | Snapshot toàn bộ bảng thành JSON |
| `restoreTable()` | `string $table, array $primaryKeys, string $version` | Restore từ snapshot; bỏ qua nếu không tìm thấy snapshot |
| `backupColumns()` | `string $table, array $columns, string $version` | Snapshot các cột cụ thể thành JSON |
| `restoreColumns()` | `string $table, array $columns, string $version` | Restore các cột cụ thể từ snapshot |
