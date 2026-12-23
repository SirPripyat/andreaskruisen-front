import { PageHeader } from '@/components';
import {
  Button,
  Skeleton,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
} from '@/components/ui';
import type { PlayerCompareTab } from '@/features/season/players';
import {
  CompareAddSlot,
  CompareMainAttributesCard,
  ComparePlayerCard,
  CompareRadarCard,
  CompareTable,
} from './components';
import { useDesktopPlayerCompareScreen } from './hooks';
import { EMPTY_CLASS, KICKER_CLASS } from './utils';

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
    removePlayer,
    clear,
    reference,
    swappingId,
    startSwap,
    cancelSwap,
    swapPlayer,
    countLabel,
  } = useDesktopPlayerCompareScreen();

  return (
    <>
      <PageHeader
        title={'Comparar jogadores'}
        actions={
          <div className={'flex items-center gap-3'}>
            <span className={KICKER_CLASS}>{countLabel}</span>
            {playerIds.length > 0 && (
              <Button variant={'outline'} type={'button'} onClick={clear}>
                {'Limpar comparação'}
              </Button>
            )}
          </div>
        }
      />

      <section
        aria-label={'Jogadores comparados'}
        className={'grid grid-cols-3 gap-4'}
      >
        {players.map((player, index) =>
          swappingId === player.id ? (
            <CompareAddSlot
              key={player.id}
              index={index}
              reference={reference}
              comparedIds={playerIds}
              onSelect={swapPlayer}
              onCancel={cancelSwap}
            />
          ) : (
            <ComparePlayerCard
              key={player.id}
              player={player}
              index={index}
              leads={comparison.leads[index]}
              totalAttributes={comparison.totalAttributes}
              onSwap={() => startSwap(player.id)}
              onRemove={() => removePlayer(player.id)}
            />
          ),
        )}
        {Array.from({ length: pendingCount }, (_, index) => (
          <Skeleton
            // biome-ignore lint/suspicious/noArrayIndexKey: placeholders sem identidade
            key={index}
            className={'h-66 rounded-2xl'}
          />
        ))}
        {canAdd && (
          <CompareAddSlot
            index={playerIds.length}
            reference={reference}
            comparedIds={playerIds}
            onSelect={addPlayer}
          />
        )}
      </section>

      {players.length > 0 && (
        <Tabs
          value={tab}
          onValueChange={(value) => setTab(value as PlayerCompareTab)}
          className={'contents'}
        >
          <TabsList variant={'chips'} aria-label={'Seções da comparação'}>
            <TabsTab value={'attributes'}>{'Atributos'}</TabsTab>
            <TabsTab value={'positions'}>{'Posições'}</TabsTab>
          </TabsList>

          <TabsPanel value={'attributes'} className={'flex flex-col gap-6'}>
            <section
              aria-label={'Visão geral'}
              className={
                comparison.radar
                  ? 'grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-4'
                  : 'grid'
              }
            >
              {comparison.radar && (
                <CompareRadarCard series={comparison.radar} />
              )}
              <CompareMainAttributesCard categories={comparison.categories} />
            </section>

            <section
              aria-label={'Atributos detalhados'}
              className={'flex flex-col gap-3.5'}
            >
              <div className={'flex items-baseline justify-between gap-4'}>
                <h2
                  className={
                    'font-display font-extrabold text-[28px] uppercase leading-none'
                  }
                >
                  {'Atributos detalhados'}
                </h2>
                {players.length > 1 && (
                  <span className={'text-[13px] text-muted-foreground'}>
                    {'Melhor valor de cada linha em destaque'}
                  </span>
                )}
              </div>
              <div className={'grid grid-cols-2 items-start gap-4'}>
                {comparison.categories.map((category) => (
                  <CompareTable
                    key={category.key}
                    title={category.label}
                    playerCount={players.length}
                    averages={category.averages}
                    rows={category.rows}
                  />
                ))}
              </div>
            </section>
          </TabsPanel>

          <TabsPanel value={'positions'}>
            {comparison.positions.length === 0 ? (
              <p className={EMPTY_CLASS}>
                {'Nenhuma avaliação por posição registrada.'}
              </p>
            ) : (
              <CompareTable
                title={'Posição'}
                playerCount={players.length}
                rows={comparison.positions}
              />
            )}
          </TabsPanel>
        </Tabs>
      )}
    </>
  );
};
