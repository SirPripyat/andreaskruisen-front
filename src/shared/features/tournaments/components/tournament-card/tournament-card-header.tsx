import type { ComponentProps } from 'react';
import { cn } from '@/lib';

export const TournamentCardHeader = ({
  className,
  ...props
}: ComponentProps<'div'>) => (
  <div className={cn('flex items-center gap-3', className)} {...props} />
);
