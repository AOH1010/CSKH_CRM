import {
  AggregateOperations,
  ObjectRecordGroupByDateGranularity,
  PageLayoutTabLayoutMode,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  definePageLayout,
} from 'twenty-sdk/define';

import {
  JegaActiveStatus,
  JegaCareStatus,
  JegaGateStatus,
  JegaSupportStatus,
} from 'src/constants/options';
import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
  JEGA_PAGE_LAYOUT_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

const COMMON = {
  timezone: 'Asia/Bangkok',
  firstDayOfTheWeek: 1,
};

const kpi = (column: number) => ({ row: 0, column, rowSpan: 3, columnSpan: 3 });

export default definePageLayout({
  universalIdentifier: JEGA_PAGE_LAYOUT_UNIVERSAL_IDENTIFIERS.dashboard,
  name: 'Dashboard CSKH JEGA',
  type: 'DASHBOARD',
  tabs: [
    {
      universalIdentifier: '061bfcff-15e1-4867-8198-229c9f710241',
      title: 'Tổng quan CSKH',
      position: 0,
      icon: 'IconLayoutDashboard',
      layoutMode: PageLayoutTabLayoutMode.GRID,
      widgets: [
        {
          universalIdentifier: '9293c4f9-c12b-499c-993d-884b29508f56',
          title: 'Khách hàng',
          type: 'GRAPH',
          objectUniversalIdentifier:
            STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
          gridPosition: kpi(0),
          configuration: {
            configurationType: 'AGGREGATE_CHART',
            aggregateFieldMetadataUniversalIdentifier:
              STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.fields.name
                .universalIdentifier,
            aggregateOperation: AggregateOperations.COUNT,
            label: 'Khách hàng',
            color: 'blue',
            displayDataLabel: false,
            ...COMMON,
          },
        },
        {
          universalIdentifier: '3a3b495f-d2c3-4af0-9470-ac4f3e1e2bd6',
          title: 'Cần can thiệp',
          type: 'GRAPH',
          objectUniversalIdentifier:
            STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
          gridPosition: kpi(3),
          configuration: {
            configurationType: 'AGGREGATE_CHART',
            aggregateFieldMetadataUniversalIdentifier:
              STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.fields.name
                .universalIdentifier,
            aggregateOperation: AggregateOperations.COUNT,
            label: 'Cần can thiệp',
            color: 'red',
            displayDataLabel: false,
            filter: {
              recordFilters: [
                {
                  fieldMetadataUniversalIdentifier:
                    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaCareStatus,
                  operand: 'IS',
                  value: [JegaCareStatus.NeedsIntervention],
                  type: 'SELECT',
                },
              ],
            },
            ...COMMON,
          },
        },
        {
          universalIdentifier: '32038881-0a91-4892-8a13-27cc01ca8d06',
          title: 'Gate vướng',
          type: 'GRAPH',
          objectUniversalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.gateCard,
          gridPosition: kpi(6),
          configuration: {
            configurationType: 'AGGREGATE_CHART',
            aggregateFieldMetadataUniversalIdentifier:
              JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.name,
            aggregateOperation: AggregateOperations.COUNT,
            label: 'Gate vướng',
            color: 'orange',
            displayDataLabel: false,
            filter: {
              recordFilters: [
                {
                  fieldMetadataUniversalIdentifier:
                    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.status,
                  operand: 'IS',
                  value: [
                    JegaGateStatus.Failed,
                    JegaGateStatus.Overdue,
                    JegaGateStatus.NeedsRetry,
                  ],
                  type: 'SELECT',
                },
              ],
            },
            ...COMMON,
          },
        },
        {
          universalIdentifier: '590601df-849b-41d0-afdc-160fe7109c8c',
          title: 'Request mở',
          type: 'GRAPH',
          objectUniversalIdentifier:
            JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.supportRequest,
          gridPosition: kpi(9),
          configuration: {
            configurationType: 'AGGREGATE_CHART',
            aggregateFieldMetadataUniversalIdentifier:
              JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.requestId,
            aggregateOperation: AggregateOperations.COUNT,
            label: 'Request mở',
            color: 'purple',
            displayDataLabel: false,
            filter: {
              recordFilters: [
                {
                  fieldMetadataUniversalIdentifier:
                    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.status,
                  operand: 'IS',
                  value: [
                    JegaSupportStatus.Open,
                    JegaSupportStatus.InProgress,
                    JegaSupportStatus.WaitingForCustomer,
                    JegaSupportStatus.Responded,
                  ],
                  type: 'SELECT',
                },
              ],
            },
            ...COMMON,
          },
        },
        {
          universalIdentifier: '4f1f8486-3f5e-49da-8894-c2956572e8cf',
          title: 'Active theo trạng thái',
          type: 'GRAPH',
          objectUniversalIdentifier:
            JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.usageSnapshot,
          gridPosition: { row: 3, column: 0, rowSpan: 6, columnSpan: 4 },
          configuration: {
            configurationType: 'PIE_CHART',
            aggregateFieldMetadataUniversalIdentifier:
              JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.snapshotId,
            aggregateOperation: AggregateOperations.COUNT,
            groupByFieldMetadataUniversalIdentifier:
              JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.activeStatus,
            showCenterMetric: true,
            displayLegend: true,
            hideEmptyCategory: true,
            color: 'green',
            ...COMMON,
          },
        },
        {
          universalIdentifier: '0ff2d182-08e3-47fe-a8f5-bceff19b82d9',
          title: 'Gate theo trạng thái',
          type: 'GRAPH',
          objectUniversalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.gateCard,
          gridPosition: { row: 3, column: 4, rowSpan: 6, columnSpan: 4 },
          configuration: {
            configurationType: 'PIE_CHART',
            aggregateFieldMetadataUniversalIdentifier:
              JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.name,
            aggregateOperation: AggregateOperations.COUNT,
            groupByFieldMetadataUniversalIdentifier:
              JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.status,
            showCenterMetric: true,
            displayLegend: true,
            hideEmptyCategory: true,
            color: 'orange',
            ...COMMON,
          },
        },
        {
          universalIdentifier: '66e42d6d-f7c0-4bfd-a37a-5b81d2237438',
          title: 'Request theo kênh',
          type: 'GRAPH',
          objectUniversalIdentifier:
            JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.supportRequest,
          gridPosition: { row: 3, column: 8, rowSpan: 6, columnSpan: 4 },
          configuration: {
            configurationType: 'PIE_CHART',
            aggregateFieldMetadataUniversalIdentifier:
              JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.requestId,
            aggregateOperation: AggregateOperations.COUNT,
            groupByFieldMetadataUniversalIdentifier:
              JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.channel,
            showCenterMetric: true,
            displayLegend: true,
            hideEmptyCategory: true,
            color: 'blue',
            ...COMMON,
          },
        },
        {
          universalIdentifier: 'fd1aa246-b67f-4af0-8d30-08d8a6cc7ce5',
          title: 'Health theo giai đoạn',
          type: 'GRAPH',
          objectUniversalIdentifier:
            STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
          gridPosition: { row: 9, column: 0, rowSpan: 6, columnSpan: 6 },
          configuration: {
            configurationType: 'BAR_CHART',
            aggregateFieldMetadataUniversalIdentifier:
              JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaHealthScore,
            aggregateOperation: AggregateOperations.AVG,
            primaryAxisGroupByFieldMetadataUniversalIdentifier:
              JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaLifecycleStage,
            displayDataLabel: true,
            displayLegend: false,
            color: 'turquoise',
            layout: 'VERTICAL',
            ...COMMON,
          },
        },
        {
          universalIdentifier: 'b8b8a07b-63da-40bb-897e-b9045b4a28d4',
          title: 'Request theo ngày',
          type: 'GRAPH',
          objectUniversalIdentifier:
            JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.supportRequest,
          gridPosition: { row: 9, column: 6, rowSpan: 6, columnSpan: 6 },
          configuration: {
            configurationType: 'BAR_CHART',
            aggregateFieldMetadataUniversalIdentifier:
              JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.requestId,
            aggregateOperation: AggregateOperations.COUNT,
            primaryAxisGroupByFieldMetadataUniversalIdentifier:
              JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.occurredAt,
            primaryAxisDateGranularity: ObjectRecordGroupByDateGranularity.DAY,
            secondaryAxisGroupByFieldMetadataUniversalIdentifier:
              JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.status,
            displayDataLabel: true,
            displayLegend: true,
            color: 'purple',
            layout: 'VERTICAL',
            omitNullValues: true,
            ...COMMON,
          },
        },
        {
          universalIdentifier: '2a2a6aa5-9424-48fe-bdef-198686bc3829',
          title: 'Rating thấp',
          type: 'GRAPH',
          objectUniversalIdentifier:
            JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.supportRequest,
          gridPosition: { row: 15, column: 0, rowSpan: 3, columnSpan: 3 },
          configuration: {
            configurationType: 'AGGREGATE_CHART',
            aggregateFieldMetadataUniversalIdentifier:
              JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.requestId,
            aggregateOperation: AggregateOperations.COUNT,
            label: 'Rating thấp',
            color: 'red',
            displayDataLabel: false,
            filter: {
              recordFilters: [
                {
                  fieldMetadataUniversalIdentifier:
                    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.starRating,
                  operand: 'LESS_THAN_OR_EQUAL',
                  value: '2',
                  type: 'NUMBER',
                },
              ],
            },
            ...COMMON,
          },
        },
        {
          universalIdentifier: '16f680dd-7a06-43d3-8d0c-d7da0ecf0a21',
          title: 'Inactive / giảm active',
          type: 'GRAPH',
          objectUniversalIdentifier:
            JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.usageSnapshot,
          gridPosition: { row: 15, column: 3, rowSpan: 3, columnSpan: 3 },
          configuration: {
            configurationType: 'AGGREGATE_CHART',
            aggregateFieldMetadataUniversalIdentifier:
              JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.snapshotId,
            aggregateOperation: AggregateOperations.COUNT,
            label: 'Cần push sử dụng',
            color: 'orange',
            displayDataLabel: false,
            filter: {
              recordFilters: [
                {
                  fieldMetadataUniversalIdentifier:
                    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.activeStatus,
                  operand: 'IS',
                  value: [JegaActiveStatus.Decreasing, JegaActiveStatus.Inactive],
                  type: 'SELECT',
                },
              ],
            },
            ...COMMON,
          },
        },
      ],
    },
  ],
});
