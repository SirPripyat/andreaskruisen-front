import type { ComponentProps } from 'react';
import {
  getTournamentStatus,
  type Tournament,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { TournamentCardContext } from './tournament-card-context';

type TournamentCardRootProps = ComponentProps<'article'> & {
  tournament: Tournament;
};

export const TournamentCardRoot = ({
  tournament,
  className,
  ...props
}: TournamentCardRootProps) => (
  <TournamentCardContext.Provider
    value={{ tournament, status: getTournamentStatus(tournament) }}
  >
    <article
      className={cn(
        'relative flex flex-col overflow-hidden rounded-2xl border bg-card transition-colors',
        className,
      )}
      {...props}
    />
  </TournamentCardContext.Provider>
);
