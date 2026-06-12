# Cài đặt Docker

Meraki sử dụng PostgreSQL 16. Package `meraki-docker` cung cấp cấu hình Docker Compose sẵn sàng sử dụng.

## Yêu cầu

[Docker Desktop](https://www.docker.com/products/docker-desktop/) đã cài đặt và đang chạy.

## Khởi động PostgreSQL

```bash
cd sources/meraki-docker
docker compose up -d
```

Output kỳ vọng:

```
[+] Running 1/1
 ✔ Container meraki-postgres  Started
```

## Thông tin kết nối

| Cài đặt | Giá trị |
|---------|---------|
| Host | `127.0.0.1` |
| Port | `5432` |
| Database | `meraki` |
| Username | `meraki` |
| Password | `secret` |

File `.env` cần chứa:

```ini
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=meraki
DB_USERNAME=meraki
DB_PASSWORD=secret
```

## Xác nhận kết nối

```bash
php artisan db:show
```

Kỳ vọng: output hiển thị `PostgreSQL 16` và tên database `meraki`.

## Dừng PostgreSQL

```bash
docker compose down
```

Dữ liệu được lưu trong Docker volume — tồn tại qua các lần restart và `docker compose down`. Để xoá dữ liệu hoàn toàn, chạy `docker compose down -v`.
