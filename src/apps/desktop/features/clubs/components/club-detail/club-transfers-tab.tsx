import { ArrowDownIcon, ArrowUpIcon, CoinsIcon } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { FilterChips, TeamCrest } from '@/components';
import { Skeleton } from '@/components/ui';
import {
  type TeamTransferView,
  toTeamPerspective,
} from '@/features/season/team-detail';
import type { Transfer, TransferPlayer } from '@/features/season/transfers';
import { cn, formatNumber, formatShortDate, pluralize } from '@/lib';
import { TRANSFER_ORIGINS } from '@/shared/features/transfers';
import {
  EMPTY_CLASS,
  KICKER_CLASS,
  PILL_CLASS,
  TABLE_CELL_CLASS,
  TABLE_HEAD_CLASS,
} from './club-detail-constants';

type OriginFilter = 'all' | Transfer['originType'];

const ORIGIN_PILL_CLASS: Record<Transfer['originType'], string> = {
  MARKET: 'bg-info-surface text-info',
  NEGOTIATION: 'bg-warning-surface text-warning',
};

const VALUE_CLASS =
  'font-display font-extrabold text-[32px] tabular-nums leading-none';

const averageOverall = (players: TransferPlayer[]) =>
  players.length === 0
    ? null
    : Math.round(
        players.reduce((sum, player) => sum + player.overall, 0) /
          players.length,
      );

const PlayersCell = ({
  players,
  direction,
}: {
  players: TransferPlayer[];
  direction: 'in' | 'out';
}) => {
  if (players.length === 0)
    return <span className={'text-muted-foreground'}>{'—'}</span>;

  const Icon = direction === 'in' ? ArrowDownIcon : ArrowUpIcon;

  return (
    <span className={'flex flex-col gap-1.5'}>
      {players.map((player) => (
        <span key={player.id} className={'flex min-w-0 items-center gap-2'}>
          <span
            role={'img'}
            aria-label={direction === 'in' ? 'chegou' : 'saiu'}
            className={cn(
              'grid size-5 shrink-0 place-items-center rounded-md',
              direction === 'in'
                ? 'bg-success-surface text-success'
                : 'bg-accent-surface text-accent',
            )}
          >
            <Icon className={'size-3'} strokeWidth={2.5} />
          </span>
          <Link
            to={`/players/${player.id}`}
            className={'truncate font-semibold hover:underline'}
          >
            {player.name}
          </Link>
          <span className={'font-mono text-[11px] text-muted-foreground'}>
            {player.overall}
          </span>
        </span>
      ))}
    </span>
  );
};

type ClubTransfersTabProps = {
  teamId: string;
  transfers: Transfer[];
  isPending: boolean;
};

