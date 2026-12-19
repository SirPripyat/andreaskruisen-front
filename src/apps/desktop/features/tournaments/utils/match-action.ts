import { EyeIcon, PencilIcon, PlusIcon } from 'lucide-react';

const MATCH_ACTIONS = {
  locked: { label: 'Ver detalhes', Icon: EyeIcon },
  played: { label: 'Editar placar', Icon: PencilIcon },
  pending: { label: 'Registrar placar', Icon: PlusIcon },
};

type MatchActionState = keyof typeof MATCH_ACTIONS;

const getMatchActionState = (
  locked: boolean,
  played: boolean,
): MatchActionState => {
  if (locked) return 'locked';
  if (played) return 'played';
  return 'pending';
};

export const getMatchAction = (locked: boolean, played: boolean) =>
  MATCH_ACTIONS[getMatchActionState(locked, played)];
