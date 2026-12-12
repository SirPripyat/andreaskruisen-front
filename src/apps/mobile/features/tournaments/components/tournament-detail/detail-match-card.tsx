import { ChevronRightIcon } from 'lucide-react';
import { TeamCrest } from '@/apps/mobile/components';
import { useMe } from '@/features/auth';
import {
  type ConfrontoTeam,
  getMatchStatus,
  type MatchListItem,
} from '@/features/season/tournaments';
import { cn } from '@/lib';

const PILL_CLASSES =
  'inline-flex h-6.5 min-w-0 items-center rounded-full px-2.5 font-semibold text-xs';

type MatchSideProps = {
  team: ConfrontoTeam;
  score: number | null;
  penalties: number | null;
  isWinner: boolean;
  isPlayed: boolean;
  isMine: boolean;
};

const MatchSide = ({
  team,
  score,
  penalties,
  isWinner,
  isPlayed,
  isMine,
}: MatchSideProps) => (
  <div className={'flex items-center gap-2.5'}>
    <TeamCrest crestUrl={team.crestUrl} className={'size-6.5'} />
    <span className={'min-w-0 flex-1 truncate text-sm'}>
      <span
        className={cn(
          isWinner ? 'font-bold' : 'font-medium',
          isMine && 'text-accent',
        )}
      >
        {team.name}
      </span>
      {team.owner && (
        <span className={'text-muted-foreground'}> · {team.owner.name}</span>
      )}
    </span>
    {penalties !== null && (
      <span
        className={'font-mono font-semibold text-[11px] text-muted-foreground'}
      >
        ({penalties})
      </span>
    )}
    <span
      className={cn(
        'w-6.5 text-right font-display font-extrabold text-[22px] leading-none tabular-nums',
        !isPlayed && 'text-border-strong',
        isPlayed && !isWinner && 'text-muted-foreground',
      )}
    >
      {isPlayed ? score : '–'}
    </span>
  </div>
);

type DetailMatchCardProps = {
  match: MatchListItem;
  // Contexto curto no rodapé ("Grupo A", "Rodada 3", "Quartas").
  tag?: string;
  // Mata-mata: o rodapé diz quem avançou em vez de "Encerrado".
  isKnockout?: boolean;
  // Final: o vencedor é campeão, não "avança".
  isFinal?: boolean;
  onRegisterGoals?: (matchId: string) => void;
};

export const DetailMatchCard = ({
  match,
  tag,
  isKnockout,
  isFinal,
  onRegisterGoals,
}: DetailMatchCardProps) => {
  const { data: me } = useMe();
  const status = getMatchStatus(match);
  const { homeTeam, awayTeam, penalties } = match;

  if (!awayTeam) return null;

  const winner = status.homeWinner ? homeTeam : status.awayWinner && awayTeam;
  const winnerLabel =
    winner && `${winner.name} ${isFinal ? 'campeão' : 'avança'}`;
  const playedLabel = isKnockout && winnerLabel ? winnerLabel : 'Encerrado';
  const statusLabel = status.played ? playedLabel : 'A jogar';

  const actionLabel =
    match.locked || status.played ? 'Ver detalhes' : 'Registrar gols';

  return (
    <article className={'overflow-hidden rounded-2xl border bg-card'}>
      <div className={'flex flex-col gap-2 px-3.5 py-3'}>
        <MatchSide
          team={homeTeam}
          score={match.homeScore}
          penalties={penalties?.homeScore ?? null}
          isWinner={status.homeWinner}
          isPlayed={status.played}
          isMine={homeTeam.id === me?.teamId}
        />
        <MatchSide
          team={awayTeam}
          score={match.awayScore}
          penalties={penalties?.awayScore ?? null}
          isWinner={status.awayWinner}
          isPlayed={status.played}
          isMine={awayTeam.id === me?.teamId}
        />
      </div>

      <div
        className={
          'flex items-center justify-between gap-2 border-t bg-background/60 px-3.5 py-2.5'
        }
      >
        <span
          className={cn(
            PILL_CLASSES,
            status.played
              ? 'bg-success-surface text-success'
              : 'border border-border-strong border-dashed text-muted-foreground',
          )}
        >
          <span className={'truncate'}>
            {tag ? `${tag} · ${statusLabel}` : statusLabel}
          </span>
        </span>

        {onRegisterGoals && (
          <button
            type={'button'}
            onClick={() => onRegisterGoals(match.id)}
            className={
              'inline-flex h-8 shrink-0 items-center gap-0.5 font-semibold text-accent text-sm active:opacity-70'
            }
          >
            {actionLabel}
            <ChevronRightIcon className={'size-4'} />
          </button>
        )}
      </div>
    </article>
  );
};
