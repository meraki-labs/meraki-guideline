# Giới thiệu

Meraki là một **hệ sinh thái Laravel package** — tập hợp các package độc lập mở rộng ứng dụng Laravel với kiến trúc module sạch, nhất quán.

## Kiến trúc

Meraki được xây dựng xung quanh hai khái niệm:

**Core** — `merakilab/meraki-core` là nền tảng. Cung cấp các contract dùng chung, `PermissionRegistry` thu thập permissions được khai báo từ tất cả các package, và lifecycle events. Core **không** phụ thuộc vào bất kỳ Meraki package nào khác.

**Packages** — mỗi package mở rộng Core với một tính năng tập trung. Chúng phụ thuộc vào Core, khai báo permissions qua config, và không bao giờ tạo phụ thuộc vòng tròn.

```
meraki-core           ← nền tảng, không phụ thuộc Meraki khác
    ↑
meraki-activity       ← ghi nhật ký hành động
meraki-data-safety    ← bảo vệ dữ liệu migration
meraki-auth           ← xác thực (đang phát triển)
```

## Tổng quan Package

| Package | Tên Composer | Mục đích |
|---------|--------------|---------|
| `meraki-core` | `merakilab/meraki-core` | Nền tảng: registry, events, contracts |
| `meraki-activity` | `merakilab/meraki-activity` | Ghi nhật ký hành động người dùng |
| `meraki-data-safety` | `merakilab/meraki-data-safety` | Backup/restore dữ liệu migration |
| `meraki-cli` | — | CLI: `meraki new`, `install`, `upgrade` |

## Khi nào nên dùng Meraki

Meraki phù hợp khi bạn:
- Xây dựng ứng dụng Laravel cần các tính năng module, cài đặt độc lập
- Muốn có activity logging, migration an toàn dữ liệu hoặc permission metadata sẵn sàng sử dụng
- Thích các package tuân theo quy ước nhất quán (một service provider mỗi package, auto-discovery, publish tags chuẩn)
