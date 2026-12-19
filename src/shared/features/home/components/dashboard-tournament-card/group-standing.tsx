import { RecentFormChip, STANDING_RESULT_TO_FORM } from '@/components';
import type { DashboardMyStanding, DashboardTournament } from '../../types';

type GroupMyStanding = Extract<DashboardMyStanding, { type: 'GROUP' }>;

type GroupStandingProps = {
  standing: GroupMyStanding;
  format: DashboardTournament['format'];
};

const describeGroupPhase = (
  standing: GroupMyStanding,
  format: DashboardTournament['format'],
) =>
  format === 'GROUP_STAGE_KNOCKOUT'
    ? `${standing.phaseName} · Grupo ${standing.groupLabel}`
    : standing.phaseName;

const formatGoalDifference = (value: number) =>
  value > 0 ? `+${value}` : `${value}`;

export const GroupStanding = ({ standing, format }: GroupStandingProps) => (
  <>
    <div className={'flex flex-col gap-2'}>
      <span className={'text-muted-foreground text-xs'}>
        {describeGroupPhase(standing, format)}
      </span>
      <div className={'flex items-end gap-5'}>
        <span
          className={
            'font-black font-display text-[64px] text-accent leading-[0.8] md:text-[80px]'
          }
        >
          {`${standing.position}º`}
        </span>
        <dl className={'flex gap-5 pb-1 tabular-nums'}>
          <div className={'flex flex-col-reverse'}>
            <dt className={'text-muted-foreground text-xs'}>{'pontos'}</dt>
            <dd className={'font-bold text-xl md:text-[22px]'}>
              {standing.points}
            </dd>
          </div>
          <div className={'flex flex-col-reverse'}>
            <dt className={'text-muted-foreground text-xs'}>{'saldo'}</dt>
            <dd className={'font-bold text-xl md:text-[22px]'}>
              {formatGoalDifference(standing.goalDifference)}
            </dd>
          </div>
        </dl>
      </div>
    </div>

    {standing.last5.length > 0 && (
      <div className={'flex items-center gap-1.5'}>
        <span className={'mr-1 text-muted-foreground text-xs'}>
          {'Últimos 5'}
        </span>
        {standing.last5.map((result, index) => (
          <RecentFormChip
            // biome-ignore lint/suspicious/noArrayIndexKey: last5 is a fixed, fully-replaced list with no stable id
            key={index}
            result={STANDING_RESULT_TO_FORM[result]}
          />
        ))}
      </div>
    )}
  </>
);
