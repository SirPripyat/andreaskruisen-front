import {
  type ColumnDef,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import {
  DataTable,
  DataTableColumnHeader,
  DataTablePagination,
  OverallRatingBadge,
  PageHeader,
  SearchInput,
  TeamCell,
} from '@/components';
import {
  calculateAge,
  formatNumber,
  PREFERRED_FOOT_LABELS,
  pluralize,
} from '@/lib';
import {
  AvatarPlayer,
  NationalityCell,
  PlayerPositionCell,
} from './components';
import { usePlayersScreen } from './hooks';
import type { PlayerListItem } from './types';

const PAGE_SIZE = 10;

const columns: ColumnDef<PlayerListItem>[] = [
  {
    accessorKey: 'name',
    header: ({ column }) => (
      <DataTableColumnHeader column={column}>Jogador</DataTableColumnHeader>
    ),
    cell: ({ row }) => <AvatarPlayer {...row.original} />,
  },
  {
    id: 'overallRating',
    accessorFn: (row) => row.latestRating?.overallRating,
    header: ({ column }) => (
      <DataTableColumnHeader column={column}>Overall</DataTableColumnHeader>
    ),
    sortDescFirst: true,
    cell: ({ row }) => (
      <OverallRatingBadge
        rating={row.original.latestRating?.overallRating ?? null}
      />
    ),
  },
  {
    id: 'positions',
    header: 'Posições',
    cell: ({ row }) => (
      <PlayerPositionCell positions={row.original.positions} />
    ),
  },
  {
    id: 'team',
    header: 'Equipe',
    cell: ({ row }) => (
      <TeamCell
        name={row.original.team.name}
        crestUrl={row.original.team.crestUrl}
      />
    ),
  },
  {
    id: 'nationality',
    header: 'Nacionalidade',
    cell: ({ row }) => (
      <NationalityCell
        flagUrl={row.original.nationality.flagUrl}
        name={row.original.nationality.name}
      />
    ),
  },
  {
    id: 'foot',
    header: 'Pé preferido',
    cell: ({ row }) => PREFERRED_FOOT_LABELS[row.original.preferredFoot],
  },
  {
    id: 'age',
    header: 'Idade',
    cell: ({ row }) => calculateAge(row.original.birthdate),
  },
];

export const PlayersScreen = () => {
  const {
    players,
    sorting,
    onSortingChange,
    setFilters,
    draftName,
    setDraftName,
    isPending,
    isError,
    error,
    data,
  } = usePlayersScreen();

  const table = useReactTable({
    data: players,
    columns,
    state: { sorting },
    enableSortingRemoval: false,
    onSortingChange,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <>
      <PageHeader
        title={'Jogadores'}
        description={
          'Base de jogadores extraída do scraper, com posições, nacionalidade e avaliações.'
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          value={draftName}
          onChange={setDraftName}
          placeholder="Buscar jogador..."
          className="w-full sm:w-auto"
        />
        {data && (
          <span className="text-muted-foreground text-xs">
            {formatNumber(data.total)}{' '}
            {pluralize(data.total, 'jogador', 'jogadores')}
          </span>
        )}
      </div>

      <DataTable
        table={table}
        isPending={isPending}
        isError={isError}
        error={error}
        errorMessage="Não foi possível carregar os jogadores."
        emptyMessage="Nenhum jogador encontrado."
        skeletonRowCount={PAGE_SIZE}
      />

      {data && (
        <DataTablePagination
          page={data.page}
          totalPages={data.totalPages}
          onPageChange={(nextPage) => setFilters({ page: nextPage })}
        />
      )}
    </>
  );
};
