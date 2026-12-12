import { TeamCrest } from '@/apps/mobile/components';
import type { BracketSlotSide } from '@/features/season/tournaments';

const ProjectedSide = ({ side }: { side: BracketSlotSide }) => (
  <div className={'flex items-center gap-2.5'}>
    {side.team ? (
      <TeamCrest crestUrl={side.team.crestUrl} className={'size-6.5'} />
    ) : (
      <span
        className={
          'size-6.5 shrink-0 rounded-full border border-border-strong border-dashed'
        }
      />
    )}
    <span
      className={
        side.team
          ? 'min-w-0 flex-1 truncate font-medium text-sm'
          : 'min-w-0 flex-1 truncate text-muted-foreground text-sm italic'
      }
    >
      {side.team?.name ?? side.label}
    </span>
  </div>
);

type ProjectedMatchCardProps = {
  home: BracketSlotSide;
  away: BracketSlotSide;
};

// Confronto de uma fase que ainda não foi gerada: tracejado, sem placar.
export const ProjectedMatchCard = ({ home, away }: ProjectedMatchCardProps) => (
  <article
    className={
      'flex flex-col gap-2 rounded-2xl border border-border-strong border-dashed px-3.5 py-3'
    }
  >
    <ProjectedSide side={home} />
    <ProjectedSide side={away} />
  </article>
);
