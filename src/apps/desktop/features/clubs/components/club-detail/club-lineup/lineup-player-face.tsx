import { cn, getInitials, getOverallRatingIndicatorClassName } from '@/lib';

type LineupPlayerFaceProps = {
  name: string;
  photoUrl?: string | null;
  overall: number;
  ringClassName?: string;
};

// Rosto redondo do jogador no campo, com o selo de overall (na posição) no
// canto — mesma peça do token e do "fantasma" do drag.
export const LineupPlayerFace = ({
  name,
  photoUrl,
  overall,
  ringClassName,
}: LineupPlayerFaceProps) => (
  <span className={'relative'}>
    <span
      className={cn(
        'relative grid size-14 place-items-center overflow-hidden rounded-full border-2 border-white/35 bg-muted transition-colors',
        ringClassName,
      )}
    >
      <span
        aria-hidden={true}
        className={'font-mono font-semibold text-foreground text-sm'}
      >
        {getInitials(name)}
      </span>
      {photoUrl && (
        <img
          src={photoUrl}
          alt={''}
          className={'absolute inset-0 size-full object-cover object-top'}
          onError={(event) => {
            event.currentTarget.style.visibility = 'hidden';
          }}
        />
      )}
    </span>
    <span
      className={cn(
        '-right-2 -bottom-1 absolute grid h-5.5 min-w-6.5 place-items-center rounded-[7px] px-1 font-display font-extrabold text-[15px] text-accent-foreground leading-none',
        getOverallRatingIndicatorClassName(overall),
      )}
    >
      {overall}
    </span>
  </span>
);
