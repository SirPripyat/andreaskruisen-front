import { XIcon } from 'lucide-react';
import { Button, OverallRatingBadge, TeamCrest } from '@/components';
import type {
  RosterAutoOrigin,
  SelectedTeamEntry,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { TeamOwnerName } from '@/shared/features/tournaments';
import { ConfederationDot } from './confederation-dot';

type RosterTeamRowProps = {
  entry: SelectedTeamEntry;
  // Só nos automáticos: borda tracejada e a tag "Melhor".
  origin?: RosterAutoOrigin;
  onRemove: (teamId: string) => void;
};

export const RosterTeamRow = ({
  entry: { team, ownerId },
  origin,
  onRemove,
}: RosterTeamRowProps) => (
  <li
    className={cn(
      'flex h-11 items-center gap-2.5 rounded-[10px] border bg-background/50 pr-1 pl-2.5',
      origin && 'border-dashed',
    )}
  >
    <ConfederationDot confederation={team.confederation} />
    <TeamCrest size={'sm'} crestUrl={team.crestUrl} name={team.name} />
    <span className={'min-w-0 flex-1 truncate font-semibold text-sm'}>
      {team.name}
    </span>
    {origin === 'best' && (
      <span
        className={
          'shrink-0 rounded-[5px] bg-value/15 px-1.5 py-0.5 font-semibold text-[10px] text-value uppercase tracking-[0.06em]'
        }
      >
        {'Melhor'}
      </span>
    )}
    <OverallRatingBadge rating={team.averageOverallRating} />
    <TeamOwnerName ownerId={ownerId} className={'max-w-28'} />
    {/* Time com dono (participante) não sai do elenco. */}
    {!ownerId && (
      <Button
        type={'button'}
        variant={'ghost'}
        size={'icon'}
        aria-label={`Remover ${team.name}`}
        onClick={() => onRemove(team.id)}
        className={'text-muted-foreground'}
      >
        <XIcon />
      </Button>
    )}
  </li>
);
