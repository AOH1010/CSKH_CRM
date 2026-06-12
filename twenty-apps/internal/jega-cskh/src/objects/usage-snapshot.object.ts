import { defineObject, FieldType } from 'twenty-sdk/define';

import { JEGA_ACTIVE_STATUS_OPTIONS, JegaActiveStatus } from 'src/constants/options';
import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineObject({
  universalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.usageSnapshot,
  nameSingular: 'jegaUsageSnapshot',
  namePlural: 'jegaUsageSnapshots',
  labelSingular: 'Usage Snapshot',
  labelPlural: 'Usage Snapshot',
  description:
    'Ảnh chụp dữ liệu active đã chuẩn hóa từ hệ thống sản phẩm/CRM khác.',
  icon: 'IconActivity',
  labelIdentifierFieldMetadataUniversalIdentifier:
    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.name,
  fields: [
    {
      universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.name,
      type: FieldType.TEXT,
      label: 'Tên snapshot',
      description: 'Tên ngắn để nhận diện kỳ dữ liệu.',
      icon: 'IconActivity',
      name: 'name',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.snapshotId,
      type: FieldType.TEXT,
      label: 'ID snapshot',
      description: 'Khóa idempotency của snapshot active.',
      icon: 'IconKey',
      name: 'snapshotId',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.customerExternalId,
      type: FieldType.TEXT,
      label: 'Mã KH JEGA',
      description: 'Mã khách hàng JEGA dùng để nối với Company.',
      icon: 'IconId',
      name: 'customerExternalId',
    },
    {
      universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.source,
      type: FieldType.TEXT,
      label: 'Nguồn',
      description: 'Hệ thống nguồn của dữ liệu active.',
      icon: 'IconDatabase',
      isNullable: true,
      name: 'source',
    },
    {
      universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.period,
      type: FieldType.TEXT,
      label: 'Kỳ dữ liệu',
      description: 'Kỳ dữ liệu, ví dụ 2026-W24 hoặc 2026-06.',
      icon: 'IconCalendarStats',
      isNullable: true,
      name: 'period',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.measuredAt,
      type: FieldType.DATE_TIME,
      label: 'Thời điểm đo',
      description: 'Thời điểm hệ thống đo dữ liệu active.',
      icon: 'IconClock',
      isNullable: true,
      defaultValue: null,
      name: 'measuredAt',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.activeStatus,
      type: FieldType.SELECT,
      label: 'Active status',
      description: 'Trạng thái active tại kỳ dữ liệu.',
      icon: 'IconActivityHeartbeat',
      defaultValue: `'${JegaActiveStatus.Unknown}'`,
      options: JEGA_ACTIVE_STATUS_OPTIONS,
      name: 'activeStatus',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.openCount,
      type: FieldType.NUMBER,
      label: 'Số lần mở bản',
      description: 'Số lần mở bản trong kỳ dữ liệu.',
      icon: 'IconFolderOpen',
      isNullable: true,
      name: 'openCount',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.createdDrawingCount,
      type: FieldType.NUMBER,
      label: 'Số bản vẽ tạo mới',
      description: 'Số bản vẽ tạo mới trong kỳ dữ liệu.',
      icon: 'IconPencilPlus',
      isNullable: true,
      name: 'createdDrawingCount',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.updatedDrawingCount,
      type: FieldType.NUMBER,
      label: 'Số bản vẽ cập nhật',
      description: 'Số bản vẽ được cập nhật trong kỳ dữ liệu.',
      icon: 'IconPencilCog',
      isNullable: true,
      name: 'updatedDrawingCount',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.renderCount,
      type: FieldType.NUMBER,
      label: 'Số lần render',
      description: 'Số lần render trong kỳ dữ liệu.',
      icon: 'IconCpu',
      isNullable: true,
      name: 'renderCount',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.activeScore,
      type: FieldType.NUMBER,
      label: 'Điểm active',
      description: 'Điểm active chuẩn hóa từ dữ liệu sử dụng.',
      icon: 'IconGauge',
      isNullable: true,
      name: 'activeScore',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.rawSummary,
      type: FieldType.TEXT,
      label: 'Raw summary ngắn',
      description: 'Tóm tắt ngắn dữ liệu nguồn đã chuẩn hóa.',
      icon: 'IconFileDescription',
      isNullable: true,
      name: 'rawSummary',
    },
  ],
});
