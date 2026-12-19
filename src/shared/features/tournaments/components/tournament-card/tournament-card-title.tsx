import { Link } from 'react-router';
import { TOURNAMENT_FORMAT_SHORT_LABELS } from '@/features/season/tournaments';
import { cn, formatDate } from '@/lib';
import { useTournamentCard } from './tournament-card-context';

type TournamentCardTitleProps = {
  className?: string;
  nameClassName?: string;
};

// Nome + metadados. O link cobre o card inteiro (`after:inset-0`); ações por
// cima dele precisam de `relative z-10`.
export const TournamentCardTitle = ({
  className,
  nameClassName,
}: TournamentCardTitleProps) => {
  const { tournament } = useTournamentCard();

  return (
    <Link
      to={`/tournaments/${tournament.id}`}
      className={cn(
        'flex min-w-0 flex-1 flex-col gap-0.5 after:absolute after:inset-0',
        className,
      )}
    >
      <span
        className={cn(
          'truncate font-semibold text-base leading-tight',
          nameClassName,
        )}
      >
        {tournament.name}
      </span>
      <span className={'truncate font-mono text-muted-foreground text-xs'}>
        {TOURNAMENT_FORMAT_SHORT_LABELS[tournament.format]} ·{' '}
        {tournament.maxTeams} times · {formatDate(tournament.createdAt)}
      </span>
    </Link>
  );
};
