import { SectionHeading, StatusBadge } from '@/components';
import { useMe } from '@/features/auth';
import type { Tournament } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { useTournamentBracket } from '@/shared/features/tournaments';
import { GUTTER, MIN_BODY_PX, SLOT_UNIT_PX } from '../../../constants';
import {
  getChampion,
  getRoundState,
  isPlayed,
  roundMatches,
} from '../../../utils';
import { BracketColumn } from './bracket-column';
import { ChampionColumn } from './champion-column';
import { KnockoutEmptyState } from './knockout-empty-state';
import { KnockoutSkeleton } from './knockout-skeleton';
import { ProjectionNotice } from './projection-notice';

type KnockoutTabProps = {
  tournament: Tournament;
  onRegisterGoals: (matchId: string) => void;
};

export const KnockoutTab = ({
  tournament,
  onRegisterGoals,
}: KnockoutTabProps) => {
  const { data: me } = useMe();
  const { rounds, isPending } = useTournamentBracket(tournament.id);

  if (isPending) return <KnockoutSkeleton />;
  if (rounds.length === 0) return <KnockoutEmptyState />;

  const allMatches = rounds.flatMap(roundMatches);
  const isProjection = allMatches.length === 0;

  const currentIndex = rounds.findIndex((round) =>
    roundMatches(round).some((match) => !isPlayed(match)),
  );

  const totalWeight = rounds[0].weights.reduce((sum, value) => sum + value, 0);
  const bodyHeight = Math.max(MIN_BODY_PX, totalWeight * SLOT_UNIT_PX);
  const champion = getChampion(tournament, rounds);

  return (
    <section className={'flex flex-col gap-3.5'}>
      <SectionHeading
        title={'Chaveamento'}
        count={
          isProjection
            ? undefined
            : `${allMatches.filter(isPlayed).length}/${allMatches.length} jogos`
        }
      >
        {isProjection && <StatusBadge tone={'info'}>{'Projeção'}</StatusBadge>}
      </SectionHeading>

      {isProjection && <ProjectionNotice format={tournament.format} />}

      <div className={'overflow-x-auto rounded-2xl border px-6 pt-5 pb-8'}>
        <div className={cn('flex min-w-225', GUTTER)}>
          {rounds.map((round, index) => (
            <BracketColumn
              key={round.key}
              round={round}
              state={getRoundState(round, index === currentIndex)}
              roundIndex={index}
              isLast={false}
              bodyHeight={bodyHeight}
              myTeamId={me?.teamId}
              onRegisterGoals={onRegisterGoals}
            />
          ))}
          <ChampionColumn
            champion={champion}
            isMine={!!champion && champion.id === me?.teamId}
            bodyHeight={bodyHeight}
          />
        </div>
      </div>
    </section>
  );
};
