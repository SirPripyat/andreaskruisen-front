import type { ReactNode } from 'react';
import type {
  CreateTournamentStepId,
  useCreateTournamentDrawer,
} from '../../hooks';
import { FormatStep } from './format-step';
import { InfoStep } from './info-step';
import { RosterStep } from './roster-step';

type CreateTournamentStepContentProps = {
  wizard: ReturnType<typeof useCreateTournamentDrawer>;
};

// Conteúdo da etapa atual da criação de torneio — compartilhado entre o
// drawer do desktop e o wizard do app mobile, que só mudam a moldura.
export const CreateTournamentStepContent = ({
  wizard,
}: CreateTournamentStepContentProps) => {
  const {
    register,
    control,
    setValue,
    errors,
    selectedTeams,
    selectTeam,
    removeTeam,
    swapTeam,
    changeOwner,
    seedFromSquads,
    maxTeamsValue,
    maxTeamsNumber,
    teamsCountMismatch,
    useQuotas,
    autoTeamOrigins,
    slotsToFill,
    hasAutoTeams,
    clearAutoTeams,
    drawTeams,
    canDrawTeams,
    isDrawing,
    isRedraw,
    fillBestTeams,
    canFillBest,
    isFillingBest,
    currentStep,
    format,
    confederationQuotas,
  } = wizard;

  const stepContent: Record<CreateTournamentStepId, ReactNode> = {
    info: <InfoStep register={register} errors={errors} />,
    format: (
      <FormatStep
        control={control}
        errors={errors}
        maxTeamsValue={maxTeamsValue}
        onMaxTeamsChange={(value) => setValue('maxTeams', value)}
        setValue={setValue}
      />
    ),
    roster: (
      <RosterStep
        selectedTeams={selectedTeams}
        onSelect={selectTeam}
        onRemove={removeTeam}
        onOwnerChange={changeOwner}
        onSwap={swapTeam}
        onSeed={seedFromSquads}
        maxTeams={maxTeamsNumber}
        isMismatch={teamsCountMismatch}
        useQuotas={useQuotas}
        format={format}
        quotas={confederationQuotas}
        autoFill={{
          origins: autoTeamOrigins,
          slotsToFill,
          hasAutoTeams,
          onClear: clearAutoTeams,
          canDraw: canDrawTeams,
          isDrawing,
          isRedraw,
          onDraw: drawTeams,
          showBest: !useQuotas && slotsToFill > 0,
          canFillBest,
          isFillingBest,
          onFillBest: fillBestTeams,
        }}
      />
    ),
  };

  return stepContent[currentStep];
};
