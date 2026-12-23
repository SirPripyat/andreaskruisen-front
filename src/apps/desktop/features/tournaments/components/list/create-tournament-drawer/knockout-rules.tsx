import { TrophyIcon } from 'lucide-react';
import {
  getShortPhaseName,
  TEAM_COUNT_RULES,
} from '@/features/season/tournaments';
import { cn, pluralize } from '@/lib';
import { getKnockoutRoundName, getKnockoutRounds } from '../../../utils';
import { ChipGroup } from './chip-group';
import { SectionTitle } from './section-title';

type KnockoutRulesProps = {
  maxTeams: number | undefined;
  onMaxTeamsChange: (value: number) => void;
};

export const KnockoutRules = ({
  maxTeams,
  onMaxTeamsChange,
}: KnockoutRulesProps) => {
  const rounds = maxTeams ? getKnockoutRounds(maxTeams) : [];

  return (
    <section aria-labelledby={'sec-chave'} className={'flex flex-col gap-4'}>
      <SectionTitle id={'sec-chave'} title={'Chave'} />
      <ChipGroup
        id={'lbl-teams'}
        label={'Quantidade de times'}
        options={TEAM_COUNT_RULES.KNOCKOUT.allowed}
        value={maxTeams}
        onChange={onMaxTeamsChange}
      />

      {maxTeams !== undefined && (
        <>
          <div
            aria-hidden={'true'}
            className={
              'flex h-59 gap-3 rounded-[14px] border bg-background/50 p-3.5'
            }
          >
            {rounds.map((size) => {
              const isFinal = size === 2;
              const matches = size / 2;
              return (
                <div
                  key={size}
                  className={'flex min-w-0 flex-1 flex-col gap-2'}
                >
                  <span
                    className={cn(
                      'truncate font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.12em]',
                      isFinal && 'text-value',
                    )}
                  >
                    {isFinal
                      ? 'Final'
                      : `${getShortPhaseName(getKnockoutRoundName(size))} · ${size}`}
                  </span>
                  <div
                    className={cn(
                      'flex min-h-0 flex-1 flex-col justify-around',
                      matches > 8 ? 'gap-0.5' : 'gap-1.5',
                    )}
                  >
                    {Array.from(
                      { length: matches },
                      (_, index) => index + 1,
                    ).map((match) => (
                      <span
                        key={match}
                        className={cn(
                          'min-h-0.5 flex-1 rounded-[5px] bg-surface-raised',
                          isFinal
                            ? 'grid max-h-7 place-items-center bg-value/20 text-value'
                            : 'max-h-4.5',
                        )}
                      >
                        {isFinal && (
                          <TrophyIcon
                            aria-hidden={'true'}
                            className={'size-3.5'}
                          />
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <span className={'font-mono text-muted-foreground text-xs'}>
            {`${rounds.length} ${pluralize(rounds.length, 'fase', 'fases')} · ${maxTeams - 1} ${pluralize(maxTeams - 1, 'jogo', 'jogos')} · quem perde sai`}
          </span>
        </>
      )}
    </section>
  );
};
