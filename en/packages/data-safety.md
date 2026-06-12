# meraki-data-safety

Automatically back up and restore table data around database migrations.

## Overview

`meraki-data-safety` protects your data during migrations. Use the `MigrationDataSafety` trait in your migration to:
- **Backup** a table or specific columns to a JSON snapshot before dropping or modifying
- **Restore** from the snapshot when re-running the migration

Disabled by default — must be explicitly enabled via config.

## Requirements

- PHP ^8.2
- Laravel ^12.0

## Installation

```bash
composer require merakilab/meraki-data-safety
```

## Configuration

```bash
php artisan vendor:publish --tag=meraki-data-safety-config
```

File: `config/meraki-data-safety.php`

```php
return [
    'enabled' => env('MERAKI_DATA_SAFETY_ENABLED', false),
];
```

Enable in `.env`:

```ini
MERAKI_DATA_SAFETY_ENABLED=true
```

## Usage — Backup & Restore an Entire Table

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

        // Restore from backup if a snapshot exists for this version
        $this->restoreTable('posts', ['id'], self::BACKUP_VERSION);

        // Fix PostgreSQL auto-increment sequence after restoring data
        DB::statement("SELECT setval('posts_id_seq', (SELECT MAX(id) FROM posts))");
    }

    public function down(): void
    {
        // Snapshot the table before dropping it
        $this->backupTable('posts', ['id'], self::BACKUP_VERSION);

        Schema::dropIfExists('posts');
    }
};
```

## Usage — Backup & Restore Specific Columns

```php
use Meraki\DataSafety\Traits\MigrationDataSafety;

return new class extends Migration
{
    use MigrationDataSafety;

    const BACKUP_VERSION = '2026_05_24_drop_slug';

    public function up(): void
    {
        // Snapshot specific columns before removing them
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

        // Restore the backed-up column values
        $this->restoreColumns('posts', ['id', 'slug'], self::BACKUP_VERSION);
    }
};
```

## API

| Method | Parameters | Description |
|--------|-----------|-------------|
| `backupTable()` | `string $table, array $primaryKeys, string $version` | Snapshot entire table to JSON |
| `restoreTable()` | `string $table, array $primaryKeys, string $version` | Restore from snapshot; silently skips if no snapshot found |
| `backupColumns()` | `string $table, array $columns, string $version` | Snapshot specific columns to JSON |
| `restoreColumns()` | `string $table, array $columns, string $version` | Restore specific columns from snapshot |
