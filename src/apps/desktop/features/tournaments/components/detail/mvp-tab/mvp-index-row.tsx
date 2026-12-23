import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge, TeamCrest } from '@/components';
import { Button } from '@/components/ui';
import {
  getMvpIndexParts,
  type MvpCandidate,
} from '@/features/season/mvp-election';
import { cn } from '@/lib';
import { MvpPlayerAvatar } from '@/shared/features/mvp-election';

type MvpIndexRowProps = {
  candidate: MvpCandidate;
  // Vaga 1–5.
  slot: number;
};

export const MvpIndexRow = ({ candidate, slot }: MvpIndexRowProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const parts = getMvpIndexParts(candidate);

  return (
    <li className={'flex flex-col gap-3 border-t py-3'}>
      <div className={'flex items-center gap-3.5'}>
        <span
          className={
            'w-6 font-display font-black text-muted-foreground text-xl'
          }
        >
          {candidate.indexRank}
        </span>
        <MvpPlayerAvatar player={candidate.player} />
        <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
          <span className={'truncate font-semibold'}>
            {candidate.player.name}
          </span>
          <span
            className={
              'flex items-center gap-1.5 text-muted-foreground text-xs'
            }
          >
            <TeamCrest
              crestUrl={candidate.team.crestUrl}
              name={candidate.team.name}
              size={'xs'}
            />
            {`${candidate.team.name} · ${candidate.player.position}`}
          </span>
        </span>
        <StatusBadge tone={'success'}>{`Vaga ${slot}`}</StatusBadge>
        <span
          className={
            'w-11 text-right font-mono font-semibold text-xl tabular-nums'
          }
        >
          {candidate.indexScore}
        </span>
        <Button
          type={'button'}
          variant={'outline'}
          size={'icon-lg'}
          aria-expanded={isOpen}
          aria-label={`${isOpen ? 'Ocultar' : 'Ver'} cálculo de ${candidate.player.name}`}
          onClick={() => setIsOpen((open) => !open)}
          disabled={parts.length === 0}
        >
          <ChevronDownIcon
            aria-hidden={true}
            className={cn('transition-transform', isOpen && 'rotate-180')}
          />
        </Button>
      </div>

      {isOpen && (
        <ul className={'ml-[90px] flex flex-wrap gap-2'}>
          {parts.map((part) => (
            <li
              key={part.label}
              className={
                'inline-flex items-center gap-2.5 rounded-[10px] bg-surface-raised px-3 py-1.5 text-[13px]'
              }
            >
              <span className={'text-muted-foreground'}>{part.label}</span>
              <span className={'font-mono font-semibold'}>{part.points}</span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};
