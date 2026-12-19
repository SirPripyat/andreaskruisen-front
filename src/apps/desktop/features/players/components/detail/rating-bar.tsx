import { cn, getOverallRatingIndicatorClassName } from '@/lib';

type RatingBarProps = {
  value: number;
  className?: string;
};

// Barra fina de 0–100 pintada com a cor da faixa de rating.
export const RatingBar = ({ value, className }: RatingBarProps) => (
  <span
    className={cn(
      'block h-1.5 overflow-hidden rounded-full bg-muted',
      className,
    )}
  >
    <span
      className={cn(
        'block h-full rounded-full',
        getOverallRatingIndicatorClassName(value),
      )}
      style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
    />
  </span>
);
