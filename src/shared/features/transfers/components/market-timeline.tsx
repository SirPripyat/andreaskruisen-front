import { useMemo, useState } from 'react';
import { type SelectOption, SelectOptions, Skeleton } from '@/components/ui';
import { useSeasonSquads } from '@/features/season/squads';
import { formatShortDate, getErrorMessage } from '@/lib';
import { useTransfers } from '../hooks';
import type { Transfer } from '../types';
import { TeamOption } from './team-option';
import { TransferTicket } from './transfer-ticket';

const ALL_TEAMS = 'ALL';

const dayKey = (date: string) => new Date(date).toDateString();

const dayHeading = (date: string) => {
  const today = new Date();
  const target = new Date(date);
  const diffDays = Math.round(
    (new Date(today.toDateString()).getTime() -
      new Date(target.toDateString()).getTime()) /
      86_400_000,
  );

  if (diffDays === 0) return `Hoje · ${formatShortDate(target)}`;
  if (diffDays === 1) return `Ontem · ${formatShortDate(target)}`;
  return formatShortDate(target);
};

const groupByDay = (transfers: Transfer[]) => {
  const sorted = [...transfers].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const groups = new Map<string, Transfer[]>();
  for (const transfer of sorted) {
    const key = dayKey(transfer.date);
    const group = groups.get(key) ?? [];
    group.push(transfer);
    groups.set(key, group);
  }

  return Array.from(groups.values());
};

export const MarketTimeline = () => {
  const [teamId, setTeamId] = useState<string>(ALL_TEAMS);

  const hasTeam = teamId !== ALL_TEAMS;
  const { data: squads } = useSeasonSquads();
  const {
    data: transfers,
    isPending,
    isError,
    error,
  } = useTransfers(hasTeam ? { teamId } : {});

  const memberTeams = useMemo(
    () =>
      (squads ?? [])
        .map((squad) => squad.team)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [squads],
  );

  const teamOptions: SelectOption[] = [
    { value: ALL_TEAMS, label: 'Todos os times' },
    ...memberTeams.map((team) => ({
      value: team.id,
      label: <TeamOption team={team} />,
    })),
  ];

  const selectedTeam = memberTeams.find((team) => team.id === teamId);

  const groups = useMemo(() => groupByDay(transfers ?? []), [transfers]);
  const count = transfers?.length ?? 0;

  return (
    <div className={'flex flex-col gap-4'}>
      <div className={'flex flex-wrap items-center gap-3'}>
        <SelectOptions
          value={teamId}
          onValueChange={setTeamId}
          options={teamOptions}
          triggerClassName={'w-full sm:w-56'}
        />
        {!isPending && !isError && (
          <span className={'text-muted-foreground text-xs'}>
            {selectedTeam
              ? `${count} transferências envolvendo ${selectedTeam.name}`
              : `${count} transferências nesta janela`}
          </span>
        )}
      </div>

      {isPending ? (
        <div className={'flex flex-col gap-2'}>
          <Skeleton className={'h-16 w-full'} />
          <Skeleton className={'h-16 w-full'} />
          <Skeleton className={'h-16 w-full'} />
        </div>
      ) : isError ? (
        <p className={'text-destructive text-sm'}>
          {getErrorMessage(
            error,
            'Não foi possível carregar as transferências.',
          )}
        </p>
      ) : groups.length === 0 ? (
        <p className={'p-6 text-center text-muted-foreground text-sm'}>
          {hasTeam
            ? 'Nenhuma transferência encontrada para esse time.'
            : 'Nenhuma transferência registrada ainda.'}
        </p>
      ) : (
        <div className={'flex flex-col gap-6'}>
          {groups.map((group) => (
            <div
              key={dayKey(group[0].date)}
              className={'flex flex-col gap-2.5'}
            >
              <div
                className={
                  'flex items-center gap-2.5 font-mono text-[11px] text-muted-foreground uppercase tracking-wide'
                }
              >
                {dayHeading(group[0].date)}
                <span className={'h-px flex-1 bg-border'} />
              </div>

              <div className={'flex flex-col gap-2'}>
                {group.map((transfer) => (
                  <TransferTicket
                    key={transfer.transferId}
                    transfer={transfer}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
