# Runbook Google Sheet Sync JEGA CSKH

## Mục tiêu

Google Sheet là database trung gian đã chuẩn hóa. Apps Script đẩy batch row vào Twenty qua các route:

- `POST /s/jega/support-requests/batch-upsert`
- `POST /s/jega/usage-snapshots/batch-upsert`
- `POST /s/jega/gate-cards/batch-upsert`

Twenty không chủ động đọc Google Sheet trong MVP.

## Cấu hình Twenty

1. Cài private app `jega-cskh` vào workspace Twenty.
2. Set server variable `JEGA_SYNC_TOKEN` trong app config/secret.
3. Bảo đảm base URL dùng được với route `/s/jega/...`.

## Cấu hình Google Sheet

Tạo 3 sheet:

- `support_requests`
- `usage_snapshots`
- `gate_cards`

Các cột vận hành bắt buộc hoặc sẽ được Apps Script tự thêm:

- `sync_status`
- `sync_error`
- `pushed_at`
- `twenty_record_id`

Các cột khóa:

- `support_requests`: `request_id`, `customer_external_id`
- `usage_snapshots`: `snapshot_id` hoặc `customer_external_id + period`
- `gate_cards`: `external_id` hoặc `customer_external_id + month_number + name`

## Cài Apps Script

1. Mở Google Sheet > Extensions > Apps Script.
2. Dán nội dung `AppsScript.gs`.
3. Vào Project Settings > Script properties, thêm:
   - `TWENTY_BASE_URL`: ví dụ `https://crm.company.com`
   - `JEGA_SYNC_TOKEN`: cùng token với server variable trong Twenty
4. Tạo trigger:
   - Installable edit trigger: `onJegaSheetEdit`
   - Time-driven trigger mỗi 5-15 phút: `syncJegaSheets`

Time-driven trigger là job đối soát, dùng để bắt các cập nhật hàng loạt mà edit trigger có thể bỏ lỡ.

## Quy ước trạng thái sync

- `SYNCED`: row đã push và Twenty trả record id.
- `ERROR`: row lỗi schema/auth/API, xem `sync_error`.
- Row không phải `SYNCED` sẽ được push lại ở lần chạy sau.

## Manual QA

1. Sửa hoặc thêm 1 row trong `support_requests`.
2. Chạy `syncJegaSheets`.
3. Kiểm tra row có `sync_status = SYNCED` và `twenty_record_id`.
4. Mở Company tương ứng trong Twenty, kiểm tra:
   - `Lần hỗ trợ gần nhất`
   - `Có issue mở`
   - `Trạng thái chăm sóc`
5. Gửi lại cùng row, kiểm tra không tạo duplicate vì route upsert theo external id.
