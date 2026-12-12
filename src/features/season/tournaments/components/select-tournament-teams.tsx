import {
  ArrowLeftRightIcon,
  PlusIcon,
  SparklesIcon,
  XIcon,
} from 'lucide-react';
import { useState } from 'react';
import { OverallRatingBadge, SearchInput, TeamCell } from '@/components';
import {
  Button,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  SelectOptions,
  Skeleton,
  toSelectOptions,
} from '@/components/ui';
import type { TeamWithRatings } from '@/features/admin/teams';
import { useUsers } from '@/features/admin/users';
import { useClubs } from '@/features/season/clubs';
import { useDebouncedValue } from '@/hooks';
import { cn } from '@/lib';
import { useFillRemainingTeams } from '../hooks';
import type { RosterAutoOrigin } from '../types';
import { RosterOriginBadge } from './create-tournament-drawer/roster-auto-fill';

export type SelectedTeamEntry = {
  team: TeamWithRatings;
  ownerId?: string;
};

const CPU_OPTION = 'cpu';
const PAGE_SIZE = 6;
const RING_RADIUS = 24;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const SKELETON_ROW_KEYS = Array.from(
  { length: PAGE_SIZE },
  (_, index) => `skeleton-team-row-${index}`,
);

export const getUsedOwnerIds = (
  selectedTeams: Map<string, SelectedTeamEntry>,
): Set<string> =>
  new Set(
    Array.from(selectedTeams.values())
      .map((entry) => entry.ownerId)
      .filter((ownerId): ownerId is string => !!ownerId),
  );

// Dono (participante) de um time do elenco — "CPU" quando ninguém joga com
// ele. Um participante só pode ter um time, por isso usedOwnerIds.
export const TeamOwnerSelect = ({
  teamId,
  ownerId,
  usedOwnerIds,
  onOwnerChange,
  triggerClassName,
}: {
  teamId: string;
  ownerId?: string;
  usedOwnerIds: Set<string>;
  onOwnerChange: (teamId: string, ownerId: string | undefined) => void;
  triggerClassName?: string;
}) => {
  const { data: users } = useUsers();

  return (
    <SelectOptions
      value={ownerId ?? CPU_OPTION}
      onValueChange={(value) =>
        onOwnerChange(teamId, value === CPU_OPTION ? undefined : value)
      }
      options={toSelectOptions(
        { value: CPU_OPTION, label: 'CPU' },
        users,
        (user) => ({
          value: user.id,
          label: user.name,
          disabled: usedOwnerIds.has(user.id) && user.id !== ownerId,
        }),
      )}
      triggerClassName={triggerClassName}
    />
  );
};

type TeamResultActionProps = {
  isSelected: boolean;
  isDisabled: boolean;
  isSwap: boolean;
  onClick: () => void;
};

const TeamResultAction = ({
  isSelected,
  isDisabled,
  isSwap,
  onClick,
}: TeamResultActionProps) => {
  if (isSelected)
    return (
      <Button
        type={'button'}
        variant={'secondary'}
        size={'sm'}
        onClick={onClick}
        className={'text-destructive'}
      >
        <XIcon />
        {'Remover'}
      </Button>
    );

  return (
    <Button
      type={'button'}
      variant={'outline'}
      size={'sm'}
      disabled={isDisabled}
      onClick={onClick}
    >
      {isSwap ? <ArrowLeftRightIcon /> : <PlusIcon />}
      {isSwap ? 'Trocar' : 'Selecionar'}
    </Button>
  );
};

