import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetHeader,
} from '@/apps/mobile/components';
import type { SheetHandle } from '@/components/ui';
import {
  getShortPlayerName,
  MVP_RANK_LABELS,
  type MvpCandidate,
  type MvpResult,
} from '@/features/season/mvp-election';
import { cn, getInitials } from '@/lib';

export type MvpBallotsPayload = {
  result: MvpResult;
  candidatesById: Map<string, MvpCandidate>;
};

type MvpBallotsSheetProps = {
  // Abre com `handle.openWithPayload({ result, candidatesById })`.
  handle: SheetHandle<MvpBallotsPayload>;
};

export const MvpBallotsSheet = ({ handle }: MvpBallotsSheetProps) => (
  <BottomSheet handle={handle}>
    {(payload) =>
      payload && (
        <>
          <BottomSheetHeader title={'Como cada técnico votou'} />
          <BottomSheetBody className={'pb-6'}>
            <ul className={'flex flex-col'}>
              {payload.result.ballots.map((ballot) => (
                <li
                  key={ballot.user.id}
                  className={
                    'flex items-center gap-3 border-t py-3 first:border-t-0'
                  }
                >
                  <span
                    className={
                      'grid size-8 shrink-0 place-items-center rounded-full bg-surface-raised font-semibold text-[11px]'
                    }
                  >
                    {getInitials(ballot.user.name)}
                  </span>
                  <div className={'flex min-w-0 flex-1 flex-col gap-1'}>
                    <span className={'font-semibold'}>{ballot.user.name}</span>
                    <span
                      className={
                        'flex flex-wrap gap-x-2.5 gap-y-0.5 text-muted-foreground text-xs'
                      }
                    >
                      {ballot.candidateIds.map((candidateId, index) => (
                        <span key={candidateId}>
                          <strong
                            className={cn(
                              'font-semibold',
                              index === 0 ? 'text-value' : 'text-foreground',
                            )}
                          >
                            {MVP_RANK_LABELS[index]}
                          </strong>{' '}
                          {getShortPlayerName(
                            payload.candidatesById.get(candidateId)?.player
                              .name ?? '—',
                          )}
                        </span>
                      ))}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </BottomSheetBody>
        </>
      )
    }
  </BottomSheet>
);
