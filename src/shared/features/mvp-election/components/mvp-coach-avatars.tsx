import {
  hasCoachFinishedStage,
  type MvpElection,
} from '@/features/season/mvp-election';
import { cn, getInitials } from '@/lib';

type MvpCoachAvatarsProps = {
  election: MvpElection;
  className?: string;
};

// Quem já fez a parte da etapa atual: iniciais preenchidas pra quem terminou,
// tracejado pra quem falta.
export const MvpCoachAvatars = ({
  election,
  className,
}: MvpCoachAvatarsProps) => (
  <ul className={cn('flex', className)} aria-label={'Técnicos'}>
    {election.coaches.map((coach, index) => {
      const isDone = hasCoachFinishedStage(coach, election.stage);
      return (
        <li
          key={coach.user.id}
          title={`${coach.user.name} · ${isDone ? 'concluiu' : 'pendente'}`}
          className={cn(
            'grid size-7 place-items-center rounded-full border-2 font-semibold text-[11px]',
            index > 0 && '-ml-2',
            isDone
              ? 'border-surface bg-accent text-accent-foreground'
              : 'border-border-strong border-dashed bg-surface-raised text-muted-foreground',
          )}
        >
          {getInitials(coach.user.name)}
          <span className={'sr-only'}>
            {`${coach.user.name}: ${isDone ? 'concluiu' : 'pendente'}`}
          </span>
        </li>
      );
    })}
  </ul>
);
