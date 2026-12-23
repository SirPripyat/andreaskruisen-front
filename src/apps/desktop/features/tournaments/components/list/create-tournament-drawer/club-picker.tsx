import {
  ArrowLeftRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Button, SearchInput, Skeleton } from '@/components';
import type { TeamWithRatings } from '@/features/admin/teams';
import { useClubs } from '@/features/season/clubs';
import type { SelectedTeamEntry } from '@/features/season/tournaments';
import { useDebouncedValue } from '@/hooks';
import { cn } from '@/lib';
import { getEstimatedPot } from '../../../utils';
import { ClubRow } from './club-row';

const PAGE_SIZE = 10;
const SKELETON_KEYS = Array.from(
  { length: 6 },
  (_, index) => `club-skeleton-${index}`,
);

type ClubPickerProps = {
  selectedTeams: Map<string, SelectedTeamEntry>;
  maxTeams: number;
  // Elenco cheio: adicionar troca por esse automático (ver getSwapCandidate).
  swapCandidate?: TeamWithRatings;
  onSelect: (team: TeamWithRatings) => void;
  onSwap: (outTeamId: string, team: TeamWithRatings) => void;
  // CHAMPIONS: duas colunas e o pote estimado de cada clube.
  showPots?: boolean;
};

// Busca e lista de clubes disponíveis (por overall) pra montar o elenco.
export const ClubPicker = ({
  selectedTeams,
  maxTeams,
  swapCandidate,
  onSelect,
  onSwap,
  showPots = false,
}: ClubPickerProps) => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebouncedValue(search, 400);

  const { data, isPending } = useClubs({
    name: debouncedSearch || undefined,
    page,
    pageSize: PAGE_SIZE,
    sortBy: 'averageOverallRating',
    sortOrder: 'desc',
  });

  const clubs = (data?.data ?? []).filter(
    (team) => !selectedTeams.has(team.id),
  );
  const isFull = selectedTeams.size >= maxTeams;
  const selectedOveralls = Array.from(selectedTeams.values()).map(
    (entry) => entry.team.averageOverallRating,
  );
  const totalPages = data?.totalPages ?? 1;

  return (
    <section
      aria-label={'Clubes disponíveis'}
      className={'flex min-w-0 flex-col gap-3'}
    >
      <div className={'flex items-center gap-3'}>
        <SearchInput
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          placeholder={showPots ? 'Buscar clube pra adicionar' : 'Buscar clube'}
          className={'h-11 max-w-full flex-1'}
        />
        {showPots && (
          <span
            className={'shrink-0 font-mono text-[11px] text-muted-foreground'}
          >
            {'entra no pote pelo overall'}
          </span>
        )}
      </div>

      {isFull && swapCandidate && (
        <div
          className={
            'flex items-start gap-2 rounded-[10px] bg-info-surface px-3 py-2.5 text-info text-xs leading-[1.45]'
          }
        >
          <ArrowLeftRightIcon
            aria-hidden={'true'}
            className={'mt-px size-3.5 shrink-0'}
          />
          <span>
            {`Elenco cheio. Adicionar um clube troca o automático de menor overall (${swapCandidate.name}).`}
          </span>
        </div>
      )}

      {!showPots && !(isFull && swapCandidate) && (
        <div className={'flex items-center justify-between'}>
          <span
            className={
              'font-mono font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.12em]'
            }
          >
            {'Clubes disponíveis'}
          </span>
          <span className={'font-mono text-[11px] text-muted-foreground'}>
            {'por overall'}
          </span>
        </div>
      )}

      <ul
        className={cn(
          'grid gap-1.5',
          showPots ? 'grid-cols-2 gap-x-2.5' : 'grid-cols-1',
        )}
      >
        {isPending &&
          SKELETON_KEYS.map((key) => (
            <li key={key}>
              <Skeleton className={'h-11 w-full rounded-[10px]'} />
            </li>
          ))}

        {!isPending &&
          clubs.map((team) => (
            <ClubRow
              key={team.id}
              team={team}
              pot={
                showPots
                  ? getEstimatedPot(team.averageOverallRating, selectedOveralls)
                  : undefined
              }
              action={isFull ? (swapCandidate ? 'swap' : 'blocked') : 'add'}
              onClick={() =>
                isFull && swapCandidate
                  ? onSwap(swapCandidate.id, team)
                  : onSelect(team)
              }
            />
          ))}

        {!isPending && clubs.length === 0 && (
          <li
            className={cn(
              'flex h-20 items-center justify-center text-muted-foreground text-sm',
              showPots && 'col-span-2',
            )}
          >
            {'Nenhum clube encontrado.'}
          </li>
        )}
      </ul>

      {totalPages > 1 && (
        <div className={'flex items-center justify-between'}>
          <span className={'font-mono text-[11px] text-muted-foreground'}>
            {`Página ${page} de ${totalPages}`}
          </span>
          <div className={'flex gap-1'}>
            <Button
              type={'button'}
              variant={'outline'}
              size={'icon'}
              aria-label={'Página anterior'}
              disabled={page === 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
            >
              <ChevronLeftIcon />
            </Button>
            <Button
              type={'button'}
              variant={'outline'}
              size={'icon'}
              aria-label={'Próxima página'}
              disabled={page === totalPages}
              onClick={() =>
                setPage((current) => Math.min(totalPages, current + 1))
              }
            >
              <ChevronRightIcon />
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};
