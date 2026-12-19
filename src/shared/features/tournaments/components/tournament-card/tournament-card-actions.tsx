import type { ComponentProps } from 'react';
import { cn } from '@/lib';

export const TournamentCardActions = ({
  className,
  ...props
}: ComponentProps<'div'>) => (
  <div className={cn('relative z-10 shrink-0', className)} {...props} />
);
