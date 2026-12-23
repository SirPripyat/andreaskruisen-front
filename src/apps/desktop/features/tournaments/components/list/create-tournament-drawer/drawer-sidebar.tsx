import { TOURNAMENT_FORMAT_LABELS } from '@/features/season/tournaments';
import type { useCreateTournamentForm } from '@/shared/features/tournaments';
import {
  DRAWER_FORMAT_DETAILS,
  getRosterSubtitle,
  getRulesNote,
  getRulesSummary,
} from '../../../utils';
import { RosterSummary } from './roster-summary';
import { SheetRows } from './sheet-rows';
import { TournamentSheet } from './tournament-sheet';

type DrawerSidebarProps = {
  wizard: ReturnType<typeof useCreateTournamentForm>;
};

// Ficha do torneio ao lado do formulário: resume o que já foi escolhido e,
// na etapa de elenco, concentra as ações de sortear/completar.
export const DrawerSidebar = ({ wizard }: DrawerSidebarProps) => {
  const {
    currentStep,
    name,
    format,
    maxTeamsNumber,
    groupStageConfig,
    useQuotas,
    confederationQuotas,
  } = wizard;
  const summaryParams = {
    format,
    maxTeams: maxTeamsNumber,
    groupStageConfig,
  };

  if (currentStep === 'setup')
    return (
      <TournamentSheet
        format={format}
        name={name}
        subtitle={`${TOURNAMENT_FORMAT_LABELS[format]} · ${DRAWER_FORMAT_DETAILS[format].foot}`}
        note={'A ficha vira o card do torneio na lista assim que você criar.'}
      >
        <SheetRows rows={DRAWER_FORMAT_DETAILS[format].rows} />
      </TournamentSheet>
    );

  if (currentStep === 'rules') {
    const summary = getRulesSummary(summaryParams);
    return (
      <TournamentSheet
        format={format}
        name={name}
        subtitle={summary.subtitle}
        note={getRulesNote(format, useQuotas)}
      >
        <SheetRows
          rows={summary.rows}
          quotas={useQuotas ? confederationQuotas : null}
        />
      </TournamentSheet>
    );
  }

  return (
    <TournamentSheet
      format={format}
      name={name}
      subtitle={getRosterSubtitle(summaryParams)}
      compact={true}
    >
      <RosterSummary wizard={wizard} />
    </TournamentSheet>
  );
};
