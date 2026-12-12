import { ChevronRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import { Card, Skeleton } from '@/components/ui';
import { TOURNAMENT_FORMAT_LABELS } from '@/features/season/tournaments';
import { cn } from '@/lib';
import type {
  DashboardMyStanding,
  DashboardTournament,
  MyStandingStatus,
} from '../types';

type DashboardTournamentCardProps = {
  tournament?: DashboardTournament | null;
  isPending: boolean;
};

const RESULT_META: Record<'W' | 'D' | 'L', { label: string; class: string }> = {
  W: { label: 'V', class: 'bg-success' },
  D: { label: 'E', class: 'bg-warning' },
  L: { label: 'D', class: 'bg-critical' },
};

const STATUS_META: Record<MyStandingStatus, { label: string; class: string }> =
  {
    ALIVE: { label: 'Na disputa', class: 'bg-success-surface text-success' },
    ELIMINATED: {
      label: 'Eliminado',
      class: 'bg-critical-surface text-critical',
    },
    CHAMPION: { label: 'Campeão', class: 'bg-warning-surface text-warning' },
    FINISHED: { label: 'Encerrado', class: 'bg-muted text-muted-foreground' },
  };

type GroupStanding = Extract<DashboardMyStanding, { type: 'GROUP' }>;

// LEAGUE e CHAMPIONS são uma tabela única (grupo "A"), então o rótulo do
// grupo só faz sentido na fase de grupos de verdade.
const describeGroupPhase = (
  standing: GroupStanding,
  format: DashboardTournament['format'],
) =>
  format === 'GROUP_STAGE_KNOCKOUT'
    ? `${standing.phaseName} · Grupo ${standing.groupLabel}`
    : standing.phaseName;

const StatusBadge = ({ status }: { status: MyStandingStatus }) => (
  <span
    className={cn(
      'shrink-0 rounded-full px-2.5 py-0.5 font-semibold text-xs',
      STATUS_META[status].class,
    )}
  >
    {STATUS_META[status].label}
  </span>
);

const CARD_CLASS = 'gap-4 rounded-2xl p-5 md:gap-5 md:p-6';

const formatGoalDifference = (value: number) =>
  value > 0 ? `+${value}` : `${value}`;

export const DashboardTournamentCard = ({
  tournament,
  isPending,
}: DashboardTournamentCardProps) => {
  if (isPending) {
    return (
      <Card className={CARD_CLASS}>
        <Skeleton className={'h-5 w-40'} />
        <Skeleton className={'h-16 w-32'} />
        <Skeleton className={'h-7 w-40'} />
      </Card>
    );
  }

  if (!tournament) {
    return (
      <Card className={CARD_CLASS}>
        <h2 className={'font-semibold text-sm'}>{'Torneio'}</h2>
        <p className={'text-muted-foreground text-sm'}>
          {'Seu time ainda não está em nenhum torneio desta temporada.'}
        </p>
      </Card>
    );
  }

  const { myStanding } = tournament;

  return (
    <Card className={CARD_CLASS}>
      <div className={'flex items-center justify-between gap-2'}>
        <h2 className={'truncate font-semibold text-sm'}>{tournament.name}</h2>
        {myStanding ? (
          <StatusBadge status={myStanding.status} />
        ) : (
          <span
            className={'shrink-0 font-mono text-[11px] text-muted-foreground'}
          >
            {TOURNAMENT_FORMAT_LABELS[tournament.format]}
          </span>
        )}
      </div>

      {!myStanding && (
        <p className={'text-muted-foreground text-sm'}>
          {'Classificação ainda indisponível.'}
        </p>
      )}

      {myStanding?.type === 'KNOCKOUT' && (
        <div className={'flex flex-col gap-1'}>
          <span className={'text-muted-foreground text-xs'}>{'Mata-mata'}</span>
          <span
            className={
              'font-black font-display text-[40px] text-accent uppercase leading-[0.9] md:text-[48px]'
            }
          >
            {myStanding.phaseName}
          </span>
        </div>
      )}

      {myStanding?.type === 'GROUP' && (
        <>
          <div className={'flex flex-col gap-2'}>
            <span className={'text-muted-foreground text-xs'}>
              {describeGroupPhase(myStanding, tournament.format)}
            </span>
            <div className={'flex items-end gap-5'}>
              <span
                className={
                  'font-black font-display text-[64px] text-accent leading-[0.8] md:text-[80px]'
                }
              >
                {`${myStanding.position}º`}
              </span>
              <dl className={'flex gap-5 pb-1 tabular-nums'}>
                <div className={'flex flex-col-reverse'}>
                  <dt className={'text-muted-foreground text-xs'}>
                    {'pontos'}
                  </dt>
                  <dd className={'font-bold text-xl md:text-[22px]'}>
                    {myStanding.points}
                  </dd>
                </div>
                <div className={'flex flex-col-reverse'}>
                  <dt className={'text-muted-foreground text-xs'}>{'saldo'}</dt>
                  <dd className={'font-bold text-xl md:text-[22px]'}>
                    {formatGoalDifference(myStanding.goalDifference)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {myStanding.last5.length > 0 && (
            <div className={'flex items-center gap-1.5'}>
              <span className={'mr-1 text-muted-foreground text-xs'}>
                {'Últimos 5'}
              </span>
              {myStanding.last5.map((result, index) => (
                <span
                  // biome-ignore lint/suspicious/noArrayIndexKey: last5 is a fixed, fully-replaced list with no stable id
                  key={index}
                  className={cn(
                    'flex size-7 items-center justify-center rounded-md font-semibold text-white text-xs',
                    RESULT_META[result].class,
                  )}
                >
                  {RESULT_META[result].label}
                </span>
              ))}
            </div>
          )}
        </>
      )}

      <Link
        to={`/tournaments/${tournament.id}`}
        className={
          'mt-auto inline-flex min-h-8 justify-between items-center gap-1.5 font-semibold text-accent text-[13px] hover:underline'
        }
      >
        {'Ver classificação'}
        <ChevronRightIcon className={'size-3.5'} />
      </Link>
    </Card>
  );
};
