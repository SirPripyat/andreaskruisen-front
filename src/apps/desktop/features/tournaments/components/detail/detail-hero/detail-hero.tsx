import { StatusBadge, TeamCrest } from '@/components';
import type { TournamentDetail } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { KICKER_CLASS, STANDING_STATUS_META } from '../../../constants';
import { PhaseTrail } from '../../common/phase-trail/phase-trail';
import { CampaignBody } from './campaign-body';
import { LeagueProgressBar } from './league-progress-bar';
import { SideContent } from './side-content';

type DetailHeroProps = {
  tournament: TournamentDetail;
  onRegisterGoals: (matchId: string) => void;
};

export const DetailHero = ({
  tournament,
  onRegisterGoals,
}: DetailHeroProps) => {
  const { myCampaign, champion } = tournament;
  const myTeam = myCampaign.team;
  const isDone = !!tournament.finishedAt;
  const status = myCampaign.myStanding?.status;

  return (
    <section
      aria-label={'Sua campanha'}
      className={'flex flex-wrap overflow-hidden'}
    >
      <div
        className={cn(
          'flex min-w-0 flex-2/3 flex-col gap-6 rounded-l-2xl border p-8',
          status === 'CHAMPION' ? 'border-value/35' : 'border-foreground/10',
        )}
      >
        <div className={'flex items-center gap-4'}>
          <TeamCrest
            size={'xl'}
            crestUrl={myTeam.crestUrl}
            name={myTeam.name}
            className={'p-1.5'}
          />

          <div className={'flex min-w-0 flex-1 flex-col gap-1'}>
            <span className={cn(KICKER_CLASS, 'text-muted-foreground')}>
              {'Sua campanha'}
            </span>

            <span
              className={
                'truncate font-display font-extrabold text-[30px] uppercase leading-none'
              }
            >
              {myTeam.name}
            </span>
          </div>

          {status && (
            <StatusBadge
              tone={STANDING_STATUS_META[status].tone}
              className={'self-start'}
            >
              {STANDING_STATUS_META[status].label}
            </StatusBadge>
          )}
        </div>

        <CampaignBody tournament={tournament} />

        <div className={'mt-auto flex flex-col gap-4'}>
          <PhaseTrail tournament={tournament} />
          {!isDone && <LeagueProgressBar tournamentId={tournament.id} />}
        </div>
      </div>

      <SideContent
        tournament={tournament}
        champion={champion}
        onRegisterGoals={onRegisterGoals}
      />
    </section>
  );
};
