import { PlusIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui';
import type { MatchTeamWithPlayers } from '@/features/season/tournaments';
import { cn, pluralize } from '@/lib';
import { GoalPlayerAvatar } from './goal-player-avatar';
import type { GoalSide } from './goal-side';

type GoalRowValue = { scorerId: string; assistId: string };

type TeamGoalsSectionProps = {
  side: GoalSide;
  team: MatchTeamWithPlayers;
  fieldIds: string[];
  rows: GoalRowValue[];
  readOnly: boolean;
  showErrors: boolean;
  onEdit: (index: number) => void;
  onRemove: (index: number) => void;
  onAdd: () => void;
};

export const TeamGoalsSection = ({
  side,
  team,
  fieldIds,
  rows,
  readOnly,
  showErrors,
  onEdit,
  onRemove,
  onAdd,
}: TeamGoalsSectionProps) => {
  const findPlayer = (id: string) =>
    team.players.find((player) => player.id === id);

  return (
    <section className={'overflow-hidden rounded-2xl border bg-card'}>
      <header
        className={
          'flex items-center justify-between gap-2 border-b px-3.5 py-2.5'
        }
      >
        <div className={'flex min-w-0 items-center gap-2'}>
          <span
            className={cn(
              'size-2.5 shrink-0 rounded-full',
              side === 'home' ? 'bg-accent' : 'bg-info',
            )}
          />
          <span className={'truncate font-semibold text-sm'}>{team.name}</span>
        </div>
        <span className={'shrink-0 font-mono text-muted-foreground text-xs'}>
          {`${fieldIds.length} ${pluralize(fieldIds.length, 'gol', 'gols')}`}
        </span>
      </header>

      {fieldIds.length === 0 && readOnly && (
        <p className={'px-3.5 py-3 text-muted-foreground text-sm italic'}>
          {'Nenhum gol registrado'}
        </p>
      )}

      <ul className={'divide-y divide-border'}>
        {fieldIds.map((fieldId, index) => {
          const row = rows[index];
          const scorer = row?.scorerId ? findPlayer(row.scorerId) : undefined;
          const assist = row?.assistId ? findPlayer(row.assistId) : undefined;
          const hasError = showErrors && !scorer;

          return (
            <li
              key={fieldId}
              className={cn(
                'flex items-center gap-0.5 py-0.5 pr-0.5 pl-3',
                hasError && 'bg-accent-surface',
              )}
            >
              <span
                className={
                  'w-6 shrink-0 font-mono font-semibold text-muted-foreground text-xs'
                }
              >
                {`${index + 1}º`}
              </span>

              <Button
                variant={'unstyled'}
                type={'button'}
                disabled={readOnly}
                onClick={() => onEdit(index)}
                className={
                  'flex min-h-14 min-w-0 flex-1 items-center gap-2.5 rounded-lg px-1 py-1.5 text-left active:bg-muted/60 disabled:active:bg-transparent'
                }
              >
                {scorer ? (
                  <>
                    <GoalPlayerAvatar player={scorer} side={side} />
                    <span className={'flex min-w-0 flex-col'}>
                      <span className={'truncate font-semibold text-[15px]'}>
                        {scorer.name}
                      </span>
                      <span
                        className={'truncate text-muted-foreground text-xs'}
                      >
                        {assist
                          ? `Assistência: ${assist.name}`
                          : 'Sem assistência'}
                      </span>
                    </span>
                  </>
                ) : (
                  <>
                    <span
                      className={cn(
                        'flex size-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-dashed font-mono text-sm',
                        hasError
                          ? 'border-accent text-accent'
                          : 'border-border-strong text-muted-foreground',
                      )}
                    >
                      {'?'}
                    </span>
                    <span
                      className={cn(
                        'text-sm',
                        hasError
                          ? 'font-semibold text-accent-hover'
                          : 'font-medium text-muted-foreground',
                      )}
                    >
                      {hasError
                        ? 'Falta escolher quem marcou'
                        : 'Toque para escolher quem marcou'}
                    </span>
                  </>
                )}
              </Button>

              {!readOnly && (
                <Button
                  variant={'unstyled'}
                  type={'button'}
                  aria-label={`Remover gol ${index + 1} do ${team.name}`}
                  onClick={() => onRemove(index)}
                  className={
                    'flex size-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground active:bg-muted'
                  }
                >
                  <XIcon className={'size-4'} />
                </Button>
              )}
            </li>
          );
        })}
      </ul>

      {!readOnly && (
        <Button
          variant={'unstyled'}
          type={'button'}
          onClick={onAdd}
          className={cn(
            'flex min-h-12 w-full items-center justify-center gap-1.5 font-semibold text-accent text-sm active:bg-muted/60',
            fieldIds.length > 0 && 'border-t',
          )}
        >
          <PlusIcon className={'size-4'} />
          {'Adicionar gol'}
        </Button>
      )}
    </section>
  );
};
