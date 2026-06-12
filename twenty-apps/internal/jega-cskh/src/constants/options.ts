export enum JegaLifecycleStage {
  Intake = 'TIEP_NHAN',
  MonthOne = 'THANG_1',
  MonthTwo = 'THANG_2',
  MonthThree = 'THANG_3',
  Maintenance = 'DUY_TRI',
  Renewal = 'TAI_KY',
  Churned = 'NGUNG',
}

export enum JegaActiveStatus {
  Unknown = 'CHUA_CO_DU_LIEU',
  Active = 'ACTIVE',
  Decreasing = 'GIAM_ACTIVE',
  Inactive = 'INACTIVE',
}

export enum JegaCareStatus {
  NotStarted = 'CHUA_CHAM_SOC',
  Onboarding = 'DANG_ONBOARDING',
  Supporting = 'DANG_HO_TRO',
  NeedsIntervention = 'CAN_CAN_THIEP',
  Maintenance = 'CHAM_SOC_DUY_TRI',
  HandoverToSale = 'CHUYEN_SALE',
  Closed = 'DONG',
}

export enum JegaRenewalRisk {
  Low = 'THAP',
  Medium = 'TRUNG_BINH',
  High = 'CAO',
}

export enum JegaGateStatus {
  NotStarted = 'CHUA_BAT_DAU',
  InProgress = 'DANG_XU_LY',
  Passed = 'DAT',
  Failed = 'KHONG_DAT',
  Overdue = 'QUA_HAN',
  NeedsRetry = 'CAN_XU_LY_LAI',
}

export enum JegaGateResult {
  Unknown = 'CHUA_CO',
  Passed = 'DAT',
  Failed = 'KHONG_DAT',
  Skipped = 'BO_QUA',
}

export enum JegaSupportStatus {
  Open = 'MO',
  InProgress = 'DANG_XU_LY',
  WaitingForCustomer = 'CHO_KHACH',
  Responded = 'DA_PHAN_HOI',
  Closed = 'DA_DONG',
}

export enum JegaTaskType {
  Gate = 'GATE',
  Active = 'ACTIVE',
  LowRating = 'RATING_LOW',
  FollowUp = 'FOLLOW_UP',
}

export enum JegaTaskSourceObject {
  GateCard = 'GATE_CARD',
  SupportRequest = 'SUPPORT_REQUEST',
  UsageSnapshot = 'USAGE_SNAPSHOT',
}

type JegaTagColor =
  | 'blue'
  | 'gray'
  | 'green'
  | 'orange'
  | 'purple'
  | 'red'
  | 'turquoise'
  | 'yellow';

type SelectOption = {
  id: string;
  value: string;
  label: string;
  position: number;
  color: JegaTagColor;
};

export const JEGA_LIFECYCLE_OPTIONS: SelectOption[] = [
  { id: '3dc45969-0b63-4b3f-875c-8d8c7c9c80f6', value: JegaLifecycleStage.Intake, label: 'Tiếp nhận', position: 0, color: 'gray' },
  { id: '079f5017-7bf0-406b-881e-dd0cb45529b8', value: JegaLifecycleStage.MonthOne, label: 'Tháng 1 - chủ động', position: 1, color: 'green' },
  { id: '3a248539-1618-4d91-ace4-978313afcad6', value: JegaLifecycleStage.MonthTwo, label: 'Tháng 2 - hỗn hợp', position: 2, color: 'orange' },
  { id: 'ceb04e4d-22ad-46a1-aac3-6f57328a1445', value: JegaLifecycleStage.MonthThree, label: 'Tháng 3 - duy trì', position: 3, color: 'blue' },
  { id: 'e8532a2f-bbc7-4ef6-a850-27f45458d5cc', value: JegaLifecycleStage.Maintenance, label: 'Chăm sóc duy trì', position: 4, color: 'turquoise' },
  { id: '6be33c10-53e7-4e28-8d58-457eb0f997cb', value: JegaLifecycleStage.Renewal, label: 'Tái ký', position: 5, color: 'purple' },
  { id: 'c4435afd-e45b-4fda-9c13-3a89e0aa0aba', value: JegaLifecycleStage.Churned, label: 'Ngừng/Giải thể', position: 6, color: 'red' },
];

