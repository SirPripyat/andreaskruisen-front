import type { ReactNode } from 'react';
import type {
  CreateTournamentStepId,
  useCreateTournamentForm,
} from '../../hooks';
import { FormatStep } from './format-step';
import { InfoStep } from './info-step';
import { RosterStep } from './roster-step';

type CreateTournamentStepContentProps = {
  wizard: ReturnType<typeof useCreateTournamentForm>;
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
    changeFormat,
    confederationQuotas,
  } = wizard;

  const stepContent: Partial<Record<CreateTournamentStepId, ReactNode>> = {
    info: <InfoStep register={register} errors={errors} />,
    format: (
      <FormatStep
        control={control}
        errors={errors}
        maxTeamsValue={maxTeamsValue}
        onMaxTeamsChange={(value) => setValue('maxTeams', value)}
        onFormatChange={changeFormat}
        setValue={setValue}
      />
    ),
    roster: (
      <RosterStep
        selectedTeams={selectedTeams}
        onSelect={selectTeam}
        onRemove={removeTeam}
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
