# CRM CSKH JEGA trên Twenty

Repo này chứa private Twenty app extension cho CRM chăm sóc khách hàng JEGA. App không sửa core Twenty và không tách thêm web demo riêng.

## Nội dung chính

- App path: `twenty-apps/internal/jega-cskh`
- Data model:
  - Company fields cho CSKH JEGA.
  - Custom object `Thẻ Gate chăm sóc`.
  - Custom object `Yêu cầu hỗ trợ`.
  - Custom object `Usage Snapshot`.
  - Task fields để tự tạo việc từ Gate, active và rating thấp.
- Sync routes:
  - `POST /s/jega/support-requests/batch-upsert`
  - `POST /s/jega/usage-snapshots/batch-upsert`
  - `POST /s/jega/gate-cards/batch-upsert`
  - `POST /s/jega/demo/seed`
- Dashboard native của Twenty:
  - `Dashboard CSKH JEGA`
  - KPI khách hàng, Gate vướng, request mở, rating thấp, active giảm/inactive.
  - Pie/bar charts theo active status, Gate status, kênh support, health theo giai đoạn.
- Google Apps Script mẫu: `twenty-apps/internal/jega-cskh/docs/google-sheet-sync/AppsScript.gs`
- Runbook sync: `twenty-apps/internal/jega-cskh/docs/google-sheet-sync/runbook.md`

## Cách dùng với Twenty

Copy thư mục `twenty-apps/internal/jega-cskh` vào monorepo Twenty tại:

```text
packages/twenty-apps/internal/jega-cskh
```

Sau đó chạy trong thư mục app:

```bash
npm install
npx twenty dev:typecheck .
npx twenty dev:build .
```

Khi sync vào workspace Twenty, cấu hình server variable:

```text
JEGA_SYNC_TOKEN=<token dùng cho Apps Script và demo seed>
```

Seed data demo:

```bash
curl -X POST "$TWENTY_BASE_URL/s/jega/demo/seed" \
  -H "Authorization: Bearer $JEGA_SYNC_TOKEN"
```

Route seed dùng cùng mapper/upsert với Google Sheet nên dữ liệu demo đi qua đúng logic thật: tạo Company, Gate, Support Request, Usage Snapshot và Task cảnh báo.

## Verification

Đã chạy trên app:

```bash
npm run test
npx twenty dev:typecheck .
npx twenty dev:build .
```