export const JEGA_ACTIVE_STATUS_OPTIONS: SelectOption[] = [
  { id: 'd4e2aea9-b221-49ab-9a4d-41213576c503', value: JegaActiveStatus.Unknown, label: 'Chưa có dữ liệu', position: 0, color: 'gray' },
  { id: '93e94342-b1ac-4c7b-a629-a97755a31fa2', value: JegaActiveStatus.Active, label: 'Active', position: 1, color: 'green' },
  { id: 'e82626be-9f99-45e0-b4ab-5e03a6284544', value: JegaActiveStatus.Decreasing, label: 'Active giảm', position: 2, color: 'orange' },
  { id: '7c8ac76b-d0ad-4a36-a47d-2fff0f1f11a4', value: JegaActiveStatus.Inactive, label: 'Inactive', position: 3, color: 'red' },
];

export const JEGA_CARE_STATUS_OPTIONS: SelectOption[] = [
  { id: '2ce8c23e-16df-4496-979b-5b4a8050d776', value: JegaCareStatus.NotStarted, label: 'Chưa chăm sóc', position: 0, color: 'gray' },
  { id: 'd9b15ce5-2940-41e2-95e7-67968cfe419f', value: JegaCareStatus.Onboarding, label: 'Đang onboarding', position: 1, color: 'blue' },
  { id: 'e73c3862-7b44-490f-b490-aaae6e43dcab', value: JegaCareStatus.Supporting, label: 'Đang hỗ trợ', position: 2, color: 'turquoise' },
  { id: '52c245fa-61bc-4297-9da9-af3b3096dda2', value: JegaCareStatus.NeedsIntervention, label: 'Cần can thiệp', position: 3, color: 'red' },
  { id: 'c3264208-d057-4283-89a7-c97f31e1f6a9', value: JegaCareStatus.Maintenance, label: 'Chăm sóc duy trì', position: 4, color: 'green' },
  { id: 'bf6096fc-c1f4-43a8-b984-0ccc7dee7f55', value: JegaCareStatus.HandoverToSale, label: 'Chuyển Sale', position: 5, color: 'purple' },
  { id: 'b7623533-1b67-4212-ba02-af275f7a67aa', value: JegaCareStatus.Closed, label: 'Đóng', position: 6, color: 'gray' },
];

export const JEGA_RENEWAL_RISK_OPTIONS: SelectOption[] = [
  { id: '874a93a9-4501-44b7-941b-e25ae94cb5fc', value: JegaRenewalRisk.Low, label: 'Thấp', position: 0, color: 'green' },
  { id: '8eadf0fa-91da-4e03-a239-327691c22464', value: JegaRenewalRisk.Medium, label: 'Trung bình', position: 1, color: 'orange' },
  { id: '93a34d19-f506-473c-90a6-fed38d77a604', value: JegaRenewalRisk.High, label: 'Cao', position: 2, color: 'red' },
];

export const JEGA_GATE_STATUS_OPTIONS: SelectOption[] = [
  { id: 'e87819b5-34d0-43a1-a069-47aa4acf694d', value: JegaGateStatus.NotStarted, label: 'Chưa bắt đầu', position: 0, color: 'gray' },
  { id: 'bd9a5625-d41f-463b-8a18-eaea58f9bed6', value: JegaGateStatus.InProgress, label: 'Đang xử lý', position: 1, color: 'blue' },
  { id: '4509c32b-88e4-4bbc-8bd9-1deb05e206d3', value: JegaGateStatus.Passed, label: 'Đạt', position: 2, color: 'green' },
  { id: '664e4c4d-a8b3-4efa-a106-0fe6bcdf0513', value: JegaGateStatus.Failed, label: 'Không đạt', position: 3, color: 'red' },
  { id: '293149d4-b8eb-4d6c-a5c4-eabfd2404087', value: JegaGateStatus.Overdue, label: 'Quá hạn', position: 4, color: 'orange' },
  { id: '9dbac395-404a-43b3-9d53-e6bf6f718205', value: JegaGateStatus.NeedsRetry, label: 'Cần xử lý lại', position: 5, color: 'yellow' },
];

