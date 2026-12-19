import type { ColumnDef } from '@tanstack/react-table';
import type { StandingWithOwner } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { formatGoalDifference } from '../../../utils';
import { StandingsLastResults } from './standings-last-results';
import { StandingsTeamCell } from './standings-team-cell';

export type StandingZone = 'direct' | 'qualified' | 'champion' | null;

export type StandingsVariant = 'compact' | 'full';

type StandingsColumnsParameters = {
  variant: StandingsVariant;
  myTeamId?: string | null;
  getZone: (standing: StandingWithOwner, index: number) => StandingZone;
};

type Column = ColumnDef<StandingWithOwner>;

const ZONE_BAR: Record<Exclude<StandingZone, null>, string> = {
  direct: 'shadow-[inset_3px_0_0_var(--color-info)]',
  qualified: 'shadow-[inset_3px_0_0_var(--color-success)]',
  champion: 'shadow-[inset_3px_0_0_var(--color-value)]',
};

const goalDifferenceClass = (value: number) =>
  cn(
    value > 0 && 'text-success',
    value < 0 && 'text-critical',
    value === 0 && 'text-muted-foreground',
  );

const statColumn = (
  id: string,
  header: string,
  getValue: (standing: StandingWithOwner) => number,
  className?: string,
): Column => ({
  id,
  header,
  meta: { className: cn('text-right', className) },
  cell: ({ row }) => getValue(row.original),
});

const goalDifferenceColumn: Column = {
  id: 'goalDifference',
  header: 'SG',
  meta: {
    className: 'text-right',
    cellClassName: ({ row }) =>
      goalDifferenceClass(row.original.goalDifference),
  },
  cell: ({ row }) => formatGoalDifference(row.original.goalDifference),
};

const pointsColumn = statColumn(
  'points',
  'P',
  (standing) => standing.points,
  'font-bold',
);

const playedColumn = statColumn(
  'played',
  'J',
  (standing) => standing.played,
  'text-muted-foreground',
);

export const getStandingsColumns = ({
  variant,
  myTeamId,
  getZone,
}: StandingsColumnsParameters): Column[] => {
  const isFull = variant === 'full';

  return [
    {
      id: 'position',
      header: '#',
      meta: {
        className: 'w-10 text-center',
        cellClassName: ({ row }) => {
          const zone = getZone(row.original, row.index);

          return cn(
            'font-semibold',
            zone ? ZONE_BAR[zone] : 'text-muted-foreground',
            row.original.teamId === myTeamId && 'text-accent',
          );
        },
      },
      cell: ({ row }) => row.original.position,
    },
    {
      id: 'team',
      header: 'Time',
      cell: ({ row }) => (
        <StandingsTeamCell
          standing={row.original}
          isMine={row.original.teamId === myTeamId}
        />
      ),
    },
    ...(isFull
      ? [
          pointsColumn,
          playedColumn,
          statColumn('wins', 'V', (standing) => standing.wins),
          statColumn('draws', 'E', (standing) => standing.draws),
          statColumn('losses', 'D', (standing) => standing.losses),
          statColumn('goalsFor', 'GP', (standing) => standing.goalsFor),
          statColumn('goalsAgainst', 'GC', (standing) => standing.goalsAgainst),
          goalDifferenceColumn,
          statColumn(
            'winPercentage',
            '%',
            (standing) => Math.round(standing.winPercentage),
            'text-muted-foreground',
          ),
        ]
      : [playedColumn, goalDifferenceColumn, pointsColumn]),
    {
      id: 'last5',
      header: 'Últ. 5',
      meta: { className: 'w-px text-right' },
      cell: ({ row }) => <StandingsLastResults results={row.original.last5} />,
    },
  ];
};
