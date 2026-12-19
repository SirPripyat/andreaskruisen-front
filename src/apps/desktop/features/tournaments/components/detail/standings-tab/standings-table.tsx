import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { DataTable, type DataTableGroupRow } from '@/components';
import type { StandingWithOwner } from '@/features/season/tournaments';
import {
  getStandingsColumns,
  type StandingsVariant,
  type StandingZone,
} from './standings-columns';

type StandingsTableProps = {
  standings: StandingWithOwner[];
  myTeamId?: string | null;
  getZone: (standing: StandingWithOwner, index: number) => StandingZone;
  variant?: StandingsVariant;
  getDivider?: (index: number) => DataTableGroupRow | undefined;
};

export const StandingsTable = ({
  standings,
  myTeamId,
  getZone,
  variant = 'full',
  getDivider,
}: StandingsTableProps) => {
  const table = useReactTable({
    data: standings,
    columns: getStandingsColumns({ variant, myTeamId, getZone }),
    getRowId: (standing) => standing.teamId,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <DataTable
      table={table}
      bordered={false}
      getRowClassName={(standing) =>
        standing.teamId === myTeamId ? 'bg-accent-surface/70' : undefined
      }
      getGroupRow={getDivider && ((_, index) => getDivider(index))}
    />
  );
};
