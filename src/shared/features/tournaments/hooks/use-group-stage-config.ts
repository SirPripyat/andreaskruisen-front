import { useEffect, useState } from 'react';
import type { Control, UseFormSetValue } from 'react-hook-form';
import { useWatch } from 'react-hook-form';
import {
  type CreateTournamentFormValues,
  isValidGroupStageSetup,
  nextPowerOfTwo,
} from '@/features/season/tournaments';

export const GROUP_SIZE_OPTIONS = [2, 3, 4, 5, 6, 8];
export const GROUPS_COUNT_OPTIONS = [2, 3, 4, 6, 8];

type UseGroupStageConfigParams = {
  control: Control<CreateTournamentFormValues>;
  setValue: UseFormSetValue<CreateTournamentFormValues>;
  maxTeamsValue: string;
};

// Controles da fase de grupos na criação de torneio. Quantidade de grupos
// não faz parte do payload (o backend só recebe groupSize/
// qualifiersPerGroup) — é só o controle que, junto com "times por grupo",
// determina maxTeams.
export const useGroupStageConfig = ({
  control,
  setValue,
  maxTeamsValue,
}: UseGroupStageConfigParams) => {
  const groupStageConfig = useWatch({ control, name: 'groupStageConfig' });

  const groupSize =
    Number(groupStageConfig?.groupSize) || GROUP_SIZE_OPTIONS[1];
  const qualifiersPerGroup = Number(groupStageConfig?.qualifiersPerGroup) || 0;

  const [groupsCount, setGroupsCount] = useState(() => {
    const maxTeams = Number(maxTeamsValue);
    return maxTeams > 0 && maxTeams % groupSize === 0
      ? maxTeams / groupSize
      : GROUPS_COUNT_OPTIONS[1];
  });

  useEffect(() => {
    setValue('maxTeams', String(groupSize * groupsCount));
  }, [groupSize, groupsCount, setValue]);

  const maxTeams = groupSize * groupsCount;
  const classifiedCount = groupsCount * qualifiersPerGroup;
  const bracketSize = nextPowerOfTwo(classifiedCount);
  const hasQualifiers = qualifiersPerGroup > 0;

  return {
    groupSize,
    groupsCount,
    qualifiersPerGroup,
    doubleRound: groupStageConfig?.doubleRound ?? false,
    keepOwnedTeamsInSameGroup:
      groupStageConfig?.keepOwnedTeamsInSameGroup ?? false,
    maxTeams,
    classifiedCount,
    bracketSize,
    byeCount: bracketSize - classifiedCount,
    hasQualifiers,
    isValid:
      hasQualifiers &&
      isValidGroupStageSetup(maxTeams, { groupSize, qualifiersPerGroup }),
    qualifiersOptions: Array.from(
      { length: groupSize },
      (_, index) => index + 1,
    ),
    setGroupSize: (value: number) =>
      setValue('groupStageConfig.groupSize', String(value)),
    setGroupsCount,
    setQualifiersPerGroup: (value: number) =>
      setValue('groupStageConfig.qualifiersPerGroup', String(value)),
    setDoubleRound: (value: boolean) =>
      setValue('groupStageConfig.doubleRound', value),
    setKeepOwnedTeamsInSameGroup: (value: boolean) =>
      setValue('groupStageConfig.keepOwnedTeamsInSameGroup', value),
  };
};
