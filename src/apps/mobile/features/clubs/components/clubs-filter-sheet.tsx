import { CheckIcon } from 'lucide-react';
import { useState } from 'react';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetFooter,
  BottomSheetHeader,
} from '@/apps/mobile/components';
import { FilterChips, SearchInput } from '@/components';
import { Button, type SheetHandle } from '@/components/ui';
import { type League, LeagueCell } from '@/features/admin/leagues';
import {
  ALL_LEAGUES,
  type ClubSortField,
  useClubs,
} from '@/features/season/clubs';
import { useDebouncedValue } from '@/hooks';
import { cn, formatNumber, pluralize, type SortOrder } from '@/lib';

type SortValue = 'overall-desc' | 'overall-asc' | 'name-asc';

type SortOption = {
  value: SortValue;
  label: string;
  sortBy: ClubSortField;
  sortOrder: SortOrder;
};

const SORT_OPTIONS: SortOption[] = [
  {
    value: 'overall-desc',
    label: 'Overall · maior',
    sortBy: 'averageOverallRating',
    sortOrder: 'desc',
  },
  {
    value: 'overall-asc',
    label: 'Overall · menor',
    sortBy: 'averageOverallRating',
    sortOrder: 'asc',
  },
  { value: 'name-asc', label: 'Nome A–Z', sortBy: 'name', sortOrder: 'asc' },
];

const toSortValue = (sortBy: ClubSortField, sortOrder: SortOrder): SortValue =>
  SORT_OPTIONS.find(
    (option) => option.sortBy === sortBy && option.sortOrder === sortOrder,
  )?.value ?? 'overall-desc';

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase();

export type ClubsFilterValues = {
  leagueId: string;
  sortBy: ClubSortField;
  sortOrder: SortOrder;
};

// Quantos times a liga do rascunho retornaria — alimenta o botão do rodapé.
const useDraftTotal = (name: string, leagueId: string) => {
  const debouncedLeagueId = useDebouncedValue(leagueId, 350);

  const { data } = useClubs({
    name: name || undefined,
    leagueId: debouncedLeagueId || undefined,
    page: 1,
    pageSize: 1,
    sortBy: 'name',
    sortOrder: 'asc',
  });

  return data?.total;
};

type LeagueOptionButtonProps = {
  league?: League;
  isSelected: boolean;
  onClick: () => void;
};

const LeagueOptionButton = ({
  league,
  isSelected,
  onClick,
}: LeagueOptionButtonProps) => (
  <Button
    variant={'unstyled'}
    type={'button'}
    aria-pressed={isSelected}
    onClick={onClick}
    className={cn(
      'flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-left font-medium text-[15px] active:bg-muted',
      isSelected && 'bg-muted/60',
    )}
  >
    <span className={'min-w-0 flex-1 truncate'}>
      {league ? (
        <LeagueCell logoUrl={league.logoUrl} name={league.name} />
      ) : (
        'Todas as ligas'
      )}
    </span>
    {isSelected && (
      <CheckIcon aria-hidden={true} className={'size-4.5 text-accent'} />
    )}
  </Button>
);

const FieldLabel = ({ children }: { children: string }) => (
  <span
    className={
      'font-mono font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.08em]'
    }
  >
    {children}
  </span>
);

type ClubsFilterContentProps = {
  name: string;
  leagueId: string;
  leagues: League[];
  sortBy: ClubSortField;
  sortOrder: SortOrder;
  onApply: (values: ClubsFilterValues) => void;
  onClear: () => void;
  onClose: () => void;
};

// Monta só com o sheet aberto, então o rascunho nasce dos filtros aplicados.
const ClubsFilterContent = ({
  name,
  leagueId,
  leagues,
  sortBy,
  sortOrder,
  onApply,
  onClear,
  onClose,
}: ClubsFilterContentProps) => {
  const [draftLeagueId, setDraftLeagueId] = useState(leagueId);
  const [draftSort, setDraftSort] = useState<SortValue>(() =>
    toSortValue(sortBy, sortOrder),
  );
  const [leagueSearch, setLeagueSearch] = useState('');
  const total = useDraftTotal(name, draftLeagueId);

  const search = normalize(leagueSearch.trim());
  const visibleLeagues = search
    ? leagues.filter((league) => normalize(league.name).includes(search))
    : leagues;

  const handleApply = () => {
    const sort =
      SORT_OPTIONS.find((option) => option.value === draftSort) ??
      SORT_OPTIONS[0];

    onApply({
      leagueId: draftLeagueId || ALL_LEAGUES,
      sortBy: sort.sortBy,
      sortOrder: sort.sortOrder,
    });
    onClose();
  };

  const handleClear = () => {
    onClear();
    onClose();
  };

  return (
    <>
      <BottomSheetHeader
        title={'Filtros'}
        action={
          <Button
            variant={'unstyled'}
            type={'button'}
            onClick={handleClear}
            className={
              'h-11 px-2 font-semibold text-[15px] text-accent active:opacity-70'
            }
          >
            {'Limpar'}
          </Button>
        }
      />

      <BottomSheetBody className={'flex flex-col gap-5.5 py-4'}>
        <div className={'flex flex-col gap-2'}>
          <FieldLabel>{'Ordenar por'}</FieldLabel>
          <FilterChips
            size={'lg'}
            wrap
            ariaLabel={'Ordenar times'}
            value={draftSort}
            onChange={setDraftSort}
            options={SORT_OPTIONS}
          />
        </div>

        <div className={'flex flex-col gap-2'}>
          <FieldLabel>{'Liga'}</FieldLabel>
          <SearchInput
            value={leagueSearch}
            onChange={setLeagueSearch}
            placeholder={'Buscar liga…'}
            className={
              'max-w-none [&_input]:h-11 [&_input]:rounded-xl [&_input]:bg-background/60 [&_input]:text-[15px]'
            }
          />

          <div className={'flex flex-col gap-1'}>
            {!search && (
              <LeagueOptionButton
                isSelected={!draftLeagueId}
                onClick={() => setDraftLeagueId('')}
              />
            )}
            {visibleLeagues.map((league) => (
              <LeagueOptionButton
                key={league.id}
                league={league}
                isSelected={league.id === draftLeagueId}
                onClick={() => setDraftLeagueId(league.id)}
              />
            ))}
            {visibleLeagues.length === 0 && (
              <p className={'px-3 py-2 text-muted-foreground text-sm'}>
                {'Nenhuma liga encontrada.'}
              </p>
            )}
          </div>
        </div>
      </BottomSheetBody>

      <BottomSheetFooter>
        <Button
          className={'h-12 flex-1 rounded-xl font-bold text-[15px]'}
          onClick={handleApply}
        >
          {total === undefined
            ? 'Aplicar filtros'
            : `Ver ${formatNumber(total)} ${pluralize(total, 'time', 'times')}`}
        </Button>
      </BottomSheetFooter>
    </>
  );
};

type ClubsFilterSheetProps = Omit<ClubsFilterContentProps, 'onClose'> & {
  // Abre com `handle.open(null)` (ação do header).
  handle: SheetHandle;
};

export const ClubsFilterSheet = ({
  handle,
  ...props
}: ClubsFilterSheetProps) => (
  <BottomSheet handle={handle} size={'tall'}>
    <ClubsFilterContent {...props} onClose={() => handle.close()} />
  </BottomSheet>
);
