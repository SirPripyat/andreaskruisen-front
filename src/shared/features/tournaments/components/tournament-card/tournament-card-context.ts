import { createContext, useContext } from 'react';
import type {
  Tournament,
  TournamentStatus,
} from '@/features/season/tournaments';

type TournamentCardContextValue = {
  tournament: Tournament;
  status: TournamentStatus;
};

export const TournamentCardContext =
  createContext<TournamentCardContextValue | null>(null);

export const useTournamentCard = () => {
  const context = useContext(TournamentCardContext);

  if (!context)
    throw new Error('useTournamentCard must be used inside <TournamentCard>');

  return context;
};
