import type { MvpCandidate } from '@/features/season/mvp-election';
import { cn, getInitials } from '@/lib';

type MvpPlayerAvatarProps = {
  player: MvpCandidate['player'];
  className?: string;
};

// Foto redonda do jogador, com as iniciais por trás quando falta a foto.
export const MvpPlayerAvatar = ({
  player,
  className,
}: MvpPlayerAvatarProps) => (
  <span
    className={cn(
      'relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border border-border-strong bg-surface-raised font-display font-black text-sm',
      className,
    )}
  >
    {getInitials(player.name)}
    {player.photoUrl && (
      <img
        src={player.photoUrl}
        alt={''}
        loading={'lazy'}
        className={'absolute inset-0 size-full object-cover object-top'}
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      />
    )}
  </span>
);
