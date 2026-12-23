import { ChevronRightIcon } from 'lucide-react';
import { SectionTitle } from '@/apps/mobile/components';
import { Button, createSheetHandle } from '@/components/ui';
import {
  getMvpIndexNominees,
  type MvpCandidate,
} from '@/features/season/mvp-election';
import {
  type MvpIndexCalcPayload,
  MvpIndexCalcSheet,
} from './mvp-index-calc-sheet';

const calcHandle = createSheetHandle<MvpIndexCalcPayload>();

type MvpIndexListProps = {
  candidates: MvpCandidate[];
};

export const MvpIndexList = ({ candidates }: MvpIndexListProps) => {
  const rows = getMvpIndexNominees(candidates);

  return (
    <section className={'flex flex-col gap-2'}>
      <SectionTitle
        title={'Índice do torneio'}
        trailing={
          <span className={'text-muted-foreground text-xs'}>
            {'Máx. 2 por clube'}
          </span>
        }
      />
      <ol className={'flex flex-col'}>
        {rows.map((candidate, index) => {
          const slot = index + 1;
          return (
            <li key={candidate.id} className={'border-t'}>
              <Button
                variant={'unstyled'}
                type={'button'}
                aria-label={`${candidate.player.name}, índice ${candidate.indexScore}, ver cálculo`}
                onClick={() => calcHandle.openWithPayload({ candidate, slot })}
                className={
                  'flex min-h-15 w-full items-center gap-2.5 py-2 text-left'
                }
              >
                <span
                  className={
                    'w-4 font-display font-black text-lg text-muted-foreground'
                  }
                >
                  {candidate.indexRank}
                </span>
                <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
                  <span className={'truncate font-semibold'}>
                    {candidate.player.name}
                  </span>
                  <span className={'truncate text-muted-foreground text-xs'}>
                    {`${candidate.player.position} · `}
                    <span className={'text-success'}>{`Vaga ${slot}`}</span>
                  </span>
                </span>
                <span className={'font-mono font-semibold text-[17px]'}>
                  {candidate.indexScore}
                </span>
                <ChevronRightIcon
                  aria-hidden={true}
                  className={'size-4 text-muted-foreground'}
                />
              </Button>
            </li>
          );
        })}
      </ol>
      <MvpIndexCalcSheet handle={calcHandle} />
    </section>
  );
};
