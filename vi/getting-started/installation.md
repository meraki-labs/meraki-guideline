# Cài đặt

Cách nhanh nhất để bắt đầu dự án Meraki mới là sử dụng **meraki-template** — Laravel skeleton chính thức đã cấu hình sẵn tất cả packages.

## Yêu cầu

- PHP 8.2 trở lên
- Composer
- Node.js 18+
- Docker Desktop (cho PostgreSQL — xem [Cài đặt Docker](./docker))

## Clone Template

```bash
git clone https://github.com/merakilabs/meraki-template my-project
cd my-project
```

## Chạy Setup

```bash
composer setup
```

Lệnh này chạy tuần tự:
1. `composer install` — cài đặt PHP dependencies
2. Sao chép `.env.example` thành `.env`
3. `php artisan key:generate` — tạo application key
4. `php artisan migrate` — chạy tất cả database migrations
5. `npm install` — cài đặt JS dependencies
6. `npm run build` — build frontend assets

## Khởi động Development Server

```bash
composer dev
```

Lệnh này khởi động bốn tiến trình đồng thời:

| Tiến trình | Lệnh | Cổng |
|------------|------|------|
| server | `php artisan serve` | 8000 |
| queue | `php artisan queue:listen` | — |
| logs | `php artisan pail` | — |
| vite | `npm run dev` | 5173 |

Mở `http://localhost:8000` để xác nhận ứng dụng chạy được.

## Xác nhận Meraki Packages Đã Tải

```bash
php artisan about
```

Tìm phần **Packages**. Bạn sẽ thấy `meraki-core`, `meraki-activity` và `meraki-data-safety` được liệt kê.
