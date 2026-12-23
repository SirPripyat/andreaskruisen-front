import { BottomSheet } from '@/apps/mobile/components';
import type { SheetHandle } from '@/components/ui';
import { ComparePickerContent } from './compare-picker-content';

export type ComparePickerPayload = {
  // Jogador a ser trocado; null adiciona numa vaga nova.
  replaceId: string | null;
};

type ComparePickerSheetProps = {
  // Abre com `handle.openWithPayload({ replaceId })`.
  handle: SheetHandle<ComparePickerPayload>;
  reference: { id: string; name: string } | null;
  comparedIds: string[];
  onAdd: (playerId: string) => void;
  onReplace: (currentId: string, nextId: string) => void;
  onRemove: (playerId: string) => void;
};

export const ComparePickerSheet = ({
  handle,
  reference,
  comparedIds,
  onAdd,
  onReplace,
  onRemove,
}: ComparePickerSheetProps) => (
  <BottomSheet handle={handle} size={'tall'}>
    {(payload) => {
      const replaceId = payload?.replaceId ?? null;

      return (
        <ComparePickerContent
          replaceId={replaceId}
          reference={reference}
          comparedIds={comparedIds}
          onSelect={(playerId) => {
            if (replaceId) onReplace(replaceId, playerId);
            else onAdd(playerId);
            handle.close();
          }}
          onRemove={(playerId) => {
            onRemove(playerId);
            handle.close();
          }}
        />
      );
    }}
  </BottomSheet>
);
