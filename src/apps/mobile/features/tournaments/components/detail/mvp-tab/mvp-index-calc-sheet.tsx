import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetHeader,
} from '@/apps/mobile/components';
import { StatusBadge, TeamCrest } from '@/components';
import type { SheetHandle } from '@/components/ui';
import {
  getMvpIndexParts,
  type MvpCandidate,
} from '@/features/season/mvp-election';
import { MvpPlayerAvatar } from '@/shared/features/mvp-election';

export type MvpIndexCalcPayload = {
  candidate: MvpCandidate;
  slot: number | undefined;
};

type MvpIndexCalcSheetProps = {
  // Abre com `handle.openWithPayload({ candidate, slot })`.
  handle: SheetHandle<MvpIndexCalcPayload>;
};

export const MvpIndexCalcSheet = ({ handle }: MvpIndexCalcSheetProps) => (
  <BottomSheet handle={handle}>
    {(payload) =>
      payload && (
        <>
          <BottomSheetHeader title={'Cálculo do índice'} />
          <BottomSheetBody className={'flex flex-col gap-4 pb-6'}>
            <div className={'flex items-center gap-3'}>
              <MvpPlayerAvatar
                player={payload.candidate.player}
                className={'size-12'}
              />
              <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
                <span
                  className={
                    'truncate font-display font-extrabold text-2xl uppercase leading-none'
                  }
                >
                  {payload.candidate.player.name}
                </span>
                <span
                  className={
                    'flex items-center gap-1.5 text-muted-foreground text-xs'
                  }
                >
                  <TeamCrest
                    crestUrl={payload.candidate.team.crestUrl}
                    name={payload.candidate.team.name}
                    size={'xs'}
                  />
                  {`${payload.candidate.team.name} · ${payload.candidate.player.position}`}
                </span>
              </span>
            </div>

            <ul className={'flex flex-col'}>
              {getMvpIndexParts(payload.candidate).map((part) => (
                <li
                  key={part.label}
                  className={'flex justify-between gap-3 border-t py-2.5'}
                >
                  <span className={'text-muted-foreground'}>{part.label}</span>
                  <span className={'font-mono font-semibold'}>
                    {part.points}
                  </span>
                </li>
              ))}
              <li
                className={
                  'flex justify-between gap-3 border-border-strong border-t pt-3'
                }
              >
                <span className={'font-semibold'}>{'Índice'}</span>
                <span className={'font-mono font-semibold text-lg'}>
                  {payload.candidate.indexScore}
                </span>
              </li>
            </ul>

            <StatusBadge tone={payload.slot ? 'success' : 'muted'}>
              {payload.slot ? `Vaga ${payload.slot}` : 'Limite de 2 por clube'}
            </StatusBadge>
          </BottomSheetBody>
        </>
      )
    }
  </BottomSheet>
);
