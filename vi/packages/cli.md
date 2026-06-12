# meraki-cli

Công cụ dòng lệnh để tạo mới và quản lý các dự án Meraki.

## Tổng quan

`meraki-cli` cung cấp ba lệnh:

| Lệnh | Mô tả |
|------|-------|
| `meraki new` | Tạo dự án mới từ meraki-template |
| `meraki install` | Cài đặt Meraki package vào dự án hiện có |
| `meraki upgrade` | Nâng cấp tất cả Meraki packages đã cài |

## Yêu cầu

- PHP ^8.1
- Composer

## Cài đặt

Clone repository CLI:

```bash
git clone https://github.com/merakilabs/meraki-cli
cd meraki-cli
composer install
```

Thêm `bin/meraki` vào `PATH` để dùng toàn cục:

```bash
# Thêm vào ~/.zshrc hoặc ~/.bashrc
export PATH="$PATH:/path/to/meraki-cli/bin"
```

Kiểm tra:

```bash
meraki --version
```

## Các lệnh

### `meraki new <tên-dự-án>`

Tạo dự án Meraki mới:

```bash
meraki new my-app
cd my-app
```

Lệnh này thực hiện:
1. Clone `meraki-template` vào thư mục `<tên-dự-án>/`
2. Cập nhật tên dự án trong `composer.json`
3. Chạy `composer setup` (install, key generate, migrate, npm build)

### `meraki install <package>`

Cài đặt Meraki package vào dự án Laravel hiện có:

```bash
meraki install meraki-activity
```

Lệnh này thực hiện:
1. Chạy `composer require merakilab/<package>`
2. Publish migrations: `php artisan vendor:publish --tag=<package>-migrations`
3. Publish config: `php artisan vendor:publish --tag=<package>-config`
4. In ra các bước tiếp theo đặc thù cho package vừa cài

### `meraki upgrade`

Nâng cấp tất cả Meraki packages đã cài:

```bash
meraki upgrade
```

Lệnh này thực hiện:
1. Chạy `composer update merakilab/*`
2. Re-publish các assets đã cập nhật (config, migrations) với `--force` cho các file đã thay đổi
