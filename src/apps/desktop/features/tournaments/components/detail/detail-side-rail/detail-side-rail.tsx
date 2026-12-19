import { Button, SectionHeading } from '@/components';
import { useMe } from '@/features/auth';
import {
  getLeaderRanks,
  getPlayedCountLabel,
  type MatchListItem,
  type TournamentDetail,
} from '@/features/season/tournaments';
import { useCurrentFixtureStop } from '../../../hooks';
import { MatchLine } from './match-line';
import { ScorerLine } from './scorer-line';

type DetailSideRailProps = {
  tournament: TournamentDetail;
  onSeeAllMatches: () => void;
  onSeeAllScorers: () => void;
};

export const DetailSideRail = ({
  tournament,
  onSeeAllMatches,
  onSeeAllScorers,
}: DetailSideRailProps) => {
  const { data: me } = useMe();
  const stop = useCurrentFixtureStop(tournament);

  const { topScorers } = tournament;
  const ranks = getLeaderRanks(topScorers);
  const showGroupTag =
    tournament.format === 'GROUP_STAGE_KNOCKOUT' && !!stop?.isGroup;

  const isMine = (match: MatchListItem) =>
    !!me?.teamId &&
    (match.homeTeam.id === me.teamId || match.awayTeam?.id === me.teamId);

  return (
    <aside className={'flex min-w-0 flex-[1_1_340px] flex-col gap-6'}>
      {stop && (
        <section className={'flex flex-col gap-3.5'}>
          <SectionHeading
            title={stop.title}
            count={getPlayedCountLabel(stop.matches)}
          >
            <Button variant="link" onClick={onSeeAllMatches}>
              Todos os jogos
            </Button>
          </SectionHeading>
          <ul className={'overflow-hidden rounded-2xl border'}>
            {stop.matches.map((match) => (
              <MatchLine
                key={match.id}
                match={match}
                tag={showGroupTag ? (match.groupLabel ?? undefined) : undefined}
                isMine={isMine(match)}
              />
            ))}
          </ul>
        </section>
      )}

      {topScorers.length > 0 && (
        <section className={'flex flex-col gap-3.5'}>
          <SectionHeading title={'Artilharia'}>
            <Button variant="link" onClick={onSeeAllScorers}>
              Artilharia
            </Button>
          </SectionHeading>
          <ol className={'overflow-hidden rounded-2xl border'}>
            {topScorers.map((leader) => (
              <ScorerLine
                key={leader.player.id}
                leader={leader}
                rank={ranks.get(leader.player.id) ?? 0}
                isMine={leader.team.id === me?.teamId}
              />
            ))}
          </ol>
        </section>
      )}
    </aside>
  );
};
