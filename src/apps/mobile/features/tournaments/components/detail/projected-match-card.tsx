import type { BracketSlotSide } from '@/features/season/tournaments';
import { ProjectedSide } from './projected-side';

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
