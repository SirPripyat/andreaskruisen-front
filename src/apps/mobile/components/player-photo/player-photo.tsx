import { cn, getInitials, getOverallRatingIndicatorClassName } from '@/lib';

type PlayerPhotoSize = 'sm' | 'md' | 'lg';

const SIZE_CLASSES: Record<
  PlayerPhotoSize,
  { frame: string; initials: string; badge: string }
> = {
  sm: {
    frame: 'size-11 rounded-xl',
    initials: 'text-sm',
    badge: 'h-5 min-w-6 text-[15px]',
  },
  md: {
    frame: 'size-14 rounded-2xl',
    initials: 'text-base',
    badge: 'h-6 min-w-7 text-[17px]',
  },
  lg: {
    frame: 'size-16 rounded-[1.125rem]',
    initials: 'text-lg',
    badge: 'h-6.5 min-w-8 text-[19px]',
  },
};

type PlayerPhotoProps = {
  name: string;
  photoUrl?: string | null;
  overall?: number | null;
  size?: PlayerPhotoSize;
};

// Foto do jogador com o overall como selo no canto (cor da faixa de rating).
// Sem foto (ou erro no carregamento) fica a inicial por trás.
export const PlayerPhoto = ({
  name,
  photoUrl,
  overall,
  size = 'md',
}: PlayerPhotoProps) => {
  const classes = SIZE_CLASSES[size];
  const rounded =
    overall === undefined || overall === null ? null : Math.round(overall);

  return (
    <div className={cn('relative shrink-0', classes.frame)}>
      <div
        className={cn(
          'relative grid size-full place-items-center overflow-hidden bg-muted',
          classes.frame,
        )}
      >
        <span
          aria-hidden={true}
          className={cn(
            'font-semibold text-muted-foreground',
            classes.initials,
          )}
        >
          {getInitials(name)}
        </span>
        {photoUrl && (
          <img
            src={photoUrl}
            alt={''}
            loading={'lazy'}
            className={'absolute inset-0 size-full object-cover object-top'}
            onError={(event) => {
              event.currentTarget.style.visibility = 'hidden';
            }}
          />
        )}
      </div>

      {rounded !== null && (
        <span
          role={'img'}
          aria-label={`Overall ${rounded}`}
          className={cn(
            '-right-1.5 -bottom-1.5 absolute grid place-items-center rounded-lg px-1 font-display font-extrabold text-accent-foreground leading-none ring-3 ring-card',
            classes.badge,
            getOverallRatingIndicatorClassName(rounded),
          )}
        >
          {rounded}
        </span>
      )}
    </div>
  );
};
