import { defineObject, FieldType } from 'twenty-sdk/define';

import { JEGA_SUPPORT_STATUS_OPTIONS, JegaSupportStatus } from 'src/constants/options';
import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineObject({
  universalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.supportRequest,
  nameSingular: 'jegaSupportRequest',
  namePlural: 'jegaSupportRequests',
  labelSingular: 'Yêu cầu hỗ trợ',
  labelPlural: 'Yêu cầu hỗ trợ',
  description:
    'Yêu cầu hỗ trợ đã chuẩn hóa từ JEGA/Zalo/Google Sheet kèm phản hồi và rating.',
  icon: 'IconHeadset',
  labelIdentifierFieldMetadataUniversalIdentifier:
    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.name,
  fields: [
    {
      universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.name,
      type: FieldType.TEXT,
      label: 'Tên yêu cầu',
      description: 'Tên ngắn để nhận diện yêu cầu hỗ trợ.',
      icon: 'IconMessageCircle',
      name: 'name',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.requestId,
      type: FieldType.TEXT,
      label: 'ID request',
      description: 'Khóa idempotency của yêu cầu hỗ trợ.',
      icon: 'IconKey',
      name: 'requestId',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.customerExternalId,
      type: FieldType.TEXT,
      label: 'Mã KH JEGA',
      description: 'Mã khách hàng JEGA dùng để nối với Company.',
      icon: 'IconId',
      name: 'customerExternalId',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.occurredAt,
      type: FieldType.DATE_TIME,
      label: 'Thời gian',
      description: 'Thời điểm phát sinh yêu cầu.',
      icon: 'IconClock',
      isNullable: true,
      defaultValue: null,
      name: 'occurredAt',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.channel,
      type: FieldType.TEXT,
      label: 'Kênh',
      description: 'Nguồn/kênh phát sinh yêu cầu, ví dụ JEGA hoặc Zalo.',
      icon: 'IconPlug',
      isNullable: true,
      name: 'channel',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.content,
      type: FieldType.TEXT,
      label: 'Nội dung',
      description: 'Nội dung khách hàng gửi.',
      icon: 'IconMessage',
      isNullable: true,
      name: 'content',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.responseContent,
      type: FieldType.TEXT,
      label: 'Nội dung phản hồi',
      description: 'Nội dung nhân sự CSKH phản hồi.',
      icon: 'IconMessageCheck',
      isNullable: true,
      name: 'responseContent',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.responderName,
      type: FieldType.TEXT,
      label: 'Người phản hồi',
      description: 'Người đã phản hồi yêu cầu.',
      icon: 'IconUser',
      isNullable: true,
      name: 'responderName',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.status,
      type: FieldType.SELECT,
      label: 'Trạng thái',
      description: 'Trạng thái xử lý yêu cầu hỗ trợ.',
      icon: 'IconProgressCheck',
      defaultValue: `'${JegaSupportStatus.Open}'`,
      options: JEGA_SUPPORT_STATUS_OPTIONS,
      name: 'status',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.issueCategory,
      type: FieldType.TEXT,
      label: 'Nhóm vấn đề',
      description: 'Nhóm phân loại vấn đề hỗ trợ.',
      icon: 'IconCategory',
      isNullable: true,
      name: 'issueCategory',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.starRating,
      type: FieldType.NUMBER,
      label: 'Đánh giá sao',
      description: 'Điểm đánh giá sao sau hỗ trợ, thường từ 1 đến 5.',
      icon: 'IconStar',
      isNullable: true,
      name: 'starRating',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.note,
      type: FieldType.TEXT,
      label: 'Note',
      description: 'Ghi chú nội bộ.',
      icon: 'IconNotes',
      isNullable: true,
      name: 'note',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.needsFollowUp,
      type: FieldType.BOOLEAN,
      label: 'Cần follow-up',
      description: 'Đánh dấu yêu cầu cần theo dõi lại.',
      icon: 'IconPhoneCall',
      defaultValue: false,
      name: 'needsFollowUp',
    },
    {
      universalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.followUpDeadline,
      type: FieldType.DATE_TIME,
      label: 'Deadline follow-up',
      description: 'Hạn follow-up yêu cầu hỗ trợ.',
      icon: 'IconCalendarDue',
      isNullable: true,
      defaultValue: null,
      name: 'followUpDeadline',
    },
  ],
});
