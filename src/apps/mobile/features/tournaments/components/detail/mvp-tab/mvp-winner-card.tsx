import { ArrowRightIcon, TrophyIcon } from 'lucide-react';
import { Link } from 'react-router';
import { TeamCrest } from '@/components';
import { Button } from '@/components/ui';
import type {
  MvpCandidate,
  MvpRankingRow,
} from '@/features/season/mvp-election';
import { MvpPlayerAvatar } from '@/shared/features/mvp-election';

type MvpWinnerCardProps = {
  winner: MvpCandidate;
  row: MvpRankingRow;
  hallOfFameUrl: string;
};

export const MvpWinnerCard = ({
  winner,
  row,
  hallOfFameUrl,
}: MvpWinnerCardProps) => {
  const stats = [
    { label: 'Gols', value: winner.goals },
    { label: 'Assist.', value: winner.assists },
    { label: 'Jogos', value: winner.games },
  ];

  return (
    <section
      aria-label={'Vencedor'}
      className={
        'flex flex-col gap-3.5 rounded-2xl border border-value/45 bg-surface p-5'
      }
    >
      <span
        className={
          'flex items-center gap-2 font-semibold text-[11px] text-value uppercase tracking-[0.1em]'
        }
      >
        <TrophyIcon aria-hidden={true} className={'size-4'} />
        {'Craque eleito'}
      </span>
      <div className={'flex items-center gap-4'}>
        <MvpPlayerAvatar
          player={winner.player}
          className={'size-16 border-value/45 text-lg'}
        />
        <h2
          className={
            'min-w-0 font-display font-black text-[40px] uppercase leading-[0.9]'
          }
        >
          {winner.player.name}
        </h2>
      </div>
      <span
        className={'flex items-center gap-2 text-[13px] text-muted-foreground'}
      >
        <TeamCrest
          crestUrl={winner.team.crestUrl}
          name={winner.team.name}
          size={'xs'}
        />
        {`${winner.team.name} · ${winner.player.position}`}
      </span>
      <dl className={'grid grid-cols-4 gap-2'}>
        {stats.map((stat) => (
          <div key={stat.label} className={'flex flex-col-reverse gap-0.5'}>
            <dt className={'text-[11px] text-muted-foreground'}>
              {stat.label}
            </dt>
            <dd className={'font-mono font-semibold text-xl'}>{stat.value}</dd>
          </div>
        ))}
        <div className={'flex flex-col-reverse gap-0.5'}>
          <dt className={'text-[11px] text-muted-foreground'}>{'Índice'}</dt>
          <dd className={'font-mono font-semibold text-value text-xl'}>
            {winner.indexScore}
          </dd>
        </div>
      </dl>
      <div
        className={'flex items-center justify-between gap-3 border-t pt-3.5'}
      >
        <span className={'flex items-baseline gap-1.5'}>
          <span
            className={
              'font-display font-black text-[32px] text-value leading-none'
            }
          >
            {row.points}
          </span>
          <span className={'text-muted-foreground text-xs'}>
            {`pts · ${row.firstVotes} ${row.firstVotes === 1 ? 'voto' : 'votos'} em 1º`}
          </span>
        </span>
        <Button
          nativeButton={false}
          render={<Link to={hallOfFameUrl} />}
          className={
            'bg-value font-semibold text-accent-foreground hover:bg-value/85'
          }
        >
          {'Hall da Fama'}
          <ArrowRightIcon aria-hidden={true} />
        </Button>
      </div>
    </section>
  );
};
