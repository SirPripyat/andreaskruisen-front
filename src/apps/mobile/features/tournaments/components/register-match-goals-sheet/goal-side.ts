import type { MatchGoalsFieldName } from '@/features/season/tournaments';

export type GoalSide = 'home' | 'away';

export type PickerStep = 'scorer' | 'assist';

export type PickerTarget = {
  side: GoalSide;
  index: number;
  step: PickerStep;
  // true = o seletor pulou sozinho pra este gol depois de concluir o
  // anterior — só muda o aviso exibido no topo.
  jumped: boolean;
};

export const GOAL_FIELD: Record<GoalSide, MatchGoalsFieldName> = {
  home: 'homeGoals',
  away: 'awayGoals',
};

export const GOAL_SIDE_TONE: Record<GoalSide, string> = {
  home: 'bg-accent-surface text-accent',
  away: 'bg-info-surface text-info',
};
