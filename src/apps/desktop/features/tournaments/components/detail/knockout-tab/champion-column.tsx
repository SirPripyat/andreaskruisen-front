import { TrophyIcon } from 'lucide-react';
import { TeamCrest } from '@/components';
import type { TeamSummary } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { STUB } from '../../../constants';

type ChampionColumnProps = {
  champion: TeamSummary | null;
  isMine: boolean;
  bodyHeight: number;
};

export const ChampionColumn = ({
  champion,
  isMine,
  bodyHeight,
}: ChampionColumnProps) => (
  <div className={'flex min-w-45 flex-[0.8_1_0] flex-col gap-3'}>
    <div className={'flex h-6 items-center'}>
      <span
        className={'font-display font-extrabold text-lg text-value uppercase'}
      >
        Campeão
      </span>
    </div>
    <div
      className={'flex flex-col justify-center'}
      style={{ height: bodyHeight }}
    >
      <div
        className={cn(
          'relative flex flex-col items-center gap-2.5 rounded-2xl px-4 py-6 text-center',
          champion
            ? 'border border-value bg-warning-surface/60'
            : 'border border-value/50 border-dashed',
        )}
      >
        <span
          aria-hidden={true}
          className={cn(
            'absolute top-1/2 right-full h-px bg-border-strong',
            STUB,
          )}
        />
        <TrophyIcon className={'size-6.5 text-value'} strokeWidth={1.75} />
        {!champion && (
          <span className={'font-display font-extrabold text-xl uppercase'}>
            {'A definir'}
          </span>
        )}

        {champion && (
          <>
            <TeamCrest
              size={'xl'}
              crestUrl={champion.crestUrl}
              name={champion.name}
              className={'p-1.5'}
            />
            <span
              className={'font-display font-extrabold text-[22px] uppercase'}
            >
              {champion.name}
            </span>
            {isMine && (
              <span className={'font-semibold text-accent text-xs'}>
                {'Você'}
              </span>
            )}
          </>
        )}
      </div>
    </div>
  </div>
);
