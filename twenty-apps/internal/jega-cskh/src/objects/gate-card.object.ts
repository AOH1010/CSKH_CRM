import { defineObject, FieldType } from 'twenty-sdk/define';

import { JEGA_GATE_RESULT_OPTIONS, JEGA_GATE_STATUS_OPTIONS, JegaGateResult, JegaGateStatus } from 'src/constants/options';
import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export const GATE_TEMPLATE_CRITERIA = [
  'Xác nhận đầy đủ dịch vụ phần mềm.',
  'Tham gia đào tạo online định kỳ >= 2 buổi.',
  'Kích hoạt/sử dụng/học >80% thời lượng khóa.',
  'Gửi bài tập/công trình/nhiệm vụ CSKH riêng.',
  'Active: mở bản >10, tạo bản vẽ >3, cập nhật bản vẽ >10, render >10.',
] as const;

export default defineObject({
  universalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.gateCard,
  nameSingular: 'jegaGateCard',
  namePlural: 'jegaGateCards',
  labelSingular: 'Thẻ Gate chăm sóc',
  labelPlural: 'Thẻ Gate chăm sóc',
  description: 'Thẻ theo dõi mềm cho Gate onboarding/chăm sóc khách hàng JEGA.',
  icon: 'IconCards',
  labelIdentifierFieldMetadataUniversalIdentifier:
    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.name,
  fields: [
    {
      universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.name,
      type: FieldType.TEXT,
      label: 'Tên Gate',
      description: 'Tên Gate hiển thị trên thẻ.',
      icon: 'IconChecklist',
      name: 'name',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.externalId,
      type: FieldType.TEXT,
      label: 'ID Gate external',
      description: 'Khóa idempotency từ Google Sheet hoặc hệ thống nguồn.',
      icon: 'IconKey',
      name: 'externalId',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.customerExternalId,
      type: FieldType.TEXT,
      label: 'Mã KH JEGA',
      description: 'Mã khách hàng JEGA dùng để nối với Company.',
      icon: 'IconId',
      name: 'customerExternalId',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.monthNumber,
      type: FieldType.NUMBER,
      label: 'Tháng áp dụng',
      description: 'Tháng chăm sóc áp dụng cho Gate.',
      icon: 'IconCalendarMonth',
      name: 'monthNumber',
    },
    {
      universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.criteria,
      type: FieldType.TEXT,
      label: 'Tiêu chí Gate',
      description: 'Tiêu chí cần đạt theo quy trình CSKH.',
      icon: 'IconListCheck',
      name: 'criteria',
    },
    {
      universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.picName,
      type: FieldType.TEXT,
      label: 'PIC',
      description: 'Người phụ trách xử lý Gate.',
      icon: 'IconUser',
      isNullable: true,
      name: 'picName',
    },
    {
      universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.deadline,
      type: FieldType.DATE_TIME,
      label: 'Deadline',
      description: 'Hạn hoàn tất Gate.',
      icon: 'IconCalendarDue',
      isNullable: true,
      defaultValue: null,
      name: 'deadline',
    },
    {
      universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.status,
      type: FieldType.SELECT,
      label: 'Trạng thái',
      description: 'Trạng thái xử lý Gate.',
      icon: 'IconProgress',
      defaultValue: `'${JegaGateStatus.NotStarted}'`,
      options: JEGA_GATE_STATUS_OPTIONS,
      name: 'status',
    },
    {
      universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.result,
      type: FieldType.SELECT,
      label: 'Kết quả',
      description: 'Kết quả cuối cùng của Gate.',
      icon: 'IconCircleCheck',
      defaultValue: `'${JegaGateResult.Unknown}'`,
      options: JEGA_GATE_RESULT_OPTIONS,
      name: 'result',
    },
    {
      universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.note,
      type: FieldType.TEXT,
      label: 'Note',
      description: 'Ghi chú xử lý Gate.',
      icon: 'IconNotes',
      isNullable: true,
      name: 'note',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.failureReason,
      type: FieldType.TEXT,
      label: 'Lý do chưa đạt',
      description: 'Nguyên nhân Gate chưa đạt hoặc quá hạn.',
      icon: 'IconAlertTriangle',
      isNullable: true,
      name: 'failureReason',
    },
    {
      universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.nextAction,
      type: FieldType.TEXT,
      label: 'Hành động tiếp theo',
      description: 'Việc tiếp theo cần làm để xử lý Gate.',
      icon: 'IconArrowRight',
      isNullable: true,
      name: 'nextAction',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.nextActionOwnerName,
      type: FieldType.TEXT,
      label: 'Owner',
      description: 'Người sở hữu hành động tiếp theo.',
      icon: 'IconUserCheck',
      isNullable: true,
      name: 'nextActionOwnerName',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.nextActionDeadline,
      type: FieldType.DATE_TIME,
      label: 'Deadline hành động',
      description: 'Hạn xử lý hành động tiếp theo.',
      icon: 'IconCalendarClock',
      isNullable: true,
      defaultValue: null,
      name: 'nextActionDeadline',
    },
  ],
});
