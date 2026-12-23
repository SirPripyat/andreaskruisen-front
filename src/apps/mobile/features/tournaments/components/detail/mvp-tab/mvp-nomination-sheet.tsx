import { BottomSheet } from '@/apps/mobile/components';
import type { SheetHandle } from '@/components/ui';
import type { MvpElection } from '@/features/season/mvp-election';
import { MvpNominationContent } from './mvp-nomination-content';

type MvpNominationSheetProps = {
  // Abre com `handle.openWithPayload(election)`.
  handle: SheetHandle<MvpElection>;
};

export const MvpNominationSheet = ({ handle }: MvpNominationSheetProps) => (
  <BottomSheet handle={handle} size={'tall'}>
    {(election) =>
      election && (
        <MvpNominationContent
          election={election}
          onClose={() => handle.close()}
        />
      )
    }
  </BottomSheet>
);
