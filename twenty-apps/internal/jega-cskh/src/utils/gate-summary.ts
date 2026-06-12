import { JegaCareStatus, JegaGateResult, JegaGateStatus } from 'src/constants/options';

export type GateSummaryRecord = {
  name?: string | null;
  status?: string | null;
  result?: string | null;
  deadline?: string | null;
  nextAction?: string | null;
};

export type GateCompanySummary = {
  jegaBlockingGate: string | null;
  jegaEligibleForPassiveCare: boolean;
  jegaCareStatus: JegaCareStatus;
  jegaNextAction?: string | null;
  jegaNextActionDeadline?: string | null;
};

const BLOCKING_STATUSES = new Set<string>([
  JegaGateStatus.Failed,
  JegaGateStatus.Overdue,
  JegaGateStatus.NeedsRetry,
]);

const STATUS_PRIORITY = new Map<string, number>([
  [JegaGateStatus.Failed, 0],
  [JegaGateStatus.Overdue, 1],
  [JegaGateStatus.NeedsRetry, 2],
]);

export const chooseBlockingGate = (
  gates: readonly GateSummaryRecord[],
): GateSummaryRecord | undefined =>
  gates
    .filter((gate) => BLOCKING_STATUSES.has(gate.status ?? ''))
    .sort((left, right) => {
      const leftPriority = STATUS_PRIORITY.get(left.status ?? '') ?? 99;
      const rightPriority = STATUS_PRIORITY.get(right.status ?? '') ?? 99;

      if (leftPriority !== rightPriority) return leftPriority - rightPriority;

      return getTime(left.deadline) - getTime(right.deadline);
    })[0];

export const buildGateCompanySummary = (
  gates: readonly GateSummaryRecord[],
): GateCompanySummary => {
  const blockingGate = chooseBlockingGate(gates);
  const hasAnyGate = gates.length > 0;
  const allPassed =
    hasAnyGate &&
    gates.every(
      (gate) =>
        gate.status === JegaGateStatus.Passed ||
        gate.result === JegaGateResult.Passed,
    );

  return {
    jegaBlockingGate: blockingGate?.name ?? null,
    jegaEligibleForPassiveCare: allPassed,
    jegaCareStatus: blockingGate
      ? JegaCareStatus.NeedsIntervention
      : allPassed
        ? JegaCareStatus.Maintenance
        : JegaCareStatus.Onboarding,
    jegaNextAction: blockingGate?.nextAction ?? null,
    jegaNextActionDeadline: blockingGate?.deadline ?? null,
  };
};

const getTime = (value: string | null | undefined): number => {
  if (!value) return Number.MAX_SAFE_INTEGER;

  const timestamp = new Date(value).getTime();

  return Number.isNaN(timestamp) ? Number.MAX_SAFE_INTEGER : timestamp;
};
