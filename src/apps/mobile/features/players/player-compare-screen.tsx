import {
  Button,
  createSheetHandle,
  Skeleton,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
} from '@/components/ui';
import type { PlayerCompareTab } from '@/features/season/players';
import { usePlayerCompareScreen } from '@/shared/features/players';
import {
  CompareEmptySlot,
  type ComparePickerPayload,
  ComparePickerSheet,
  ComparePlayerSlot,
  CompareRadarCard,
  CompareTable,
} from './components';

const pickerHandle = createSheetHandle<ComparePickerPayload>();

export const PlayerCompareScreen = () => {
  const {
    playerIds,
    players,
    comparison,
    pendingCount,
    canAdd,
    tab,
    setTab,
    addPlayer,
    replacePlayer,
    removePlayer,
    clear,
  } = usePlayerCompareScreen();

  const reference = players[0]
    ? { id: players[0].id, name: players[0].name }
    : null;

  return (
    <div className={'flex flex-col gap-4'}>
      <section aria-label={'Jogadores comparados'} className={'flex flex-col'}>
        {playerIds.length > 0 && (
          <Button
            variant={'ghost'}
            type={'button'}
            onClick={clear}
            className={'self-end text-muted-foreground'}
          >
            {'Limpar'}
          </Button>
        )}
        <div className={'grid grid-cols-3 gap-1'}>
          {players.map((player, index) => (
            <ComparePlayerSlot
              key={player.id}
              player={player}
              index={index}
              onPress={() =>
                pickerHandle.openWithPayload({ replaceId: player.id })
              }
            />
          ))}
          {Array.from({ length: pendingCount }, (_, index) => (
            <Skeleton
              // biome-ignore lint/suspicious/noArrayIndexKey: placeholders sem identidade
              key={index}
              className={'h-28 rounded-2xl'}
            />
          ))}
          {canAdd && (
            <CompareEmptySlot
              index={playerIds.length}
              onPress={() => pickerHandle.openWithPayload({ replaceId: null })}
            />
          )}
        </div>
      </section>

      {players.length > 0 && (
        <Tabs
          value={tab}
          onValueChange={(value) => setTab(value as PlayerCompareTab)}
          className={'w-full gap-3'}
        >
          <TabsList variant={'chips'} aria-label={'Seções da comparação'}>
            <TabsTab value={'attributes'}>{'Atributos'}</TabsTab>
            <TabsTab value={'positions'}>{'Posições'}</TabsTab>
          </TabsList>

          <TabsPanel value={'attributes'} className={'flex flex-col gap-3'}>
            {comparison.radar && (
              <CompareRadarCard
                series={comparison.radar}
                names={players.map(({ name }) => name)}
              />
            )}
            <CompareTable
              title={'Geral'}
              playerCount={players.length}
              rows={comparison.general}
              suffix={'★'}
            />
            {comparison.categories.map((category) => (
              <CompareTable
                key={category.key}
                title={category.label}
                playerCount={players.length}
                averages={category.averages}
                rows={category.rows}
              />
            ))}
          </TabsPanel>

          <TabsPanel value={'positions'} className={'flex flex-col gap-2'}>
            {comparison.positions.length === 0 ? (
              <p className={'py-6 text-center text-muted-foreground text-sm'}>
                {'Nenhuma avaliação por posição registrada.'}
              </p>
            ) : (
              <>
                <CompareTable
                  title={'Posição'}
                  playerCount={players.length}
                  rows={comparison.positions}
                />
                <p className={'text-muted-foreground text-xs'}>
                  {'Sublinhado: posição natural do jogador.'}
                </p>
              </>
            )}
          </TabsPanel>
        </Tabs>
      )}

      <ComparePickerSheet
        handle={pickerHandle}
        reference={reference}
        comparedIds={playerIds}
        onAdd={addPlayer}
        onReplace={replacePlayer}
        onRemove={removePlayer}
      />
    </div>
  );
};
