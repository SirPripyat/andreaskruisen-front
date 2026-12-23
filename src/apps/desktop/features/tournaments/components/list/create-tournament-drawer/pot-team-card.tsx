import { XIcon } from 'lucide-react';
import { Button, OverallRatingBadge, TeamCrest } from '@/components';
import type { SelectedTeamEntry } from '@/features/season/tournaments';
import { TeamOwnerName } from '@/shared/features/tournaments';
import { ConfederationDot } from './confederation-dot';

type PotTeamCardProps = {
  entry: SelectedTeamEntry;
  onRemove: (teamId: string) => void;
};

export const PotTeamCard = ({
  entry: { team, ownerId },
  onRemove,
}: PotTeamCardProps) => (
  <div
    className={
      'flex h-17 flex-col justify-between gap-1.5 rounded-[10px] border bg-background/50 p-2'
    }
  >
    <div className={'flex min-w-0 items-center gap-1.5'}>
      <ConfederationDot confederation={team.confederation} />
      <TeamCrest size={'xs'} crestUrl={team.crestUrl} name={team.name} />
      <span className={'min-w-0 flex-1 truncate font-semibold text-[13px]'}>
        {team.name}
      </span>
      <OverallRatingBadge rating={team.averageOverallRating} />
    </div>
    <div className={'flex items-center gap-1'}>
      <TeamOwnerName ownerId={ownerId} className={'min-w-0 flex-1 pl-0.5'} />
      {/* Time com dono (participante) não sai do elenco. */}
      {!ownerId && (
        <Button
          type={'button'}
          variant={'ghost'}
          size={'icon-sm'}
          aria-label={`Remover ${team.name}`}
          onClick={() => onRemove(team.id)}
          className={'ml-auto rounded-full text-muted-foreground'}
        >
          <XIcon />
        </Button>
      )}
    </div>
  </div>
);
