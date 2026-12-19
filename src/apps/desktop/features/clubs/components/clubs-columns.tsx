import type { ColumnDef } from '@tanstack/react-table';
import { Link } from 'react-router';
import { OverallChip } from '@/apps/desktop/features/players/components';
import { TeamCrest } from '@/components';
import { DataTableColumnHeader } from '@/components/ui';
import type { ClubWithRatings } from '@/features/season/clubs';
import { MY_CLUB_PILL_CLASS } from './club-card';
import { ClubRatingBar } from './club-rating-bar';

type RatingKey =
  | 'averageAttackRating'
  | 'averageMidfieldRating'
  | 'averageDefenseRating';

const ratingColumn = (
  id: RatingKey,
  label: string,
): ColumnDef<ClubWithRatings> => ({
  id,
  accessorFn: (row) => row[id],
  header: ({ column }) => (
    <DataTableColumnHeader column={column}>{label}</DataTableColumnHeader>
  ),
  sortDescFirst: true,
  meta: { className: 'w-[14%]' },
  cell: ({ row }) => {
    const value = row.original[id];

    return (
      <div
        className={
          'flex items-center gap-2.5 font-mono font-semibold text-xs tabular-nums'
        }
      >
        <ClubRatingBar value={value} className={'flex-1'} />
        <span className={'w-5 text-right'}>{value ?? '-'}</span>
      </div>
    );
  },
});

export const getClubsColumns = (
  myTeamId: string | null,
): ColumnDef<ClubWithRatings>[] => [
  {
    id: 'rank',
    header: '#',
    meta: { className: 'w-[5%]' },
    cell: ({ row }) => (
      <span className={'font-mono text-muted-foreground tabular-nums'}>
        {row.index + 1}
      </span>
    ),
  },
  {
    accessorKey: 'name',
    header: ({ column }) => (
      <DataTableColumnHeader column={column}>{'Equipe'}</DataTableColumnHeader>
    ),
    meta: { className: 'w-[31%]' },
    cell: ({ row }) => {
      const club = row.original;

      return (
        <div className={'flex min-w-0 items-center gap-3'}>
          <span
            className={
              'grid size-9 shrink-0 place-items-center rounded-[10px] bg-muted'
            }
          >
            <TeamCrest size={'sm'} crestUrl={club.crestUrl} />
          </span>
          <div className={'flex min-w-0 flex-col'}>
            <span className={'flex min-w-0 items-center gap-1.5'}>
              <Link
                to={`/teams/${club.id}`}
                className={'truncate font-semibold hover:underline'}
              >
                {club.name}
              </Link>
              {Boolean(myTeamId) && club.id === myTeamId && (
                <span className={MY_CLUB_PILL_CLASS}>{'Seu time'}</span>
              )}
            </span>
            <span
              className={'truncate font-mono text-muted-foreground text-xs'}
            >
              {club.league.name}
            </span>
          </div>
        </div>
      );
    },
  },
  {
    id: 'formation',
    header: 'Formação',
    meta: { className: 'w-[12%]' },
    cell: ({ row }) =>
      row.original.formation === null ? (
        <span className={'font-mono text-muted-foreground'}>
          {'Sem formação'}
        </span>
      ) : (
        <span className={'font-mono'}>{row.original.formation}</span>
      ),
  },
  {
    id: 'averageOverallRating',
    accessorFn: (row) => row.averageOverallRating,
    header: ({ column }) => (
      <DataTableColumnHeader column={column}>{'OVR'}</DataTableColumnHeader>
    ),
    sortDescFirst: true,
    meta: { className: 'w-[10%] text-center' },
    cell: ({ row }) => (
      <OverallChip rating={row.original.averageOverallRating} />
    ),
  },
  ratingColumn('averageAttackRating', 'Ataque'),
  ratingColumn('averageMidfieldRating', 'Meio'),
  ratingColumn('averageDefenseRating', 'Defesa'),
];
