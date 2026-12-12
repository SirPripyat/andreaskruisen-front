import { type Tournament, useTournament } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { LABEL_CLASSES } from './tournament-overview';

type TournamentStatsProps = {
  tournament: Tournament;
};

// Jogos da fase e artilheiro: ficam fixos acima das abas, independente de
// qual estiver selecionada.
export const TournamentStats = ({ tournament }: TournamentStatsProps) => {
  const { data: dashboard } = useTournament(tournament.id);

  const played = dashboard?.playedMatches ?? 0;
  const total = dashboard?.totalMatches ?? 0;
  const percent = total > 0 ? Math.round((played / total) * 100) : 0;
  const topScorer = dashboard?.topScorer;

  return (
    <div className={'grid grid-cols-2 gap-2.5'}>
      <div className={'flex flex-col gap-1.5 rounded-2xl border px-3.5 py-3'}>
        <span className={LABEL_CLASSES}>
          {tournament.format === 'LEAGUE' ? 'Jogos da liga' : 'Jogos da fase'}
        </span>
        <span
          className={
            'font-display font-extrabold text-[26px] leading-none tabular-nums'
          }
        >
          {played}
          <span className={'text-lg text-muted-foreground'}>/{total}</span>
        </span>
        <div className={'h-1 overflow-hidden rounded-full bg-muted'}>
          <div
            className={cn(
              'h-full rounded-full',
              tournament.finishedAt ? 'bg-success' : 'bg-accent',
            )}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <div
        className={'flex min-w-0 flex-col gap-1 rounded-2xl border px-3.5 py-3'}
      >
        <span className={LABEL_CLASSES}>{'Artilheiro'}</span>
        <span className={'truncate font-semibold text-[15px] leading-tight'}>
          {topScorer?.player.name ?? '—'}
        </span>
        <span className={'truncate font-mono text-value text-xs'}>
          {topScorer
            ? `${topScorer.count} gols · ${topScorer.team.name}`
            : 'Nenhum gol ainda'}
        </span>
      </div>
    </div>
  );
};
