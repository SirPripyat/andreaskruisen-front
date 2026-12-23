import { ChevronRightIcon } from 'lucide-react';
import { SectionTitle } from '@/apps/mobile/components';
import { Button, createSheetHandle } from '@/components/ui';
import {
  getMvpIndexRows,
  getMvpIndexSlots,
  type MvpCandidate,
} from '@/features/season/mvp-election';
import { cn } from '@/lib';
import {
  type MvpIndexCalcPayload,
  MvpIndexCalcSheet,
} from './mvp-index-calc-sheet';

const calcHandle = createSheetHandle<MvpIndexCalcPayload>();

type MvpIndexListProps = {
  candidates: MvpCandidate[];
};

export const MvpIndexList = ({ candidates }: MvpIndexListProps) => {
  const rows = getMvpIndexRows(candidates);
  const slots = getMvpIndexSlots(candidates);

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
        {rows.map((candidate) => {
          const slot = slots.get(candidate.id);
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
                  <span
                    className={cn(
                      'truncate font-semibold',
                      !slot && 'text-muted-foreground',
                    )}
                  >
                    {candidate.player.name}
                  </span>
                  <span className={'truncate text-muted-foreground text-xs'}>
                    {`${candidate.player.position} · `}
                    <span className={slot ? 'text-success' : undefined}>
                      {slot ? `Vaga ${slot}` : 'Limite de 2 por clube'}
                    </span>
                  </span>
                </span>
                <span
                  className={cn(
                    'font-mono font-semibold text-[17px]',
                    !slot && 'text-muted-foreground',
                  )}
                >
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
