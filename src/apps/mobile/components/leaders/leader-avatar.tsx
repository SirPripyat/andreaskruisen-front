import type { GoalLeader } from '@/features/season/tournaments';
import { cn, getInitials } from '@/lib';

type LeaderAvatarProps = {
  leader: GoalLeader;
  className?: string;
};

// Foto redonda do jogador nos rankings (artilharia, assistências, Hall da Fama).
// Sem foto (ou erro no carregamento) ficam as iniciais por trás.
export const LeaderAvatar = ({ leader, className }: LeaderAvatarProps) => (
  <span
    className={cn(
      'relative grid shrink-0 place-items-center overflow-hidden rounded-full border bg-muted font-semibold text-muted-foreground',
      className,
    )}
  >
    {getInitials(leader.player.name)}
    {leader.player.photoUrl && (
      <img
        src={leader.player.photoUrl}
        alt={''}
        className={'absolute inset-0 size-full object-cover'}
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      />
    )}
  </span>
);
