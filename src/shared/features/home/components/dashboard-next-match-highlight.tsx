import { ShieldIcon } from 'lucide-react';
import { Skeleton } from '@/components/ui';
import { cn } from '@/lib';
import type { DashboardTeam, DashboardUpcomingMatch } from '../types';

type DashboardNextMatchHighlightProps = {
  team?: DashboardTeam;
  match?: DashboardUpcomingMatch;
  isPending: boolean;
  className?: string;
};

type MatchSideProps = {
  name: string;
  crestUrl: string;
  isMine: boolean;
};

// `relative` + min-height: o confronto é centralizado com absolute no card
// inteiro, então a altura mínima garante que ele não encoste no cabeçalho.
const ROOT_CLASS =
  'relative flex min-h-56 flex-col gap-5 bg-accent p-5 text-white md:min-h-64 md:p-8';

const CENTER_CLASS =
  'absolute inset-0 flex items-center justify-center px-5 md:px-8';

const describeStage = (match: DashboardUpcomingMatch) =>
  [
    match.tournamentName,
    match.phaseName,
    match.round === null ? null : `Rodada ${match.round}`,
  ]
    .filter(Boolean)
    .join(' · ');

const MatchSide = ({ name, crestUrl, isMine }: MatchSideProps) => (
  <div
    className={'flex min-w-0 flex-1 flex-col items-center gap-2 text-center'}
  >
    <span
      className={
        'flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/15 md:size-14'
      }
    >
      {crestUrl ? (
        <img
          src={crestUrl}
          alt={name}
          className={'size-full object-contain p-1.5'}
          onError={(event) => {
            event.currentTarget.style.visibility = 'hidden';
          }}
        />
      ) : (
        <ShieldIcon
          className={cn('size-6 text-white', isMine && 'fill-white')}
          aria-hidden={true}
        />
      )}
    </span>
    <span
      className={
        'w-full truncate font-display font-extrabold text-xl uppercase leading-tight md:text-[22px]'
      }
    >
      {name}
    </span>
  </div>
);

export const DashboardNextMatchHighlight = ({
  team,
  match,
  isPending,
  className,
}: DashboardNextMatchHighlightProps) => {
  if (isPending || !team) {
    return (
      <section className={cn(ROOT_CLASS, className)}>
        <Skeleton className={'h-4 w-32 bg-white/20'} />
        <Skeleton className={'h-20 w-full bg-white/20'} />
      </section>
    );
  }

  if (!match) {
    return (
      <section className={cn(ROOT_CLASS, className)}>
        <span
          className={
            'font-mono text-[11px] font-semibold tracking-[0.12em] text-white/80 uppercase'
          }
        >
          {'Próximo jogo'}
        </span>
        <p
          className={cn(
            CENTER_CLASS,
            'text-center font-display font-extrabold text-2xl uppercase',
          )}
        >
          {'Nenhuma partida agendada'}
        </p>
      </section>
    );
  }

  const home = match.isHome ? team : match.opponent;
  const away = match.isHome ? match.opponent : team;

  return (
    <section className={cn(ROOT_CLASS, className)}>
      <div className={'flex flex-col gap-1'}>
        <span
          className={
            'font-mono text-[11px] font-semibold tracking-[0.12em] text-white uppercase'
          }
        >
          {`Próximo jogo · ${match.isHome ? 'Casa' : 'Fora'}`}
        </span>
        <span className={'truncate text-white/80 text-xs md:text-[13px]'}>
          {describeStage(match)}
        </span>
      </div>

      <div className={cn(CENTER_CLASS, 'gap-3')}>
        <MatchSide
          name={home.name}
          crestUrl={home.crestUrl}
          isMine={match.isHome}
        />
        <span
          className={
            'shrink-0 font-bold font-display text-white/80 text-xl md:text-[28px]'
          }
        >
          {'VS'}
        </span>
        <MatchSide
          name={away.name}
          crestUrl={away.crestUrl}
          isMine={!match.isHome}
        />
      </div>
    </section>
  );
};
