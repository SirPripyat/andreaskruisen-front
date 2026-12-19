import {
  ArrowDownLeftIcon,
  ArrowLeftRightIcon,
  ArrowUpRightIcon,
} from 'lucide-react';
import { SectionTitle } from '@/apps/mobile/components';
import { TeamCrest } from '@/components';
import { Skeleton } from '@/components/ui';
import {
  joinTransferPlayerNames,
  type TeamTransferView,
  toTeamPerspective,
} from '@/features/season/team-detail';
import type { Transfer } from '@/features/season/transfers';
import { cn, formatNumber, formatShortDate } from '@/lib';
import { TRANSFER_ORIGINS } from '@/shared/features/transfers';
import {
  CARD_CLASSES,
  LABEL_CLASSES,
  STAT_TILE_CLASSES,
} from './club-detail-constants';

type Direction = 'in' | 'out' | 'swap';

const DIRECTION_META: Record<
  Direction,
  { icon: typeof ArrowLeftRightIcon; tile: string; preposition: string }
> = {
  in: {
    icon: ArrowDownLeftIcon,
    tile: 'bg-success-surface text-success',
    preposition: 'de',
  },
  out: {
    icon: ArrowUpRightIcon,
    tile: 'bg-accent-surface text-accent',
    preposition: 'para',
  },
  swap: {
    icon: ArrowLeftRightIcon,
    tile: 'bg-info-surface text-info',
    preposition: 'troca com',
  },
};

const monthFormatter = new Intl.DateTimeFormat('pt-BR', {
  month: 'long',
  year: 'numeric',
});

const getMonthLabel = (date: string) => {
  const label = monthFormatter.format(new Date(date));
  return label.charAt(0).toUpperCase() + label.slice(1);
};

const getDirection = ({ sent, received }: TeamTransferView): Direction => {
  if (sent.length > 0 && received.length > 0) return 'swap';
  return received.length > 0 ? 'in' : 'out';
};

// Quem chegou é o que importa pro time; numa venda pura, quem saiu.
const getHeadline = (view: TeamTransferView) => {
  const direction = getDirection(view);
  if (direction === 'swap')
    return `${joinTransferPlayerNames(view.received)} ⇄ ${joinTransferPlayerNames(view.sent)}`;
  return joinTransferPlayerNames(
    direction === 'in' ? view.received : view.sent,
  );
};

const groupByMonth = (views: TeamTransferView[]) =>
  views.reduce<{ month: string; views: TeamTransferView[] }[]>(
    (groups, view) => {
      const month = getMonthLabel(view.transfer.date);
      const group = groups.find((item) => item.month === month);
      if (group) group.views.push(view);
      else groups.push({ month, views: [view] });
      return groups;
    },
    [],
  );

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
  if (isPending)
    return (
      <div className={'flex flex-col gap-2.5'}>
        <Skeleton className={'h-24 w-full rounded-2xl'} />
        <Skeleton className={'h-64 w-full rounded-2xl'} />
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
      <p className={'text-center text-muted-foreground text-sm'}>
        {'Nenhuma troca envolvendo este time nesta temporada.'}
      </p>
    );

  const arrivals = views.reduce((sum, view) => sum + view.received.length, 0);
  const departures = views.reduce((sum, view) => sum + view.sent.length, 0);

  return (
    <div className={'flex flex-col gap-6'}>
      <div className={'grid grid-cols-2 gap-2.5'}>
        <div className={STAT_TILE_CLASSES}>
          <span className={LABEL_CLASSES}>{'Chegadas'}</span>
          <span
            className={
              'font-display font-extrabold text-[26px] text-success leading-none tabular-nums'
            }
          >
            {arrivals}
          </span>
        </div>
        <div className={STAT_TILE_CLASSES}>
          <span className={LABEL_CLASSES}>{'Saídas'}</span>
          <span
            className={
              'font-display font-extrabold text-[26px] text-accent leading-none tabular-nums'
            }
          >
            {departures}
          </span>
        </div>
      </div>

      {groupByMonth(views).map((group) => (
        <section key={group.month} className={'flex flex-col gap-2.5'}>
          <SectionTitle title={group.month} count={group.views.length} />
          <ul className={CARD_CLASSES}>
            {group.views.map((view) => {
              const meta = DIRECTION_META[getDirection(view)];
              const Icon = meta.icon;

              return (
                <li
                  key={view.transfer.transferId}
                  className={
                    'flex items-center gap-2.5 border-b px-3.5 py-2.5 last:border-b-0'
                  }
                >
                  <span
                    className={cn(
                      'grid size-8.5 shrink-0 place-items-center rounded-lg',
                      meta.tile,
                    )}
                  >
                    <Icon className={'size-4'} />
                  </span>
                  <span className={'flex min-w-0 flex-1 flex-col gap-0.75'}>
                    <span
                      className={'truncate font-semibold text-sm leading-tight'}
                    >
                      {getHeadline(view)}
                    </span>
                    <span className={'flex min-w-0 items-center gap-1.5'}>
                      <span
                        className={
                          'shrink-0 font-mono text-[11px] text-muted-foreground'
                        }
                      >
                        {meta.preposition}
                      </span>
                      <TeamCrest
                        size={'xs'}
                        crestUrl={view.partnerTeam.crestUrl}
                      />
                      <span
                        className={
                          'truncate font-mono text-[11px] text-muted-foreground'
                        }
                      >
                        {view.partnerTeam.name}
                      </span>
                    </span>
                  </span>
                  <span className={'flex shrink-0 flex-col items-end gap-0.75'}>
                    <span
                      className={
                        'font-display font-extrabold text-xl text-value leading-none tabular-nums'
                      }
                    >
                      {formatNumber(view.transfer.cost)}
                    </span>
                    <span
                      className={'font-mono text-[10px] text-muted-foreground'}
                    >
                      {formatShortDate(view.transfer.date)} ·{' '}
                      {TRANSFER_ORIGINS[
                        view.transfer.originType
                      ].label.toLowerCase()}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
};
