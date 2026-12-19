import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { cn } from '@/lib';

export const TeamLink = ({
  teamId,
  className,
  children,
}: {
  teamId?: string;
  className?: string;
  children: ReactNode;
}) => {
  if (!teamId) return <div className={className}>{children}</div>;

  return (
    <Link
      to={`/teams/${teamId}`}
      className={cn(className, 'hover:underline')}
      onClick={(event) => event.stopPropagation()}
    >
      {children}
    </Link>
  );
};
