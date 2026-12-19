import {
  formatRoundLabel,
  type MyStanding,
  type TournamentListItem,
} from '@/features/season/tournaments';
import { useTournamentCard } from '@/shared/features/tournaments/components/tournament-card/tournament-card-context';
import { MyStandingChip } from './my-standing-chip';

type LiveProgressProps = {
  tournament: TournamentListItem;
  standing?: MyStanding;
};

export const LiveProgress = ({ tournament, standing }: LiveProgressProps) => {
  const { status } = useTournamentCard();
  const { format, progress } = tournament;

  // Só aparece em torneio em andamento, dentro do <TournamentCard>.
  if (status !== 'live' || !progress) return null;

  const currentRound =
    format === 'LEAGUE' && progress.totalMatches > 0
      ? (progress.currentRound ?? 0)
      : progress.currentRound;

  const label =
    formatRoundLabel({ currentRound, totalRounds: progress.totalRounds }) ??
    'Jogos da fase';

  const percent =
    progress.totalMatches > 0
      ? Math.round((progress.playedMatches / progress.totalMatches) * 100)
      : 0;

  return (
    <div className={'flex flex-col gap-2 px-4.5 pb-4'}>
      <div
        className={
          'flex min-h-6.5 items-center justify-between gap-2 text-muted-foreground text-xs'
        }
      >
        <span className={'truncate'}>
          {label}
          <span className={'font-mono'}>
            {` · ${progress.playedMatches}/${progress.totalMatches}`}
          </span>
        </span>
        {standing && (
          <MyStandingChip standing={standing} format={tournament.format} />
        )}
      </div>
      <div className={'h-1.5 overflow-hidden rounded-full bg-muted'}>
        <div
          className={'h-full rounded-full bg-accent'}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};
