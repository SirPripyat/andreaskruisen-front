import { DicesIcon } from 'lucide-react';
import {
  CHAMPIONS_POTS_COUNT,
  type SelectedTeamEntry,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import {
  byOverallDesc,
  getSwapCandidate,
  type useCreateTournamentForm,
} from '@/shared/features/tournaments';
import { ClubPicker } from './club-picker';
import { PotTeamCard } from './pot-team-card';
import { SectionTitle } from './section-title';

type ChampionsRosterProps = {
  wizard: ReturnType<typeof useCreateTournamentForm>;
  maxTeams: number;
};

// Elenco do CHAMPIONS organizado nos potes da fase de liga. Os potes são
// só uma prévia pelo overall do clube — o backend fecha os potes de verdade
// pela força do elenco na temporada.
export const ChampionsRoster = ({ wizard, maxTeams }: ChampionsRosterProps) => {
  const {
    selectedTeams,
    selectTeam,
    removeTeam,
    swapTeam,
    autoTeamOrigins,
    useQuotas,
  } = wizard;
  const entries = Array.from(selectedTeams.values());
  const potSize = maxTeams / CHAMPIONS_POTS_COUNT;
  const sorted = [...entries].sort(byOverallDesc);
  const pots: SelectedTeamEntry[][] = Array.from(
    { length: CHAMPIONS_POTS_COUNT },
    (_, pot) => sorted.slice(pot * potSize, (pot + 1) * potSize),
  );
  const swapCandidate = useQuotas
    ? undefined
    : getSwapCandidate(entries, autoTeamOrigins);

  return (
    <div className={'flex flex-col gap-5.5'}>
      <section aria-labelledby={'sec-potes'} className={'flex flex-col gap-3'}>
        <SectionTitle
          id={'sec-potes'}
          title={'Potes'}
          meta={`pelo overall · ${entries.length} de ${maxTeams}`}
          metaTone={entries.length === maxTeams ? 'success' : 'muted'}
        />
        <div className={'grid grid-cols-4 gap-2.5'}>
          {pots.map((pot, index) => {
            const potNumber = index + 1;
            // Vagas vazias do pote, numeradas pela posição dentro dele.
            const emptySlots = Array.from(
              { length: potSize - pot.length },
              (_, slot) => pot.length + slot + 1,
            );
            return (
              <section
                key={potNumber}
                aria-label={`Pote ${potNumber}`}
                className={'flex min-w-0 flex-col gap-1.5'}
              >
                <div
                  className={
                    'flex items-baseline justify-between px-0.5 pb-0.5'
                  }
                >
                  <span
                    className={
                      'font-display font-extrabold text-lg uppercase leading-[0.95]'
                    }
                  >
                    {`Pote ${potNumber}`}
                  </span>
                  <span
                    className={cn(
                      'font-mono text-[11px] text-muted-foreground',
                      pot.length === potSize && 'text-success',
                    )}
                  >
                    {`${pot.length}/${potSize}`}
                  </span>
                </div>
                {pot.map((entry) => (
                  <PotTeamCard
                    key={entry.team.id}
                    entry={entry}
                    onRemove={removeTeam}
                  />
                ))}
                {emptySlots.map((slot) => (
                  <div
                    key={slot}
                    className={
                      'flex h-17 items-center justify-center gap-1.5 rounded-[10px] border border-border-strong border-dashed font-mono font-semibold text-[11px] text-muted-foreground'
                    }
                  >
                    <DicesIcon aria-hidden={'true'} className={'size-3.25'} />
                    {'a sortear'}
                  </div>
                ))}
              </section>
            );
          })}
        </div>
      </section>

      <ClubPicker
        selectedTeams={selectedTeams}
        maxTeams={maxTeams}
        swapCandidate={swapCandidate?.team}
        onSelect={selectTeam}
        onSwap={swapTeam}
        showPots={true}
      />
    </div>
  );
};
