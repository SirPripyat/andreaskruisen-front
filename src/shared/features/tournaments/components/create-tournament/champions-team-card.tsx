import { XIcon } from 'lucide-react';
import { TeamCrest } from '@/components';
import { Button } from '@/components/ui';
import type {
  RosterAutoOrigin,
  SelectedTeamEntry,
} from '@/features/season/tournaments';
import { RosterOriginBadge } from './roster-origin-badge';
import { TeamOwnerName } from './team-owner-name';

export type TeamCardProps = {
  entry: SelectedTeamEntry;
  origin: RosterAutoOrigin | undefined;
  onRemove: (teamId: string) => void;
};

export const TeamCard = ({
  entry: { team, ownerId },
  origin,
  onRemove,
}: TeamCardProps) => (
  <div className={'flex flex-col gap-1.5 rounded-lg border bg-surface p-2'}>
    <div className={'flex items-center gap-2'}>
      <TeamCrest size={'sm'} crestUrl={team.crestUrl} />
      <span className={'min-w-0 flex-1 truncate font-semibold text-xs'}>
        {team.name}
      </span>
      <RosterOriginBadge origin={origin} className={'px-1 text-[9px]'} />
      {/* Time com dono (participante) não sai do elenco. */}
      {!ownerId && (
        <Button
          type={'button'}
          variant={'ghost'}
          size={'icon-xs'}
          onClick={() => onRemove(team.id)}
          aria-label={`Remover ${team.name}`}
        >
          <XIcon />
        </Button>
      )}
    </div>
    <TeamOwnerName ownerId={ownerId} className={'px-0.5 text-[11px]'} />
  </div>
);
