import { DndContext, DragOverlay } from '@dnd-kit/core';
import { PencilIcon, SquareCheckIcon } from 'lucide-react';
import { useState } from 'react';
import { Button, SelectOptions } from '@/components/ui';
import {
  type Formation,
  getFormationLabel,
  getOverallAtPosition,
} from '@/features/season/squads';
import {
  buildLineupDepth,
  TeamLineupBench,
  useLineupEditor,
} from '@/features/season/team-detail';
import { cn, getOverallRatingClassName } from '@/lib';
import { EMPTY_CLASS } from '../club-detail-constants';
import { LineupDepthLegend } from './lineup-depth-legend';
import { LineupDepthTable } from './lineup-depth-table';
import { LineupOutOfFormationCard } from './lineup-out-of-formation-card';
import { LineupPitch } from './lineup-pitch';
import { LineupPlayerFace } from './lineup-player-face';
import { LineupReservesToggle } from './lineup-reserves-toggle';
import { LineupSlotDepthCard } from './lineup-slot-depth-card';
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
    handleSelect,
    sensors,
    handleDragStart,
    handleDragEnd,
    handleDragCancel,
    activePlayer,
    formationOptions,
    changeFormation,
  } = useLineupEditor(managerId);
  const [showReserves, setShowReserves] = useState(true);

  if (isEmpty)
    return (
      <p className={EMPTY_CLASS}>
        {'Escalação titular ainda não foi importada para esse time.'}
      </p>
    );

  const xi = xiAverage === null ? null : Math.round(xiAverage);
  const depth = buildLineupDepth(starters, bench, formation);
  const reserveAverage =
    depth.reserveAverage === null ? null : Math.round(depth.reserveAverage);
  // Editando, o banco aparece ao lado pra arrastar — os reservas no campo
  // só poluiriam os alvos de drop.
  const isShowingReserves = showReserves && !editMode && !isBenchPending;
  const selectedSlot = depth.slots.find(
    (slot) => !!slot.player && slot.player.id === selectedId,
  );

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

          {!editMode && reserveAverage !== null && (
            <span
              className={
                'inline-flex items-center gap-2 text-[13px] text-muted-foreground'
              }
            >
              {'Média dos 1ºs reservas'}
              <span
                className={cn(
                  'inline-grid h-6.5 place-items-center rounded-[7px] px-2 font-display font-extrabold text-base tabular-nums',
                  getOverallRatingClassName(reserveAverage),
                )}
              >
                {reserveAverage}
              </span>
            </span>
          )}

          <span className={'flex-1'} />

          {editMode ? (
            <span className={'text-[13px] text-muted-foreground'}>
              {'Arraste um jogador pra outro lugar do campo (ou pro banco)'}
            </span>
          ) : (
            <LineupReservesToggle
              showReserves={showReserves}
              onChange={setShowReserves}
            />
          )}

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
          <div className={'flex min-w-0 flex-[3_1_520px] flex-col gap-3'}>
            <LineupPitch
              slots={depth.slots}
              isPending={isPending}
              editable={editMode}
              showReserves={isShowingReserves}
              selectedId={selectedId}
              onSelect={handleSelect}
            />
            {isShowingReserves && <LineupDepthLegend />}
          </div>

          <aside className={'flex min-w-0 flex-[2_1_340px] flex-col gap-5'}>
            {!editMode && <LineupSlotDepthCard slot={selectedSlot} />}
            <LineupStrengthCard sectors={depth.sectors} />
            {!editMode && (
              <LineupOutOfFormationCard
                players={depth.outOfFormation}
                formation={formation}
              />
            )}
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

        {!editMode && !isBenchPending && (
          <LineupDepthTable slots={depth.slots} />
        )}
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
