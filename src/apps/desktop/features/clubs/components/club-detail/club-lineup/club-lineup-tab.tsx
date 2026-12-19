import { DndContext, DragOverlay } from '@dnd-kit/core';
import { PencilIcon, SquareCheckIcon } from 'lucide-react';
import { Button, SelectOptions } from '@/components/ui';
import {
  type Formation,
  getFormationLabel,
  getOverallAtPosition,
} from '@/features/season/squads';
import {
  TeamLineupBench,
  useLineupEditor,
} from '@/features/season/team-detail';
import { cn, getOverallRatingClassName } from '@/lib';
import { EMPTY_CLASS } from '../club-detail-constants';
import { LineupPitch } from './lineup-pitch';
import { LineupPlayerFace } from './lineup-player-face';
import { LineupSelectedPlayer } from './lineup-selected-player';
import { LineupStrengthCard } from './lineup-strength-card';

type ClubLineupTabProps = {
  managerId: string | null;
};

export const ClubLineupTab = ({ managerId }: ClubLineupTabProps) => {
  const {
    formation,
    isPending,
    isEmpty,
    starters,
    bench,
    isBenchPending,
    xiAverage,
    canEditLineup,
    editMode,
    toggleEditMode,
    selectedId,
    selectedPlayer,
    handleSelect,
    sensors,
    handleDragStart,
    handleDragEnd,
    handleDragCancel,
    activePlayer,
    formationOptions,
    changeFormation,
  } = useLineupEditor(managerId);

  if (isEmpty)
    return (
      <p className={EMPTY_CLASS}>
        {'Escalação titular ainda não foi importada para esse time.'}
      </p>
    );

  const xi = xiAverage === null ? null : Math.round(xiAverage);

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className={'flex flex-col gap-6'}>
        <div className={'flex flex-wrap items-center gap-3'}>
          {editMode && formation ? (
            <SelectOptions
              value={formation}
              onValueChange={(value) => changeFormation(value as Formation)}
              options={formationOptions}
              triggerClassName={'h-8 w-auto rounded-full font-mono text-xs'}
            />
          ) : (
            <span
              className={
                'inline-flex h-8 items-center rounded-full bg-accent px-3 font-mono font-semibold text-[13px] text-accent-foreground'
              }
            >
              {getFormationLabel(formation)}
            </span>
          )}

          {xi !== null && (
            <span
              className={
                'inline-flex items-center gap-2 text-[13px] text-muted-foreground'
              }
            >
              {'Força média do XI'}
              <span
                className={cn(
                  'inline-grid h-6.5 place-items-center rounded-[7px] px-2 font-display font-extrabold text-base tabular-nums',
                  getOverallRatingClassName(xi),
                )}
              >
                {xi}
              </span>
            </span>
          )}

          <span className={'flex-1'} />

          <span className={'text-[13px] text-muted-foreground'}>
            {editMode
              ? 'Arraste um jogador pra outro lugar do campo (ou pro banco)'
              : 'Clique num jogador para ver os detalhes'}
          </span>

          {canEditLineup && (
            <Button
              variant={'unstyled'}
              type={'button'}
              onClick={toggleEditMode}
              className={cn(
                'inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 font-semibold text-sm transition-[background-color,transform] active:scale-95',
                editMode
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border-strong hover:bg-muted',
              )}
            >
              {editMode ? (
                <SquareCheckIcon className={'size-4'} />
              ) : (
                <PencilIcon className={'size-4'} />
              )}
              {editMode ? 'Concluir edição' : 'Editar escalação'}
            </Button>
          )}
        </div>

        <div className={'flex flex-wrap items-start gap-6'}>
          <div className={'min-w-0 flex-[3_1_520px]'}>
            <LineupPitch
              starters={starters}
              formation={formation}
              isPending={isPending}
              editable={editMode}
              selectedId={selectedId}
              onSelect={handleSelect}
            />
          </div>

          <aside className={'flex min-w-0 flex-[2_1_340px] flex-col gap-5'}>
            {!editMode && <LineupSelectedPlayer player={selectedPlayer} />}
            <LineupStrengthCard starters={starters} />
            {/* O banco só aparece editando: é de onde se arrasta quem entra. */}
            {editMode && (
              <div className={'max-h-[30rem] overflow-y-auto'}>
                <TeamLineupBench
                  bench={bench}
                  isPending={isBenchPending}
                  editable={editMode}
                  selectedId={selectedId}
                  onSelect={handleSelect}
                />
              </div>
            )}
          </aside>
        </div>
      </div>

      <DragOverlay>
        {activePlayer && (
          <span className={'flex w-28 flex-col items-center gap-1.5'}>
            <LineupPlayerFace
              name={activePlayer.name}
              photoUrl={activePlayer.photoUrl}
              overall={Math.round(
                getOverallAtPosition(activePlayer, activePlayer.position),
              )}
              ringClassName={'border-accent'}
            />
            <span
              className={
                'max-w-full truncate rounded-md bg-background/85 px-2 py-0.5 font-semibold text-xs'
              }
            >
              {activePlayer.name}
            </span>
          </span>
        )}
      </DragOverlay>
    </DndContext>
  );
};