export const ClubTransfersTab = ({
  teamId,
  transfers,
  isPending,
}: ClubTransfersTabProps) => {
  const [filter, setFilter] = useState<OriginFilter>('all');

  if (isPending)
    return (
      <div className={'flex flex-col gap-4'}>
        <Skeleton className={'h-28 w-full rounded-2xl'} />
        <Skeleton className={'h-80 w-full rounded-2xl'} />
      </div>
    );

  const views = transfers
    .map((transfer) => toTeamPerspective(transfer, teamId))
    .filter((view): view is TeamTransferView => view !== null)
    .sort(
      (a, b) =>
        new Date(b.transfer.date).getTime() -
        new Date(a.transfer.date).getTime(),
    );

  if (views.length === 0)
    return (
      <p className={EMPTY_CLASS}>
        {'Nenhuma transferência envolvendo este time nesta temporada.'}
      </p>
    );

  const received = views.flatMap((view) => view.received);
  const sent = views.flatMap((view) => view.sent);
  const totalCost = views.reduce((sum, view) => sum + view.transfer.cost, 0);
  const receivedAverage = averageOverall(received);
  const sentAverage = averageOverall(sent);

  const countOf = (origin: Transfer['originType']) =>
    views.filter((view) => view.transfer.originType === origin).length;
  const filterOptions = [
    { value: 'all' as const, label: 'Todas', count: views.length },
    { value: 'MARKET' as const, label: 'Mercado', count: countOf('MARKET') },
    {
      value: 'NEGOTIATION' as const,
      label: 'Negociação',
      count: countOf('NEGOTIATION'),
    },
  ];
  const visible = views.filter(
    (view) => filter === 'all' || view.transfer.originType === filter,
  );

  return (
    <div className={'flex flex-col gap-6'}>
      <section
        aria-label={'Resumo de transferências'}
        className={'grid grid-cols-3 overflow-hidden rounded-2xl border'}
      >
        <div className={'flex flex-col gap-2 border-r px-5 py-4.5'}>
          <span className={KICKER_CLASS}>{'Chegadas'}</span>
          <span className={cn(VALUE_CLASS, 'text-success')}>
            {received.length}
          </span>
          <span className={'text-[13px] text-muted-foreground'}>
            {receivedAverage === null ? (
              'Nenhum jogador chegou'
            ) : (
              <>
                {'OVR médio de quem chegou '}
                <span className={'font-semibold text-foreground'}>
                  {receivedAverage}
                </span>
              </>
            )}
          </span>
        </div>
        <div className={'flex flex-col gap-2 border-r px-5 py-4.5'}>
          <span className={KICKER_CLASS}>{'Saídas'}</span>
          <span className={cn(VALUE_CLASS, 'text-accent')}>{sent.length}</span>
          <span className={'text-[13px] text-muted-foreground'}>
            {sentAverage === null ? (
              'Nenhum jogador saiu'
            ) : (
              <>
                {'OVR médio de quem saiu '}
                <span className={'font-semibold text-foreground'}>
                  {sentAverage}
                </span>
              </>
            )}
          </span>
        </div>
        <div className={'flex flex-col gap-2 px-5 py-4.5'}>
          <span className={KICKER_CLASS}>{'Valor movimentado'}</span>
          <span className={'flex items-center gap-2'}>
            <CoinsIcon className={'size-5 text-value'} />
            <span className={cn(VALUE_CLASS, 'text-value')}>
              {formatNumber(totalCost)}
            </span>
          </span>
          <span className={'text-[13px] text-muted-foreground'}>
            em {views.length}{' '}
            {pluralize(views.length, 'transferência', 'transferências')} na
            temporada
          </span>
        </div>
      </section>

      <FilterChips
        size={'lg'}
        wrap={true}
        ariaLabel={'Filtrar transferências'}
        value={filter}
        onChange={setFilter}
        options={filterOptions}
      />

      {visible.length === 0 ? (
        <p className={EMPTY_CLASS}>{'Nenhuma transferência neste filtro.'}</p>
      ) : (
        <div className={'overflow-x-auto rounded-2xl border'}>
          <table
            className={'w-full min-w-[860px] border-separate border-spacing-0'}
          >
            <thead>
              <tr>
                <th scope={'col'} className={cn(TABLE_HEAD_CLASS, 'w-[10%]')}>
                  {'Data'}
                </th>
                <th scope={'col'} className={cn(TABLE_HEAD_CLASS, 'w-[13%]')}>
                  {'Origem'}
                </th>
                <th scope={'col'} className={cn(TABLE_HEAD_CLASS, 'w-[24%]')}>
                  {'Chegaram'}
                </th>
                <th scope={'col'} className={cn(TABLE_HEAD_CLASS, 'w-[24%]')}>
                  {'Saíram'}
                </th>
                <th scope={'col'} className={cn(TABLE_HEAD_CLASS, 'w-[18%]')}>
                  {'Com'}
                </th>
                <th
                  scope={'col'}
                  className={cn(TABLE_HEAD_CLASS, 'w-[11%] text-right')}
                >
                  {'Custo'}
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.map((view) => {
                const originType = view.transfer.originType;

                return (
                  <tr
                    key={view.transfer.transferId}
                    className={'group hover:bg-muted/40'}
                  >
                    <td
                      className={cn(
                        TABLE_CELL_CLASS,
                        'align-top font-mono text-muted-foreground',
                      )}
                    >
                      {formatShortDate(view.transfer.date)}
                    </td>
                    <td className={cn(TABLE_CELL_CLASS, 'align-top')}>
                      <span
                        className={cn(
                          PILL_CLASS,
                          ORIGIN_PILL_CLASS[originType],
                        )}
                      >
                        {TRANSFER_ORIGINS[originType].label}
                      </span>
                    </td>
                    <td className={cn(TABLE_CELL_CLASS, 'align-top')}>
                      <PlayersCell players={view.received} direction={'in'} />
                    </td>
                    <td className={cn(TABLE_CELL_CLASS, 'align-top')}>
                      <PlayersCell players={view.sent} direction={'out'} />
                    </td>
                    <td className={cn(TABLE_CELL_CLASS, 'align-top')}>
                      <Link
                        to={`/teams/${view.partnerTeam.id}`}
                        className={
                          'flex min-w-0 items-center gap-2 hover:underline'
                        }
                      >
                        <TeamCrest
                          size={'sm'}
                          crestUrl={view.partnerTeam.crestUrl}
                        />
                        <span className={'truncate'}>
                          {view.partnerTeam.name}
                        </span>
                      </Link>
                    </td>
                    <td
                      className={cn(
                        TABLE_CELL_CLASS,
                        'text-right align-top font-mono font-semibold',
                        view.transfer.cost > 0
                          ? 'text-value'
                          : 'text-muted-foreground',
                      )}
                    >
                      {formatNumber(view.transfer.cost)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
