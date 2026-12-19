import { useEffect } from 'react';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components';
import type { TeamWithRatings } from '@/features/admin/teams';
import { type SeasonSquad, useSeasonSquads } from '@/features/season/squads';
import type {
  ConfederationQuotasFormValues,
  SelectedTeamEntry,
  TournamentFormat,
} from '@/features/season/tournaments';
import { pluralize } from '@/lib';
import { ChampionsRosterBoard } from './champions-roster-board';
import type { RosterAutoFill } from './roster-auto-fill';
import { SelectTournamentTeams } from './select-tournament-teams';
import { StandardRosterBoard } from './standard-roster-board';

type RosterStepProps = {
  selectedTeams: Map<string, SelectedTeamEntry>;
  onSelect: (team: TeamWithRatings) => void;
  onRemove: (teamId: string) => void;
  onOwnerChange: (teamId: string, ownerId: string | undefined) => void;
  onSwap: (outTeamId: string, team: TeamWithRatings) => void;
  onSeed: (squads: SeasonSquad[]) => void;
  maxTeams: number | undefined;
  isMismatch: boolean;
  // Com cotas por confederação, escolher times é opcional (0 até maxTeams)
  // e o backend sorteia o resto — ver useCreateTournamentDrawer.
  useQuotas: boolean;
  autoFill: RosterAutoFill;
  format: TournamentFormat;
  quotas?: ConfederationQuotasFormValues;
};

export const RosterStep = ({
  selectedTeams,
  onSelect,
  onRemove,
  onOwnerChange,
  onSwap,
  onSeed,
  maxTeams,
  isMismatch,
  useQuotas,
  autoFill,
  format,
  quotas,
}: RosterStepProps) => {
  const { data: seasonSquads } = useSeasonSquads();

  useEffect(() => {
    if (seasonSquads) onSeed(seasonSquads);
  }, [seasonSquads, onSeed]);

  const mismatchError = isMismatch && (
    <FieldError>
      Selecione {useQuotas ? 'no máximo' : 'exatamente'} {maxTeams}{' '}
      {pluralize(maxTeams ?? 0, 'time', 'times')} (atualmente{' '}
      {selectedTeams.size}).
    </FieldError>
  );

  if (format === 'CHAMPIONS' && maxTeams !== undefined)
    return (
      <Field>
        <ChampionsRosterBoard
          selectedTeams={selectedTeams}
          onSelect={onSelect}
          onRemove={onRemove}
          onOwnerChange={onOwnerChange}
          onSwap={onSwap}
          maxTeams={maxTeams}
          quotas={useQuotas ? quotas : undefined}
          autoFill={autoFill}
        />
        {/* Faltando times o próprio quadro já mostra as vagas a sortear. */}
        {selectedTeams.size > maxTeams && mismatchError}
      </Field>
    );

  if (format !== 'CHAMPIONS' && maxTeams !== undefined)
    return (
      <Field>
        <StandardRosterBoard
          selectedTeams={selectedTeams}
          onSelect={onSelect}
          onRemove={onRemove}
          onOwnerChange={onOwnerChange}
          onSwap={onSwap}
          maxTeams={maxTeams}
          quotas={useQuotas ? quotas : undefined}
          autoFill={autoFill}
        />
        {/* Faltando times o próprio quadro já mostra as vagas abertas. */}
        {selectedTeams.size > maxTeams && mismatchError}
      </Field>
    );

  return (
    <Field>
      <FieldLabel>Elenco</FieldLabel>
      {useQuotas && (
        <FieldDescription>
          Escolha de 0 a {maxTeams} times. As vagas que sobrarem são sorteadas
          dentro das cotas por região, só entre times com elenco na temporada.
          Os times escolhidos contam dentro da cota da confederação deles.
        </FieldDescription>
      )}
      <SelectTournamentTeams
        selectedTeams={selectedTeams}
        onSelect={onSelect}
        onRemove={onRemove}
        onOwnerChange={onOwnerChange}
        maxTeams={maxTeams}
        canAssignOwners={true}
        // Completar com "os melhores" ignora as cotas — com cotas quem
        // completa é o sorteio do backend.
        canAutoFill={!useQuotas}
        teamOrigins={autoFill.origins}
      />
      {mismatchError}
    </Field>
  );
};
