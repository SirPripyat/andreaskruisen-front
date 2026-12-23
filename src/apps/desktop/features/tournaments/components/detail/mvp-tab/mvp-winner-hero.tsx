import { ArrowRightIcon, TrophyIcon } from 'lucide-react';
import { Link } from 'react-router';
import { TeamCrest } from '@/components';
import { Button } from '@/components/ui';
import type {
  MvpCandidate,
  MvpRankingRow,
  MvpResult,
} from '@/features/season/mvp-election';
import { cn } from '@/lib';
import { MvpPlayerAvatar } from '@/shared/features/mvp-election';

type MvpWinnerHeroProps = {
  tournamentName: string;
  winner: MvpCandidate;
  row: MvpRankingRow;
  result: MvpResult;
  hallOfFameUrl: string;
};

export const MvpWinnerHero = ({
  tournamentName,
  winner,
  row,
  result,
  hallOfFameUrl,
}: MvpWinnerHeroProps) => {
  const voters = result.ballots.length;
  const stats = [
    { label: 'Gols', value: winner.goals },
    { label: 'Assist.', value: winner.assists },
    { label: 'Jogos', value: winner.games },
  ];

  return (
    <section
      aria-label={'Vencedor'}
      className={
        'relative flex flex-wrap items-center justify-between gap-10 overflow-hidden rounded-3xl border border-value/45 bg-surface px-11 py-10'
      }
    >
      <div
        className={'relative flex min-w-0 flex-[1_1_560px] flex-col gap-4.5'}
      >
        <span
          className={
            'flex items-center gap-2.5 font-semibold text-value text-xs uppercase tracking-[0.1em]'
          }
        >
          <TrophyIcon aria-hidden={true} className={'size-4.5'} />
          {`Craque do Campeonato · ${tournamentName}`}
        </span>
        <div className={'flex items-center gap-6'}>
          <MvpPlayerAvatar
            player={winner.player}
            className={'size-24 border-value/45 text-2xl'}
          />
          <h2
            className={
              'font-display font-black text-[72px] uppercase leading-[0.9]'
            }
          >
            {winner.player.name}
          </h2>
        </div>
        <span
          className={'flex flex-wrap items-center gap-3 text-muted-foreground'}
        >
          <span className={'inline-flex items-center gap-2'}>
            <TeamCrest
              crestUrl={winner.team.crestUrl}
              name={winner.team.name}
              size={'sm'}
            />
            {winner.team.name}
          </span>
          <span aria-hidden={true}>{'·'}</span>
          <span>{winner.player.position}</span>
        </span>
        <dl className={'mt-2 grid max-w-[520px] grid-cols-4 gap-3'}>
          {stats.map((stat) => (
            <div key={stat.label} className={'flex flex-col-reverse gap-0.5'}>
              <dt className={'text-muted-foreground text-xs'}>{stat.label}</dt>
              <dd className={'font-mono font-semibold text-[28px]'}>
                {stat.value}
              </dd>
            </div>
          ))}
          <div className={'flex flex-col-reverse gap-0.5'}>
            <dt className={'text-muted-foreground text-xs'}>{'Índice'}</dt>
            <dd className={'font-mono font-semibold text-[28px] text-value'}>
              {winner.indexScore}
            </dd>
          </div>
        </dl>
      </div>

      <div
        className={
          'relative flex flex-[0_1_300px] flex-col gap-4 rounded-2xl border bg-background/70 p-6'
        }
      >
        <div className={'flex items-baseline gap-2'}>
          <span
            className={
              'font-display font-black text-6xl text-value leading-none'
            }
          >
            {row.points}
          </span>
          <span className={'text-muted-foreground'}>
            {`de ${result.maxPoints} pts possíveis`}
          </span>
        </div>
        <div className={'flex flex-col gap-2'}>
          <div className={'flex justify-between text-[13px]'}>
            <span className={'text-muted-foreground'}>{'Votos em 1º'}</span>
            <span className={'font-mono'}>
              {`${row.firstVotes} de ${voters}`}
            </span>
          </div>
          <div aria-hidden={true} className={'flex gap-1'}>
            {result.ballots.map((ballot, index) => (
              <span
                key={ballot.user.id}
                className={cn(
                  'h-1.5 flex-1 rounded-full',
                  index < row.firstVotes ? 'bg-value' : 'bg-border-strong',
                )}
              />
            ))}
          </div>
        </div>
        <Button
          size={'lg'}
          nativeButton={false}
          render={<Link to={hallOfFameUrl} />}
          className={
            'bg-value font-semibold text-accent-foreground hover:bg-value/85'
          }
        >
          {'Ver no Hall da Fama'}
          <ArrowRightIcon aria-hidden={true} />
        </Button>
      </div>
    </section>
  );
};
