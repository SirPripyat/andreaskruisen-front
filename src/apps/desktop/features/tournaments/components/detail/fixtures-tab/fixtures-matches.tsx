import type { MatchListItem } from '@/features/season/tournaments';
import { GRID_CLASS_NAME } from '../../../constants';
import { groupMatchesByLabel, splitMatchesInHalves } from '../../../utils';
import { FixtureRow } from './fixture-row';
import { FixturesGroupCard } from './fixtures-group-card';

type FixturesMatchesProps = {
  matches: MatchListItem[];
  isGroupedByLabel: boolean;
  myTeamId?: string | null;
  selectedIds: Set<string>;
  onToggleSelect?: (matchId: string) => void;
  onRegisterGoals: (matchId: string) => void;
};

export const FixturesMatches = ({
  matches,
  isGroupedByLabel,
  myTeamId,
  selectedIds,
  onToggleSelect,
  onRegisterGoals,
}: FixturesMatchesProps) => {
  if (matches.length === 0)
    return (
      <p className={'text-center text-muted-foreground text-sm'}>
        {'Nenhum jogo neste filtro.'}
      </p>
    );

  if (isGroupedByLabel)
    return (
      <div className={GRID_CLASS_NAME}>
        {groupMatchesByLabel(matches).map(([label, groupMatches]) => (
          <FixturesGroupCard key={label} label={label} matches={groupMatches}>
            {groupMatches.map((match) => (
              <FixtureRow
                key={match.id}
                match={match}
                myTeamId={myTeamId}
                selected={selectedIds.has(match.id)}
                onToggleSelect={onToggleSelect}
                onRegisterGoals={onRegisterGoals}
              />
            ))}
          </FixturesGroupCard>
        ))}
      </div>
    );

  return (
    <div className={`${GRID_CLASS_NAME} items-start`}>
      {splitMatchesInHalves(matches).map((half) => (
        <div
          key={half[0]?.id}
          className={'flex flex-col overflow-hidden rounded-2xl border'}
        >
          {half.map((match) => (
            <FixtureRow
              key={match.id}
              match={match}
              myTeamId={myTeamId}
              selected={selectedIds.has(match.id)}
              onToggleSelect={onToggleSelect}
              onRegisterGoals={onRegisterGoals}
            />
          ))}
        </div>
      ))}
    </div>
  );
};
