import type { ColumnDef } from '@tanstack/react-table';
import { Link } from 'react-router';
import { DataTableColumnHeader } from '@/components/ui';
import { NationalityCell, type PlayerListItem } from '@/features/admin/players';
import { FavoriteButton } from '@/features/season/favorites';
import {
  calculateAge,
  cn,
  getPositionGroupTextClassName,
  PREFERRED_FOOT_LABELS,
} from '@/lib';
import { NegotiateButton } from '@/shared/features/players';
import { OverallChip } from './overall-chip';
import { PlayerAvatar } from './player-avatar';
import { TeamBadge } from './team-badge';

const NUMERIC_CELL_CLASS = 'text-right font-mono tabular-nums';

export const getPlayersColumns = (
  myTeamId?: string | null,
): ColumnDef<PlayerListItem>[] => [
  {
    accessorKey: 'name',
    header: ({ column }) => (
      <DataTableColumnHeader column={column}>{'Jogador'}</DataTableColumnHeader>
    ),
    meta: { className: 'w-[27%]' },
    cell: ({ row }) => {
      const player = row.original;
      const positions = player.positions.map(({ position }) => position);
      const primaryPosition = positions[0];

      return (
        <div className={'flex min-w-0 items-center gap-3'}>
          <PlayerAvatar name={player.name} photoUrl={player.photoUrl} />
          <div className={'flex min-w-0 flex-col gap-0.5'}>
            <Link
              to={`/players/${player.id}`}
              className={'truncate font-semibold text-sm hover:underline'}
            >
              {player.name}
            </Link>
            <span
              className={'truncate font-mono text-muted-foreground text-xs'}
            >
              {primaryPosition && (
                <span
                  className={cn(
                    'font-semibold',
                    getPositionGroupTextClassName(primaryPosition),
                  )}
                >
                  {positions.join(' ')}
                </span>
              )}
              {primaryPosition && ' · '}
              {PREFERRED_FOOT_LABELS[player.preferredFoot]}
            </span>
          </div>
        </div>
      );
    },
  },
  {
    id: 'team',
    header: 'Time',
    meta: { className: 'w-[19%]' },
    cell: ({ row }) => (
      <TeamBadge
        name={row.original.team.name}
        crestUrl={row.original.team.crestUrl}
        isMine={Boolean(myTeamId) && row.original.team.id === myTeamId}
      />
    ),
  },
  {
    id: 'overallRating',
    accessorFn: (row) => row.latestRating?.overallRating,
    header: ({ column }) => (
      <DataTableColumnHeader column={column}>{'Overall'}</DataTableColumnHeader>
    ),
    sortDescFirst: true,
    meta: { className: 'w-[8%] text-center' },
    cell: ({ row }) => (
      <OverallChip rating={row.original.latestRating?.overallRating ?? null} />
    ),
  },
  {
    id: 'nationality',
    header: 'Nacionalidade',
    meta: { className: 'w-[11%]' },
    cell: ({ row }) => (
      <NationalityCell
        flagUrl={row.original.nationality.flagUrl}
        name={row.original.nationality.name}
      />
    ),
  },
  {
    id: 'age',
    header: 'Idade',
    meta: { className: cn('w-[7%]', NUMERIC_CELL_CLASS) },
    cell: ({ row }) => calculateAge(row.original.birthdate),
  },
  {
    id: 'goals',
    header: 'Gols',
    meta: { className: cn('w-[6%]', NUMERIC_CELL_CLASS) },
    cell: ({ row }) => row.original.stats?.goalsScored ?? '—',
  },
  {
    id: 'assists',
    header: 'Assist.',
    meta: { className: cn('w-[6%]', NUMERIC_CELL_CLASS) },
    cell: ({ row }) => row.original.stats?.goalsAssisted ?? '—',
  },
  {
    id: 'actions',
    header: () => <span className={'sr-only'}>{'Ações'}</span>,
    meta: { className: 'w-[16%] text-right' },
    cell: ({ row }) => {
      const player = row.original;
      const isMine = Boolean(myTeamId) && player.team.id === myTeamId;

      return (
        <div className={'flex items-center justify-end gap-1'}>
          <FavoriteButton playerId={player.id} isFavorite={player.isFavorite} />
          {!isMine && (
            <NegotiateButton
              playerId={player.id}
              team={player.team}
              className={'h-8 rounded-full px-3 text-xs'}
            />
          )}
        </div>
      );
    },
  },
];
