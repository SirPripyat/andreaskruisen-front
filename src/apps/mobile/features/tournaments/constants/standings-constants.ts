export type StandingZone = 'direct' | 'qualified' | 'champion' | null;

export const STANDING_ZONE_CLASSES: Record<
  Exclude<StandingZone, null>,
  string
> = {
  direct: 'bg-info-surface text-info',
  qualified: 'bg-success-surface text-success',
  champion: 'bg-warning-surface text-value',
};

export const STANDING_ZONE_DOT_CLASSES: Record<
  Exclude<StandingZone, null>,
  string
> = {
  direct: 'bg-info',
  qualified: 'bg-success',
  champion: 'bg-value',
};
