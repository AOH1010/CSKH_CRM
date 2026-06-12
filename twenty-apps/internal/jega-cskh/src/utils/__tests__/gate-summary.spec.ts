import { describe, expect, it } from 'vitest';

import { JegaCareStatus, JegaGateResult, JegaGateStatus } from 'src/constants/options';
import { buildGateCompanySummary, chooseBlockingGate } from 'src/utils/gate-summary';

describe('gate summary', () => {
  it('chooses the highest priority blocking Gate', () => {
    const blockingGate = chooseBlockingGate([
      {
        name: 'Gate quá hạn',
        status: JegaGateStatus.Overdue,
        deadline: '2026-06-10T00:00:00.000Z',
      },
      {
        name: 'Gate không đạt',
        status: JegaGateStatus.Failed,
        deadline: '2026-06-12T00:00:00.000Z',
      },
    ]);

    expect(blockingGate?.name).toBe('Gate không đạt');
  });

  it('marks passive care eligible when every existing Gate is passed', () => {
    const summary = buildGateCompanySummary([
      { name: 'Gate 1', status: JegaGateStatus.Passed },
      { name: 'Gate 2', result: JegaGateResult.Passed },
    ]);

    expect(summary).toMatchObject({
      jegaBlockingGate: null,
      jegaEligibleForPassiveCare: true,
      jegaCareStatus: JegaCareStatus.Maintenance,
    });
  });

  it('marks intervention when a Gate is blocked', () => {
    const summary = buildGateCompanySummary([
      {
        name: 'Active chưa đạt',
        status: JegaGateStatus.NeedsRetry,
        nextAction: 'Push khách sử dụng lại',
      },
    ]);

    expect(summary).toMatchObject({
      jegaBlockingGate: 'Active chưa đạt',
      jegaEligibleForPassiveCare: false,
      jegaCareStatus: JegaCareStatus.NeedsIntervention,
      jegaNextAction: 'Push khách sử dụng lại',
    });
  });
});
