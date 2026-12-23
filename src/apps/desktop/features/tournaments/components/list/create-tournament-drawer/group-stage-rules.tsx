import { ArrowRightIcon, CircleAlertIcon } from 'lucide-react';
import type { Control, UseFormSetValue } from 'react-hook-form';
import type { CreateTournamentFormValues } from '@/features/season/tournaments';
import { getShortPhaseName } from '@/features/season/tournaments';
import { cn, pluralize } from '@/lib';
import {
  GROUP_SIZE_OPTIONS,
  GROUPS_COUNT_OPTIONS,
  useGroupStageConfig,
} from '@/shared/features/tournaments';
import { getKnockoutRoundName } from '../../../utils';
import { ChipGroup } from './chip-group';
import { SectionTitle } from './section-title';
import { SettingSwitch } from './setting-switch';

const GROUP_LETTERS = 'ABCDEFGH';

type GroupStageRulesProps = {
  control: Control<CreateTournamentFormValues>;
  setValue: UseFormSetValue<CreateTournamentFormValues>;
  maxTeamsValue: string;
};

export const GroupStageRules = ({
  control,
  setValue,
  maxTeamsValue,
}: GroupStageRulesProps) => {
  const {
    groupSize,
    groupsCount,
    qualifiersPerGroup,
    doubleRound,
    keepOwnedTeamsInSameGroup,
    classifiedCount,
    bracketSize,
    byeCount,
    hasQualifiers,
    isValid,
    qualifiersOptions,
    setGroupSize,
    setGroupsCount,
    setQualifiersPerGroup,
    setDoubleRound,
    setKeepOwnedTeamsInSameGroup,
  } = useGroupStageConfig({ control, setValue, maxTeamsValue });

  const positions = Array.from({ length: groupSize }, (_, index) => index + 1);

  return (
    <section aria-labelledby={'sec-grupos'} className={'flex flex-col gap-4'}>
      <SectionTitle id={'sec-grupos'} title={'Grupos'} />
      <div className={'grid grid-cols-2 gap-5'}>
        <ChipGroup
          id={'lbl-size'}
          label={'Times por grupo'}
          options={GROUP_SIZE_OPTIONS}
          value={groupSize}
          onChange={setGroupSize}
        />
        <ChipGroup
          id={'lbl-count'}
          label={'Quantidade de grupos'}
          options={GROUPS_COUNT_OPTIONS}
          value={groupsCount}
          onChange={setGroupsCount}
        />
      </div>
      <ChipGroup
        id={'lbl-q'}
        label={'Classificados por grupo'}
        options={qualifiersOptions}
        value={qualifiersPerGroup}
        onChange={setQualifiersPerGroup}
      />

      {isValid && (
        <div
          aria-hidden={'true'}
          className={
            'flex items-stretch gap-3.5 rounded-[14px] border bg-background/50 p-3.5'
          }
        >
          <div className={'grid flex-1 grid-cols-4 gap-2.5'}>
            {Array.from({ length: groupsCount }, (_, group) => (
              <div key={GROUP_LETTERS[group]} className={'flex flex-col gap-1'}>
                <span
                  className={
                    'mb-0.5 font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.12em]'
                  }
                >
                  {`Grupo ${GROUP_LETTERS[group]}`}
                </span>
                {positions.map((position) => (
                  <span
                    key={position}
                    className={cn(
                      'flex h-5 items-center rounded-[5px] bg-surface-raised px-2 font-mono font-semibold text-[10px] text-muted-foreground',
                      position <= qualifiersPerGroup &&
                        'bg-accent-surface text-accent',
                    )}
                  >
                    {`${position}º`}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className={'flex items-center text-accent'}>
            <ArrowRightIcon aria-hidden={'true'} className={'size-5'} />
          </div>
          <div className={'flex w-37.5 flex-col justify-center gap-1 px-1.5'}>
            <span
              className={
                'font-display font-extrabold text-[26px] uppercase leading-[0.95]'
              }
            >
              {getShortPhaseName(getKnockoutRoundName(bracketSize))}
            </span>
            <span className={'font-mono text-[11px] text-muted-foreground'}>
              {`${classifiedCount} classificados · ${byeCount > 0 ? `${byeCount} ${pluralize(byeCount, 'bye', 'byes')}` : 'sem bye'}`}
            </span>
          </div>
        </div>
      )}

      {hasQualifiers && !isValid && (
        <span className={'flex items-center gap-1.5 text-destructive text-sm'}>
          <CircleAlertIcon aria-hidden={'true'} className={'size-3.5'} />
          {
            'Combinação inválida: o total de classificados precisa ser pelo menos 2.'
          }
        </span>
      )}

      <div className={'grid grid-cols-2 gap-3'}>
        <SettingSwitch
          id={'sw-double'}
          label={'Ida e volta dentro do grupo'}
          checked={doubleRound}
          onCheckedChange={setDoubleRound}
        />
        <SettingSwitch
          id={'sw-owned'}
          label={'Times dos participantes no mesmo grupo'}
          checked={keepOwnedTeamsInSameGroup}
          onCheckedChange={setKeepOwnedTeamsInSameGroup}
        />
      </div>
    </section>
  );
};
