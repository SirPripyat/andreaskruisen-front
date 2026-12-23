import { UsersIcon } from 'lucide-react';
import { TeamCrest } from '@/components';
import { Button } from '@/components/ui';
import {
  MVP_RANK_LABELS,
  type MvpCandidate,
} from '@/features/season/mvp-election';
import { cn } from '@/lib';
import { MvpPlayerAvatar } from '@/shared/features/mvp-election';

type MvpNomineeCardProps = {
  candidate: MvpCandidate;
  // Posição no seu voto (0–2) ou -1.
  rank: number;
  isOwn: boolean;
  isLocked: boolean;
  onToggle: (candidate: MvpCandidate) => void;
};

export const MvpNomineeCard = ({
  candidate,
  rank,
  isOwn,
  isLocked,
  onToggle,
}: MvpNomineeCardProps) => {
  const isSelected = rank > -1;
  const stats = [
    { label: 'Gols', value: candidate.goals },
    { label: 'Assist.', value: candidate.assists },
    { label: 'Jogos', value: candidate.games },
  ];

  return (
    <Button
      variant={'unstyled'}
      type={'button'}
      aria-pressed={isSelected}
      aria-label={`${candidate.player.name}${isSelected ? `, ${MVP_RANK_LABELS[rank]} lugar` : ''}`}
      disabled={isOwn || isLocked}
      onClick={() => onToggle(candidate)}
      className={cn(
        'flex flex-col gap-4 rounded-2xl border bg-surface p-4.5 text-left transition-colors',
        isSelected
          ? 'border-accent bg-accent-surface/30 ring-3 ring-accent-surface'
          : 'hover:border-border-strong',
        isOwn && 'opacity-50',
      )}
    >
      <div className={'flex w-full items-center justify-between gap-2'}>
        <div className={'flex items-center gap-2.5'}>
          <MvpPlayerAvatar player={candidate.player} className={'size-11'} />
          <span
            className={
              'rounded-md bg-surface-raised px-2 py-0.5 font-semibold text-[11px] text-muted-foreground tracking-[0.06em]'
            }
          >
            {candidate.player.position}
          </span>
        </div>
        {isSelected && (
          <span
            className={
              'grid h-8 min-w-10 place-items-center rounded-full bg-accent px-2.5 font-display font-black text-accent-foreground text-lg'
            }
          >
            {MVP_RANK_LABELS[rank]}
          </span>
        )}
        {isOwn && (
          <span
            className={
              'rounded-full border border-border-strong px-2.5 py-1 text-muted-foreground text-xs'
            }
          >
            {'Seu elenco'}
          </span>
        )}
        {!isSelected && !isOwn && (
          <span
            aria-hidden={true}
            className={
              'size-8 rounded-full border border-border-strong border-dashed'
            }
          />
        )}
      </div>

      <div className={'flex flex-col gap-1.5'}>
        <span
          className={
            'font-display font-extrabold text-[26px] uppercase leading-none'
          }
        >
          {candidate.player.name}
        </span>
        <span
          className={
            'flex items-center gap-2 text-[13px] text-muted-foreground'
          }
        >
          <TeamCrest
            crestUrl={candidate.team.crestUrl}
            name={candidate.team.name}
            size={'xs'}
          />
          {candidate.team.name}
        </span>
        {candidate.nomineeSource === 'COACHES' && (
          <span
            className={
              'mt-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-info-surface px-2.5 py-0.5 font-semibold text-info text-xs'
            }
          >
            <UsersIcon aria-hidden={true} className={'size-3'} />
            {'Indicado pelos técnicos'}
          </span>
        )}
      </div>

      <dl className={'grid w-full grid-cols-4 gap-2 border-t pt-3.5'}>
        {stats.map((stat) => (
          <div key={stat.label} className={'flex flex-col-reverse gap-0.5'}>
            <dt className={'text-[11px] text-muted-foreground'}>
              {stat.label}
            </dt>
            <dd className={'font-mono font-semibold text-lg'}>{stat.value}</dd>
          </div>
        ))}
        <div className={'flex flex-col-reverse gap-0.5'}>
          <dt className={'text-[11px] text-muted-foreground'}>{'Índice'}</dt>
          <dd className={'font-mono font-semibold text-lg text-value'}>
            {candidate.indexScore}
          </dd>
        </div>
      </dl>
    </Button>
  );
};
