import { describe, expect, it } from 'vitest';

import {
  JegaActiveStatus,
  JegaRenewalRisk,
  JegaSupportStatus,
} from 'src/constants/options';
import {
  calculateActiveScore,
  mapSupportRequestRecord,
  mapUsageSnapshotRecord,
  renewalRiskFromActive,
} from 'src/utils/sync-payload';

describe('sync payload mappers', () => {
  it('maps a Vietnamese support request row and marks low rating for follow-up', () => {
    const input = mapSupportRequestRecord({
      'ID request': 'REQ-1',
      'Mã KH JEGA': 'KH-1',
      'Nội dung': 'Không đăng nhập được',
      'Nội dung phản hồi': 'Đã hướng dẫn reset mật khẩu',
      'Người phản hồi': 'CSKH A',
      'Đánh giá sao': 2,
      'Trạng thái': 'Đã phản hồi',
    });

    expect(input).toMatchObject({
      requestId: 'REQ-1',
      customerExternalId: 'KH-1',
      content: 'Không đăng nhập được',
      responseContent: 'Đã hướng dẫn reset mật khẩu',
      responderName: 'CSKH A',
      status: JegaSupportStatus.Responded,
      starRating: 2,
      needsFollowUp: true,
    });
  });

  it('uses customer plus period as the usage snapshot id when no snapshot id exists', () => {
    const input = mapUsageSnapshotRecord({
      customer_external_id: 'KH-2',
      period: '2026-W24',
      open_count: 11,
      created_drawing_count: 4,
      updated_drawing_count: 11,
      render_count: 11,
    });

    expect(input.snapshotId).toBe('KH-2:2026-W24');
    expect(input.activeScore).toBe(100);
    expect(input.activeStatus).toBe(JegaActiveStatus.Active);
  });

  it('computes active score and renewal risk from usage thresholds', () => {
    const score = calculateActiveScore({
      openCount: 11,
      createdDrawingCount: 0,
      updatedDrawingCount: 0,
      renderCount: 0,
    });

    expect(score).toBe(25);
    expect(renewalRiskFromActive(JegaActiveStatus.Inactive, score)).toBe(
      JegaRenewalRisk.High,
    );
  });
});
