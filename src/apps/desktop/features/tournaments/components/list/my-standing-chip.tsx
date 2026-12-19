import type {
  MyStanding,
  TournamentFormat,
} from '@/features/season/tournaments';
import { cn } from '@/lib';

type MyStandingChipProps = {
  standing: MyStanding;
  format: TournamentFormat;
  className?: string;
};

// Grupo só faz sentido na fase de grupos de verdade — LEAGUE e CHAMPIONS
// são uma tabela única.
const describeStanding = (standing: MyStanding, format: TournamentFormat) => {
  if (standing.status === 'ELIMINATED') return 'Eliminado';
  if (standing.status === 'CHAMPION') return 'Campeão';
  if (standing.type === 'KNOCKOUT') return 'Na disputa';

  return format === 'GROUP_STAGE_KNOCKOUT'
    ? `${standing.position}º · Gr. ${standing.groupLabel}`
    : `${standing.position}º`;
};

const TONE_CLASSES: Record<MyStanding['status'], string> = {
  ALIVE: 'bg-success-surface text-success',
  ELIMINATED: 'bg-critical-surface text-critical',
  CHAMPION: 'bg-warning-surface text-value',
  FINISHED: 'bg-muted text-muted-foreground',
};

export const MyStandingChip = ({
  standing,
  format,
  className,
}: MyStandingChipProps) => (
  <span
    className={cn(
      'inline-flex h-6.5 shrink-0 items-center whitespace-nowrap rounded-full px-2.5 font-semibold text-xs',
      TONE_CLASSES[standing.status],
      className,
    )}
  >
    {standing.status === 'ALIVE' && 'Você · '}
    {describeStanding(standing, format)}
  </span>
);
