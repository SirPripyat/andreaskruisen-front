import { DicesIcon, PlusIcon } from 'lucide-react';
import { pluralize } from '@/lib';
import {
  byOverallDesc,
  getSwapCandidate,
  type useCreateTournamentForm,
} from '@/shared/features/tournaments';
import { ClubPicker } from './club-picker';
import { RosterTeamRow } from './roster-team-row';
import { SectionTitle } from './section-title';

type StandardRosterProps = {
  wizard: ReturnType<typeof useCreateTournamentForm>;
  maxTeams: number;
};

// Elenco de liga, mata-mata e fase de grupos: escolhidos à mão em cima,
// automáticos (sorteio / melhores) embaixo, e a lista de clubes ao lado.
export const StandardRoster = ({ wizard, maxTeams }: StandardRosterProps) => {
  const {
    selectedTeams,
    selectTeam,
    removeTeam,
    swapTeam,
    autoTeamOrigins,
    useQuotas,
  } = wizard;
  const entries = Array.from(selectedTeams.values());
  const manualEntries = entries
    .filter((entry) => !autoTeamOrigins.has(entry.team.id))
    .sort(byOverallDesc);
  const autoEntries = entries
    .filter((entry) => autoTeamOrigins.has(entry.team.id))
    .sort(byOverallDesc);
  const openSlots = Math.max(0, maxTeams - entries.length);
  // Com cotas a troca podia estourar a cota da confederação (o front não
  // sabe a confederação do clube), então lá o elenco cheio bloqueia.
  const swapCandidate = useQuotas
    ? undefined
    : getSwapCandidate(entries, autoTeamOrigins);

  return (
    <div
      className={
        'grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] items-start gap-5'
      }
    >
      <section
        aria-labelledby={'sec-elenco'}
        className={'flex min-w-0 flex-col gap-3'}
      >
        <SectionTitle
          id={'sec-elenco'}
          title={'Elenco'}
          meta={`${entries.length} de ${maxTeams}`}
          metaTone={openSlots === 0 ? 'success' : 'muted'}
          className={'h-11'}
        />
        <ul className={'flex flex-col gap-1.5'}>
          {manualEntries.map((entry) => (
            <RosterTeamRow
              key={entry.team.id}
              entry={entry}
              onRemove={removeTeam}
            />
          ))}

          {autoEntries.length > 0 && (
            <li
              aria-hidden={'true'}
              className={'mt-1.5 mb-0.5 flex items-center gap-2.5'}
            >
              <span
                className={
                  'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.12em]'
                }
              >
                {useQuotas
                  ? 'Sorteados · trocáveis'
                  : 'Automáticos · trocáveis'}
              </span>
              <span className={'h-px flex-1 bg-border'} />
            </li>
          )}
          {autoEntries.map((entry) => (
            <RosterTeamRow
              key={entry.team.id}
              entry={entry}
              origin={autoTeamOrigins.get(entry.team.id)}
              onRemove={removeTeam}
            />
          ))}

          {openSlots > 0 && (
            <li
              className={
                'flex h-11 items-center justify-center gap-2 rounded-[10px] border border-border-strong border-dashed text-[13px] text-muted-foreground'
              }
            >
              {useQuotas ? (
                <DicesIcon aria-hidden={'true'} className={'size-3.5'} />
              ) : (
                <PlusIcon aria-hidden={'true'} className={'size-3.5'} />
              )}
              {`${openSlots} ${pluralize(openSlots, 'vaga aberta', 'vagas abertas')} · ${useQuotas ? 'sorteadas ao criar' : 'escolha, sorteie ou complete'}`}
            </li>
          )}
        </ul>
      </section>

      <ClubPicker
        selectedTeams={selectedTeams}
        maxTeams={maxTeams}
        swapCandidate={swapCandidate?.team}
        onSelect={selectTeam}
        onSwap={swapTeam}
      />
    </div>
  );
};
