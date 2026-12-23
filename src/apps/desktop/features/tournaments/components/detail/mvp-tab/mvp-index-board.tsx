import { SectionHeading } from '@/components';
import {
  getMvpIndexNominees,
  type MvpCandidate,
} from '@/features/season/mvp-election';
import { MvpCoachSlotRow } from './mvp-coach-slot-row';
import { MvpIndexRow } from './mvp-index-row';

type MvpIndexBoardProps = {
  candidates: MvpCandidate[];
};

export const MvpIndexBoard = ({ candidates }: MvpIndexBoardProps) => {
  const rows = getMvpIndexNominees(candidates);

  return (
    <section
      className={'flex flex-col gap-3 rounded-2xl border bg-surface p-6'}
    >
      <SectionHeading title={'Índice do torneio'} as={'h3'}>
        <span className={'text-[13px] text-muted-foreground'}>
          {'Máximo de 2 indicados por clube'}
        </span>
      </SectionHeading>

      <ol className={'flex flex-col'}>
        {rows.map((candidate, index) => (
          <MvpIndexRow
            key={candidate.id}
            candidate={candidate}
            slot={index + 1}
          />
        ))}
      </ol>

      <MvpCoachSlotRow slot={rows.length + 1} />
    </section>
  );
};
