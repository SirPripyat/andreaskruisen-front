import { ChevronRightIcon, TrophyIcon } from 'lucide-react';
import { TeamCrest } from '@/components';
import { cn } from '@/lib';
import { TournamentStatusChip } from '../tournament-status-chip';
import { useTournamentCard } from './tournament-card-context';

const FOOTER_CLASS =
  'mt-auto flex items-center justify-between gap-2 border-t px-3.5 py-2.5';

type TournamentCardFooterProps = {
  className?: string;
};

export const TournamentCardFooter = ({
  className,
}: TournamentCardFooterProps) => {
  const { tournament, status } = useTournamentCard();
  const { champion, currentPhase } = tournament;

  if (status === 'live' && currentPhase)
    return (
      <div className={cn(FOOTER_CLASS, 'bg-background/50', className)}>
        <TournamentStatusChip status={status} className={'truncate'}>
          {currentPhase.name}
        </TournamentStatusChip>
        <span
          className={
            'inline-flex shrink-0 items-center gap-0.5 font-semibold text-accent text-sm'
          }
        >
          {'Ver tabela'}
          <ChevronRightIcon className={'size-4'} />
        </span>
      </div>
    );

  if (status === 'pending')
    return (
      <div className={cn(FOOTER_CLASS, 'bg-background/50', className)}>
        <TournamentStatusChip status={status} />
        <ChevronRightIcon className={'size-4 text-muted-foreground'} />
      </div>
    );

  if (status === 'done' && champion)
    return (
      <div
        className={cn(
          FOOTER_CLASS,
          'justify-start gap-2.5 bg-warning-surface/60',
          className,
        )}
      >
        <TeamCrest size={'md'} crestUrl={champion.crestUrl} />
        <div className={'flex min-w-0 flex-1 flex-col'}>
          <span
            className={
              'font-mono font-semibold text-[10px] text-value uppercase tracking-wider'
            }
          >
            {'Campeão'}
          </span>
          <span className={'truncate font-semibold text-sm'}>
            {champion.name}
            {champion.owner && (
              <span className={'font-normal text-muted-foreground'}>
                {' '}
                · {champion.owner.name}
              </span>
            )}
          </span>
        </div>
        <TrophyIcon className={'size-5 shrink-0 text-value'} />
      </div>
    );

  return null;
};
