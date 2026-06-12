import { describe, expect, it } from 'vitest';

import { JegaGateStatus, JegaSupportStatus } from 'src/constants/options';
import {
  demoGateCardRecords,
  demoRecordCounts,
  demoSupportRequestRecords,
  demoUsageSnapshotRecords,
} from 'src/data/demo-records';
import {
  mapGateCardRecord,
  mapSupportRequestRecord,
  mapUsageSnapshotRecord,
} from 'src/utils/sync-payload';

describe('demo records', () => {
  it('provide enough records to seed the MVP dashboard', () => {
    expect(demoRecordCounts.companies).toBeGreaterThanOrEqual(8);
    expect(demoUsageSnapshotRecords).toHaveLength(5);
    expect(demoGateCardRecords).toHaveLength(6);
    expect(demoSupportRequestRecords).toHaveLength(4);
  });

  it('map through the same sync mappers used by Google Sheet payloads', () => {
    const support = demoSupportRequestRecords.map(mapSupportRequestRecord);
    const usage = demoUsageSnapshotRecords.map(mapUsageSnapshotRecord);
    const gates = demoGateCardRecords.map(mapGateCardRecord);

    expect(support.some((record) => record.status === JegaSupportStatus.Open)).toBe(
      true,
    );
    expect(support.some((record) => record.starRating === 1)).toBe(true);
    expect(usage.some((record) => record.activeScore < 40)).toBe(true);
    expect(gates.some((record) => record.status === JegaGateStatus.Overdue)).toBe(
      true,
    );
    expect(
      gates.some((record) => record.status === JegaGateStatus.NeedsRetry),
    ).toBe(true);
  });
});
