import { Progress } from '@/components/ui';
import { cn, getOverallRatingIndicatorClassName } from '@/lib';

type ClubRatingBarProps = {
  value: number | null;
  className?: string;
};

export const ClubRatingBar = ({ value, className }: ClubRatingBarProps) => (
  <Progress
    value={value ?? 0}
    className={cn('h-1', className)}
    indicatorClassName={
      value === null
        ? 'bg-muted-foreground/30'
        : getOverallRatingIndicatorClassName(value)
    }
  />
);
