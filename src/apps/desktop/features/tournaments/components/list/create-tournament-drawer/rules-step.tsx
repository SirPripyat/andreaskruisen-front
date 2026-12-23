import type { useCreateTournamentForm } from '@/shared/features/tournaments';
import { ChampionsRules } from './champions-rules';
import { GroupStageRules } from './group-stage-rules';
import { KnockoutRules } from './knockout-rules';
import { LeagueRules } from './league-rules';
import { QuotasSection } from './quotas-section';

type RulesStepProps = {
  wizard: ReturnType<typeof useCreateTournamentForm>;
};

export const RulesStep = ({ wizard }: RulesStepProps) => {
  const { format, control, setValue, maxTeamsValue, maxTeamsNumber } = wizard;
  const changeMaxTeams = (value: number) => setValue('maxTeams', String(value));

  return (
    <div className={'flex flex-col gap-7'}>
      {format === 'LEAGUE' && (
        <LeagueRules
          maxTeams={maxTeamsNumber}
          onMaxTeamsChange={changeMaxTeams}
        />
      )}
      {format === 'KNOCKOUT' && (
        <KnockoutRules
          maxTeams={maxTeamsNumber}
          onMaxTeamsChange={changeMaxTeams}
        />
      )}
      {format === 'GROUP_STAGE_KNOCKOUT' && (
        <GroupStageRules
          control={control}
          setValue={setValue}
          maxTeamsValue={maxTeamsValue}
        />
      )}
      {format === 'CHAMPIONS' && <ChampionsRules />}

      <QuotasSection wizard={wizard} />
    </div>
  );
};