export const JEGA_GATE_RESULT_OPTIONS: SelectOption[] = [
  { id: '26dec764-e6d9-44db-ba43-8a35a4e4db90', value: JegaGateResult.Unknown, label: 'Chưa có', position: 0, color: 'gray' },
  { id: '0f3114ee-38d2-4cf2-9a02-ffbf458e6e63', value: JegaGateResult.Passed, label: 'Đạt', position: 1, color: 'green' },
  { id: 'ae5a95ed-6cbd-4e3d-bc1a-ffa8dac84b39', value: JegaGateResult.Failed, label: 'Không đạt', position: 2, color: 'red' },
  { id: '39192031-fb37-4828-ba75-b27e15d24132', value: JegaGateResult.Skipped, label: 'Bỏ qua', position: 3, color: 'gray' },
];

export const JEGA_SUPPORT_STATUS_OPTIONS: SelectOption[] = [
  { id: '185f6302-fca6-4841-a82d-1f688bcb9663', value: JegaSupportStatus.Open, label: 'Mở', position: 0, color: 'red' },
  { id: 'e3a3ea03-b477-4238-91dd-c308ff04b4cd', value: JegaSupportStatus.InProgress, label: 'Đang xử lý', position: 1, color: 'blue' },
  { id: 'd19cfb73-186a-43ac-80a4-11ada30a0f06', value: JegaSupportStatus.WaitingForCustomer, label: 'Chờ khách', position: 2, color: 'orange' },
  { id: '7891dfc7-9db8-42c6-9fa5-b2f4055ef1b3', value: JegaSupportStatus.Responded, label: 'Đã phản hồi', position: 3, color: 'turquoise' },
  { id: '83b82b93-abec-4885-9a90-3087fc2aec86', value: JegaSupportStatus.Closed, label: 'Đã đóng', position: 4, color: 'green' },
];

export const JEGA_TASK_TYPE_OPTIONS: SelectOption[] = [
  { id: '1ed71318-daf9-4094-8c6e-95974d78866d', value: JegaTaskType.Gate, label: 'Gate', position: 0, color: 'orange' },
  { id: '1b3ddaae-3be1-40d3-94d1-b61d93a99b6a', value: JegaTaskType.Active, label: 'Active', position: 1, color: 'red' },
  { id: '73ced64a-fba3-4f3d-97eb-1a5ff785e91b', value: JegaTaskType.LowRating, label: 'Rating thấp', position: 2, color: 'red' },
  { id: 'ebc1f7ab-2f13-4fd7-bf6d-439c3e563860', value: JegaTaskType.FollowUp, label: 'Follow-up', position: 3, color: 'blue' },
];

export const JEGA_TASK_SOURCE_OBJECT_OPTIONS: SelectOption[] = [
  { id: '1d3e9685-3234-45e4-b4f4-573711842617', value: JegaTaskSourceObject.GateCard, label: 'Thẻ Gate', position: 0, color: 'orange' },
  { id: 'c0af86fb-33fd-4f96-a5a9-e8c620400ee6', value: JegaTaskSourceObject.SupportRequest, label: 'Yêu cầu hỗ trợ', position: 1, color: 'blue' },
  { id: '8ebfd398-c231-4a3c-9dac-27ed5d4e65a5', value: JegaTaskSourceObject.UsageSnapshot, label: 'Usage Snapshot', position: 2, color: 'turquoise' },
];
