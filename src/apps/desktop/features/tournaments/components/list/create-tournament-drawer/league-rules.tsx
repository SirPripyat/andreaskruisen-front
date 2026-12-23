import { TrophyIcon } from 'lucide-react';
import { TEAM_COUNT_RULES } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { ChipGroup } from './chip-group';
import { RuleStat } from './rule-stat';
import { SectionTitle } from './section-title';

type LeagueRulesProps = {
  maxTeams: number | undefined;
  onMaxTeamsChange: (value: number) => void;
};

export const LeagueRules = ({
  maxTeams,
  onMaxTeamsChange,
}: LeagueRulesProps) => {
  const teams = maxTeams ?? 0;
  const rounds = teams - 1;
  // Tabela em duas colunas: 1º a N/2 à esquerda, o resto à direita.
  const half = Math.ceil(teams / 2);
  const positions = Array.from({ length: half }, (_, row) => [
    row + 1,
    row + 1 + half,
  ])
    .flat()
    .filter((position) => position <= teams);

  return (
    <section aria-labelledby={'sec-vagas'} className={'flex flex-col gap-4'}>
      <SectionTitle id={'sec-vagas'} title={'Vagas'} />
      <ChipGroup
        id={'lbl-teams'}
        label={'Quantidade de times'}
        options={TEAM_COUNT_RULES.LEAGUE.allowed}
        value={maxTeams}
        onChange={onMaxTeamsChange}
      />

      {teams > 0 && (
        <>
          <div className={'grid grid-cols-3 gap-2.5'}>
            <RuleStat label={'Rodadas'} value={rounds} />
            <RuleStat label={'Jogos no total'} value={(teams * rounds) / 2} />
            <RuleStat label={'Jogos por time'} value={rounds} />
          </div>

          <div
            aria-hidden={'true'}
            className={
              'flex flex-col gap-2.5 rounded-[14px] border bg-background/50 p-3.5'
            }
          >
            <div className={'flex items-center justify-between'}>
              <span
                className={
                  'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.12em]'
                }
              >
                {'Tabela · turno único'}
              </span>
              <span className={'font-mono text-[11px] text-muted-foreground'}>
                {`${teams} times · todos contra todos`}
              </span>
            </div>
            <div className={'grid grid-cols-2 gap-x-3 gap-y-1'}>
              {positions.map((position) => (
                <span
                  key={position}
                  className={cn(
                    'flex h-5.5 items-center gap-2.5 rounded-[5px] bg-surface-raised px-2.5 font-mono font-semibold text-[10px] text-muted-foreground',
                    position === 1 && 'bg-value/15 text-value',
                  )}
                >
                  {position === 1 && (
                    <TrophyIcon aria-hidden={'true'} className={'size-3'} />
                  )}
                  {position === 1 ? '1º · campeão' : `${position}º`}
                </span>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
};