export const SelectTournamentTeams = ({
  selectedTeams,
  onSelect,
  onRemove,
  onOwnerChange,
  maxTeams,
  canAssignOwners,
  canAutoFill = true,
  teamOrigins,
  swapCandidate,
  onSwap,
  showSelectionPanel = true,
  showResultsOnlyWhenSearching = false,
  searchPlaceholder = 'Buscar time...',
}: {
  selectedTeams: Map<string, SelectedTeamEntry>;
  onSelect: (team: TeamWithRatings) => void;
  onRemove: (teamId: string) => void;
  onOwnerChange: (teamId: string, ownerId: string | undefined) => void;
  maxTeams?: number;
  canAssignOwners: boolean;
  canAutoFill?: boolean;
  // Origem dos times preenchidos automaticamente (Sorteado / Melhor).
  teamOrigins?: ReadonlyMap<string, RosterAutoOrigin>;
  // Elenco cheio: escolher um time troca por esse automático em vez de
  // bloquear (ver getSwapCandidate).
  swapCandidate?: TeamWithRatings;
  onSwap?: (outTeamId: string, team: TeamWithRatings) => void;
  // Sem o painel lateral do elenco — quem usa mostra a seleção por conta
  // própria (ex.: ChampionsRosterBoard).
  showSelectionPanel?: boolean;
  // Lista de resultados só aparece enquanto há busca digitada.
  showResultsOnlyWhenSearching?: boolean;
  searchPlaceholder?: string;
}) => {
  const [draftName, setDraftName] = useState('');
  const [page, setPage] = useState(1);
  const debouncedName = useDebouncedValue(draftName, 400);

  const { data, isPending } = useClubs({
    name: debouncedName || undefined,
    page,
    pageSize: PAGE_SIZE,
    sortBy: 'averageOverallRating',
    sortOrder: 'desc',
  });

  const { remaining, isFilling, fillRemaining } = useFillRemainingTeams({
    selectedTeamIds: new Set(selectedTeams.keys()),
    maxTeams,
    onSelect,
  });

  const teams = data?.data ?? [];
  const isLimitReached =
    maxTeams !== undefined && selectedTeams.size >= maxTeams;
  const usedOwnerIds = getUsedOwnerIds(selectedTeams);
  const showResults = !showResultsOnlyWhenSearching || draftName.trim() !== '';
  const ringRatio = maxTeams ? Math.min(1, selectedTeams.size / maxTeams) : 0;
  const ringComplete = !!maxTeams && selectedTeams.size === maxTeams;

  return (
    <div
      className={cn(
        'grid gap-4',
        showSelectionPanel && 'md:grid-cols-[1fr_17rem]',
      )}
    >
      <div className={'flex min-w-0 flex-col gap-3'}>
        <div className={'flex items-center gap-2'}>
          <SearchInput
            value={draftName}
            onChange={(value) => {
              setDraftName(value);
              setPage(1);
            }}
            placeholder={searchPlaceholder}
            className={'max-w-full'}
          />
          {canAutoFill && maxTeams !== undefined && remaining > 0 && (
            <Button
              type={'button'}
              variant={'outline'}
              size={'sm'}
              disabled={isFilling}
              onClick={fillRemaining}
              className={'shrink-0'}
            >
              <SparklesIcon />
              {isFilling ? 'Completando...' : `+${remaining} melhores`}
            </Button>
          )}
        </div>

        {showResults && (
          <div className={'divide-y overflow-hidden rounded-xl border'}>
            {isPending &&
              SKELETON_ROW_KEYS.map((rowKey) => (
                <div key={rowKey} className={'flex items-center gap-2 p-2'}>
                  <Skeleton className={'size-8 shrink-0 rounded-full'} />
                  <Skeleton className={'h-5 w-full max-w-40'} />
                </div>
              ))}

            {!isPending && teams.length === 0 && (
              <div
                className={
                  'flex h-24 items-center justify-center text-muted-foreground text-sm'
                }
              >
                {'Nenhum time encontrado.'}
              </div>
            )}

            {!isPending &&
              teams.map((team) => {
                const isSelected = selectedTeams.has(team.id);
                const swapTarget =
                  !isSelected && isLimitReached && onSwap
                    ? swapCandidate
                    : undefined;
                return (
                  <div
                    key={team.id}
                    className={'flex items-center gap-2 p-2 text-sm'}
                  >
                    <div className={'min-w-0 flex-1'}>
                      <TeamCell
                        crestUrl={team.crestUrl}
                        name={team.name}
                        size={'md'}
                      />
                      <span
                        className={cn(
                          'flex items-center gap-1.5 pl-8 text-muted-foreground text-xs',
                          swapTarget && 'text-accent',
                        )}
                      >
                        <span className={'truncate'}>
                          {swapTarget
                            ? `Entra no lugar de ${swapTarget.name}`
                            : team.league.name}
                        </span>
                        {isSelected && (
                          <RosterOriginBadge
                            origin={teamOrigins?.get(team.id)}
                          />
                        )}
                      </span>
                    </div>
                    <OverallRatingBadge rating={team.averageOverallRating} />
                    <TeamResultAction
                      isSelected={isSelected}
                      isDisabled={!isSelected && !swapTarget && isLimitReached}
                      isSwap={!!swapTarget}
                      onClick={() => {
                        if (isSelected) return onRemove(team.id);
                        if (swapTarget && onSwap)
                          return onSwap(swapTarget.id, team);
                        onSelect(team);
                      }}
                    />
                  </div>
                );
              })}
          </div>
        )}

        {showResults && data && data.totalPages > 1 && (
          <Pagination className={'mx-0 w-fit'}>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href={'#'}
                  text={'Anterior'}
                  onClick={(event) => {
                    event.preventDefault();
                    setPage((current) => Math.max(1, current - 1));
                  }}
                  aria-disabled={page === 1}
                  className={cn(page === 1 && 'pointer-events-none opacity-50')}
                />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext
                  href={'#'}
                  text={'Próxima'}
                  onClick={(event) => {
                    event.preventDefault();
                    setPage((current) =>
                      Math.min(data.totalPages, current + 1),
                    );
                  }}
                  aria-disabled={page === data.totalPages}
                  className={cn(
                    page === data.totalPages &&
                      'pointer-events-none opacity-50',
                  )}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
      </div>

      {showSelectionPanel && (
        <div
          className={
            'flex flex-col gap-3 rounded-xl border bg-background p-3 md:sticky md:top-0 md:self-start'
          }
        >
          <div className={'flex items-center gap-3'}>
            <svg
              width={56}
              height={56}
              viewBox={'0 0 56 56'}
              className={'shrink-0'}
              aria-hidden={'true'}
            >
              <circle
                cx={28}
                cy={28}
                r={RING_RADIUS}
                fill={'none'}
                stroke={'var(--color-border)'}
                strokeWidth={5}
              />
              <circle
                cx={28}
                cy={28}
                r={RING_RADIUS}
                fill={'none'}
                stroke={
                  ringComplete ? 'var(--color-success)' : 'var(--color-accent)'
                }
                strokeWidth={5}
                strokeLinecap={'round'}
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={RING_CIRCUMFERENCE * (1 - ringRatio)}
                transform={'rotate(-90 28 28)'}
                className={'transition-all'}
              />
            </svg>
            <div className={'flex flex-col'}>
              <span className={'font-mono font-semibold text-lg tabular-nums'}>
                {selectedTeams.size}/{maxTeams ?? '—'}
              </span>
              <span className={'text-muted-foreground text-xs'}>
                {'times no elenco'}
              </span>
            </div>
          </div>

          <div className={'flex max-h-72 flex-col gap-1.5 overflow-y-auto'}>
            {selectedTeams.size === 0 ? (
              <div
                className={
                  'rounded-lg border border-dashed p-4 text-center text-muted-foreground text-xs'
                }
              >
                {
                  'Nenhum time no elenco ainda. Selecione times na lista ao lado.'
                }
              </div>
            ) : (
              Array.from(selectedTeams.values()).map(({ team, ownerId }) => (
                <div
                  key={team.id}
                  className={
                    'flex items-center gap-1.5 rounded-lg border bg-surface p-1.5'
                  }
                >
                  <img
                    src={team.crestUrl}
                    alt={''}
                    className={'size-4 shrink-0 object-contain'}
                    onError={(event) => {
                      event.currentTarget.style.visibility = 'hidden';
                    }}
                  />
                  <span
                    className={'min-w-0 flex-1 truncate font-medium text-xs'}
                  >
                    {team.name}
                  </span>
                  <RosterOriginBadge origin={teamOrigins?.get(team.id)} />
                  {canAssignOwners && (
                    <TeamOwnerSelect
                      teamId={team.id}
                      ownerId={ownerId}
                      usedOwnerIds={usedOwnerIds}
                      onOwnerChange={onOwnerChange}
                      triggerClassName={'h-6 w-20 px-1.5 text-[11px]'}
                    />
                  )}
                  <Button
                    type={'button'}
                    variant={'ghost'}
                    size={'icon-xs'}
                    onClick={() => onRemove(team.id)}
                    aria-label={`Remover ${team.name}`}
                  >
                    <XIcon />
                  </Button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
