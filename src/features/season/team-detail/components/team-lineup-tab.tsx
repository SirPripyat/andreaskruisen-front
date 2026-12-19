import { useLineupEditor } from '../hooks/use-lineup-editor';
import { TeamLineupTabMobile } from './team-lineup-tab-mobile';

type TeamLineupTabProps = {
  managerId: string | null;
};

// Escalação no mobile. O desktop tem a própria apresentação
// (apps/desktop/features/clubs), sobre o mesmo useLineupEditor.
export const TeamLineupTab = ({ managerId }: TeamLineupTabProps) => {
  const editor = useLineupEditor(managerId);

  if (editor.isEmpty)
    return (
      <p className={'text-center text-muted-foreground text-sm'}>
        Escalação titular ainda não foi importada para esse time.
      </p>
    );

  return (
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
    />
  );
};
