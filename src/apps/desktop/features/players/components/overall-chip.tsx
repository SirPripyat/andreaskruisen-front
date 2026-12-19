import { cn, getOverallRatingIndicatorClassName } from '@/lib';

type OverallChipProps = {
  rating: number | null;
};

export const OverallChip = ({ rating }: OverallChipProps) => {
  if (rating === null)
    return <span className={'text-muted-foreground'}>{'—'}</span>;

  const rounded = Math.round(rating);

  return (
    <span
      className={cn(
        'inline-grid h-6.5 min-w-9 place-items-center rounded-lg px-1 font-display font-extrabold text-[19px] text-accent-foreground leading-none',
        getOverallRatingIndicatorClassName(rounded),
      )}
    >
      {rounded}
    </span>
  );
};
