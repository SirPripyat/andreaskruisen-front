import { useState } from 'react';
import {
  buildLineupDepth,
  TeamLineupTabMobile,
  useLineupEditor,
} from '@/features/season/team-detail';
import { LineupDepthList } from './lineup-depth-list';
import { LineupOutOfFormationList } from './lineup-out-of-formation-list';
import { type LineupView, LineupViewToggle } from './lineup-view-toggle';

type ClubLineupTabProps = {
  managerId: string | null;
};

// Escalação no mobile: "Campo" é o editor de sempre (com o 1º reserva
// embaixo de cada titular) e "Profundidade" lista vaga a vaga quem entra.
export const ClubLineupTab = ({ managerId }: ClubLineupTabProps) => {
  const editor = useLineupEditor(managerId);
  const [view, setView] = useState<LineupView>('pitch');

  if (editor.isEmpty)
    return (
      <p className={'text-center text-muted-foreground text-sm'}>
        {'Escalação titular ainda não foi importada para esse time.'}
      </p>
    );

  const depth = buildLineupDepth(
    editor.starters,
    editor.bench,
    editor.formation,
  );
  const hasDepth = !editor.editMode && !editor.isBenchPending;
  const isDepthView = hasDepth && view === 'depth';

  return (
    <div className={'flex flex-col gap-4'}>
      {!editor.editMode && <LineupViewToggle view={view} onChange={setView} />}

      {isDepthView ? (
        <>
          <LineupDepthList slots={depth.slots} sectors={depth.sectors} />
          <LineupOutOfFormationList players={depth.outOfFormation} />
        </>
      ) : (
        <TeamLineupTabMobile
          starters={editor.starters}
          bench={editor.bench}
          isPending={editor.isPending}
          isBenchPending={editor.isBenchPending}
          formation={editor.formation}
          formationOptions={editor.formationOptions}
          xiAverage={editor.xiAverage}
          canEditLineup={editor.canEditLineup}
          editMode={editor.editMode}
          onToggleEditMode={editor.toggleEditMode}
          selectedId={editor.selectedId}
          onSelect={editor.handleSelect}
          allPlayers={editor.allPlayers}
          setStarter={editor.setStarter}
          swapStarter={editor.swapStarter}
          updateFormation={editor.updateFormation}
          depthSlots={hasDepth ? depth.slots : undefined}
        />
      )}
    </div>
  );
};
