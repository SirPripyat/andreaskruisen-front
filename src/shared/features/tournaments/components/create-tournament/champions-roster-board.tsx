import { DicesIcon } from 'lucide-react';
import type { TeamWithRatings } from '@/features/admin/teams';
import type { ConfederationQuotasFormValues } from '@/features/season/tournaments';
import {
  CHAMPIONS_POTS_COUNT,
  type SelectedTeamEntry,
} from '@/features/season/tournaments';
import { pluralize } from '@/lib';
import { byOverallDesc, getSwapCandidate, getUsedOwnerIds } from '../../utils';
import { TeamCard } from './champions-team-card';
import { ConfederationQuotaStrip } from './confederation-quota-strip';
import { type RosterAutoFill, RosterAutoFillActions } from './roster-auto-fill';
import { SelectTournamentTeams } from './select-tournament-teams';

const toPots = (
  entries: SelectedTeamEntry[],
  potSize: number,
): SelectedTeamEntry[][] =>
  Array.from({ length: CHAMPIONS_POTS_COUNT }, (_, pot) =>
    entries.slice(pot * potSize, (pot + 1) * potSize),
  );

const TEAM_GRID_CLASSES =
  'grid grid-cols-1 gap-3 @md:grid-cols-2 @2xl:grid-cols-4';
type ChampionsRosterBoardProps = {
  selectedTeams: Map<string, SelectedTeamEntry>;
  onSelect: (team: TeamWithRatings) => void;
  onRemove: (teamId: string) => void;
  onOwnerChange: (teamId: string, ownerId: string | undefined) => void;
  onSwap: (outTeamId: string, team: TeamWithRatings) => void;
  maxTeams: number;
  quotas?: ConfederationQuotasFormValues;
  autoFill: RosterAutoFill;
};

// Etapa de elenco do CHAMPIONS: resumo (vagas + cotas), busca
// pra trocar/adicionar e os times organizados nos potes da fase de liga.
// Os potes são só uma prévia pelo overall do clube — o backend fecha os
// potes de verdade pela força do elenco na temporada (buildStrengthPots).
export const ChampionsRosterBoard = ({
  selectedTeams,
  onSelect,
  onRemove,
  onOwnerChange,
  onSwap,
  maxTeams,
  quotas,
  autoFill,
}: ChampionsRosterBoardProps) => {
  const entries = Array.from(selectedTeams.values());
  const openSlots = Math.max(0, maxTeams - entries.length);
  const isComplete = entries.length === maxTeams;
  const usedOwnerIds = getUsedOwnerIds(selectedTeams);
  // Com cotas a troca podia estourar a cota da confederação (o front não
  // sabe a confederação do clube), então lá o elenco cheio bloqueia.
  const swapCandidate = quotas
    ? undefined
    : getSwapCandidate(entries, autoFill.origins);
  const pots = toPots(
    [...entries].sort(byOverallDesc),
    maxTeams / CHAMPIONS_POTS_COUNT,
  );

  const renderTeam = (entry: SelectedTeamEntry) => (
    <TeamCard
      key={entry.team.id}
      entry={entry}
      origin={autoFill.origins.get(entry.team.id)}
      usedOwnerIds={usedOwnerIds}
      onRemove={onRemove}
      onOwnerChange={onOwnerChange}
    />
  );

  return (
    <div className={'@container flex flex-col gap-5'}>
      <section
        aria-label={'Resumo do elenco'}
        className={'flex flex-col gap-3.5 rounded-xl border p-4'}
      >
        <div className={'flex flex-wrap items-center justify-between gap-3'}>
          <div className={'flex items-baseline gap-3'}>
            <span
              className={
                'font-display font-extrabold text-4xl tabular-nums leading-none'
              }
            >
              {entries.length}
              <span className={'text-border-strong'}>{`/${maxTeams}`}</span>
            </span>
            <span className={'text-muted-foreground text-sm'}>
              {openSlots > 0 ? (
                <>
                  <strong className={'font-mono font-semibold text-foreground'}>
                    {openSlots}
                  </strong>
                  {` ${pluralize(openSlots, 'vaga aberta', 'vagas abertas')}`}
                </>
              ) : (
                'Elenco completo'
              )}
            </span>
          </div>

          <RosterAutoFillActions
            autoFill={autoFill}
            hasOpenSlots={openSlots > 0}
          />
        </div>

        {quotas && <ConfederationQuotaStrip quotas={quotas} />}
      </section>

      <SelectTournamentTeams
        selectedTeams={selectedTeams}
        onSelect={onSelect}
        onRemove={onRemove}
        onOwnerChange={onOwnerChange}
        maxTeams={maxTeams}
        canAssignOwners={true}
        canAutoFill={false}
        showSelectionPanel={false}
        showResultsOnlyWhenSearching={true}
        teamOrigins={autoFill.origins}
        swapCandidate={swapCandidate?.team}
        onSwap={onSwap}
        searchPlaceholder={'Trocar ou adicionar time…'}
      />

      <section
        aria-labelledby={'champions-pots-title'}
        className={'flex flex-col gap-2.5'}
      >
        <div className={'flex flex-wrap items-baseline justify-between gap-2'}>
          <h3 id={'champions-pots-title'} className={'font-semibold text-sm'}>
            {isComplete ? 'Potes da fase de liga' : 'Elenco escolhido'}
          </h3>
          <span className={'text-muted-foreground text-xs'}>
            {isComplete
              ? 'Prévia — definidos pela força do elenco ao criar'
              : 'Os potes aparecem quando o elenco estiver completo'}
          </span>
        </div>

        {isComplete ? (
          <div className={TEAM_GRID_CLASSES}>
            {pots.map((pot, index) => {
              const potNumber = index + 1;
              return (
                <section
                  key={potNumber}
                  aria-label={`Pote ${potNumber}`}
                  className={
                    'flex flex-col gap-1.5 rounded-xl bg-background p-2.5'
                  }
                >
                  <span
                    className={
                      'px-1 pt-0.5 pb-1 font-display font-extrabold text-lg'
                    }
                  >
                    {`Pote ${potNumber}`}
                  </span>
                  {pot.map(renderTeam)}
                </section>
              );
            })}
          </div>
        ) : (
          <div className={TEAM_GRID_CLASSES}>
            {entries.map(renderTeam)}
            {openSlots > 0 && (
              <div
                className={
                  'flex min-h-16 items-center justify-center gap-2 rounded-lg border-[1.5px] border-border-strong border-dashed p-2 text-muted-foreground text-xs'
                }
              >
                <DicesIcon className={'size-3.5'} />
                <span>
                  <strong className={'font-mono text-foreground'}>
                    {`+${openSlots}`}
                  </strong>
                  {` ${pluralize(openSlots, 'vaga aberta', 'vagas abertas')}`}
                </span>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
