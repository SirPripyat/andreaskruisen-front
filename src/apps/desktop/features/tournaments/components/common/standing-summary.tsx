import { RecentFormChip, STANDING_RESULT_TO_FORM } from '@/components';
import type {
  MyStanding,
  TournamentFormat,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { formatGoalDifference } from '../../utils';

type StandingSummaryProps = {
  standing: MyStanding;
  format: TournamentFormat;
  label?: string;
  tone?: 'accent' | 'gold' | 'neutral';
};

const TONE_CLASSES: Record<
  NonNullable<StandingSummaryProps['tone']>,
  string
> = {
  accent: 'text-accent',
  gold: 'text-value',
  neutral: 'text-foreground',
};

export const StandingSummary = ({
  standing,
  format,
  label,
  tone = 'accent',
}: StandingSummaryProps) => {
  if (standing.type === 'KNOCKOUT')
    return (
      <div className={'flex flex-col gap-1'}>
        <span className={'text-[13px] text-muted-foreground'}>Mata-mata</span>
        <span
          className={
            'font-black font-display text-[56px] text-accent uppercase leading-[0.9]'
          }
        >
          {standing.phaseName}
        </span>
      </div>
    );

  return (
    <div className={'flex flex-wrap items-end gap-x-10 gap-y-4'}>
      <div className={'flex flex-col gap-2'}>
        <span className={'text-[13px] text-muted-foreground'}>
          {label ??
            (format === 'GROUP_STAGE_KNOCKOUT'
              ? `${standing.phaseName} · Grupo ${standing.groupLabel}`
              : standing.phaseName)}
        </span>
        <span
          className={cn(
            'font-black font-display text-[96px] leading-[0.8]',
            TONE_CLASSES[tone],
          )}
        >
          {`${standing.position}º`}
        </span>
      </div>

      <dl className={'flex gap-7 pb-1 tabular-nums'}>
        <div className={'flex flex-col-reverse gap-0.5'}>
          <dt className={'text-muted-foreground text-xs'}>{'pontos'}</dt>
          <dd className={'font-bold text-[26px]'}>{standing.points}</dd>
        </div>
        <div className={'flex flex-col-reverse gap-0.5'}>
          <dt className={'text-muted-foreground text-xs'}>{'saldo'}</dt>
          <dd className={'font-bold text-[26px]'}>
            {formatGoalDifference(standing.goalDifference)}
          </dd>
        </div>
      </dl>

      {standing.last5.length > 0 && (
        <div className={'flex items-center gap-1.5 pb-1.5'}>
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
    </div>
  );
};
