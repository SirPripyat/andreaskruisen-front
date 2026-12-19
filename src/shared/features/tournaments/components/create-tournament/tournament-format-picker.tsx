import { CircleAlertIcon } from 'lucide-react';
import { Button } from '@/components/ui';
import {
  TEAM_COUNT_RULES,
  TOURNAMENT_FORMAT_LABELS,
  TOURNAMENT_FORMATS,
  type TournamentFormat,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { TOURNAMENT_FORMAT_ICONS } from '../tournament-format-icon';

const FORMAT_DESCRIPTIONS: Record<TournamentFormat, string> = {
  LEAGUE: 'Todos jogam entre si num turno único — o líder da tabela vence.',
  KNOCKOUT: 'Eliminação direta a cada rodada, sem segunda chance.',
  GROUP_STAGE_KNOCKOUT: 'Classificação em grupos seguida de eliminatórias.',
  CHAMPIONS: 'Fase de liga com 4 potes, playoff e mata-mata em jogo único.',
};

const NEW_FORMATS: ReadonlySet<TournamentFormat> = new Set(['CHAMPIONS']);

// GROUP_STAGE_KNOCKOUT não tem lista fixa de maxTeams — a quantidade de
// times é calculada a partir de "times por grupo" × "quantidade de grupos"
// (ver GroupStageConfigFields), por isso o card mostra um texto fixo aqui.
const formatFooter = (format: TournamentFormat) => {
  if (format === 'GROUP_STAGE_KNOCKOUT') return 'Configurável';
  const rule = TEAM_COUNT_RULES[format];
  if (rule.allowed.length === 1) return `${rule.allowed[0]} times · fixo`;
  return `${rule.allowed[0]}–${rule.allowed[rule.allowed.length - 1]} times`;
};

export const TournamentFormatPicker = ({
  format,
  onFormatChange,
  maxTeams,
  onMaxTeamsChange,
  error,
}: {
  format: TournamentFormat;
  onFormatChange: (format: TournamentFormat) => void;
  maxTeams: string;
  onMaxTeamsChange: (value: string) => void;
  error?: string;
}) => {
  // GROUP_STAGE_KNOCKOUT calcula maxTeams a partir dos grupos e CHAMPIONS
  // é fixo em 24 (setado ao escolher o formato, ver FormatStep) — nenhum
  // dos dois tem escolha de quantidade aqui.
  const hasTeamCountChoice =
    format !== 'GROUP_STAGE_KNOCKOUT' && format !== 'CHAMPIONS';

  return (
    <div className={'@container flex flex-col gap-3'}>
      {/* Mobile: lista de linhas; a partir de @2xl: 4 cards lado a lado. */}
      <div
        className={'grid grid-cols-1 gap-2 @md:grid-cols-2 @2xl:grid-cols-4'}
      >
        {TOURNAMENT_FORMATS.map((item) => {
          const Icon = TOURNAMENT_FORMAT_ICONS[item];
          const selected = item === format;
          const isNew = NEW_FORMATS.has(item);

          return (
            <Button
              variant={'unstyled'}
              key={item}
              type={'button'}
              aria-pressed={selected}
              onClick={() => onFormatChange(item)}
              className={cn(
                'relative flex min-h-14 items-center gap-3 rounded-xl border p-2.5 text-left transition-colors @2xl:min-h-26 @2xl:flex-col @2xl:items-start @2xl:gap-2 @2xl:p-3',
                selected
                  ? 'border-accent bg-accent-surface'
                  : 'border-border hover:border-border-strong',
              )}
            >
              <span
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-md bg-background text-muted-foreground @2xl:size-7',
                  selected && 'bg-accent text-accent-foreground',
                )}
              >
                <Icon className={'size-4'} />
              </span>
              <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
                <span className={'font-semibold text-sm leading-tight'}>
                  {TOURNAMENT_FORMAT_LABELS[item]}
                </span>
                <span
                  className={cn(
                    'font-mono text-[11px] text-muted-foreground @2xl:mt-auto',
                    selected && 'text-accent-hover',
                  )}
                >
                  {formatFooter(item)}
                </span>
              </span>
              {isNew && (
                <span
                  className={
                    'shrink-0 rounded-full bg-surface px-1.5 py-0.5 font-bold text-[10px] text-accent-hover uppercase tracking-wide @2xl:absolute @2xl:top-3 @2xl:right-3'
                  }
                >
                  {'Novo'}
                </span>
              )}
              {/* Indicador de rádio só no layout em lista (mobile). */}
              <span
                aria-hidden={'true'}
                className={cn(
                  'size-5 shrink-0 rounded-full bg-surface @2xl:hidden',
                  selected
                    ? 'border-[6px] border-accent'
                    : 'border-[1.5px] border-border-strong',
                )}
              />
            </Button>
          );
        })}
      </div>

      <p className={'text-muted-foreground text-sm'}>
        {FORMAT_DESCRIPTIONS[format]}
      </p>

      {hasTeamCountChoice && (
        <div className={'flex flex-wrap items-center gap-2'}>
          {TEAM_COUNT_RULES[format].allowed.map((count) => {
            const selected = maxTeams === String(count);
            return (
              <Button
                variant={'unstyled'}
                key={count}
                type={'button'}
                aria-pressed={selected}
                onClick={() => onMaxTeamsChange(String(count))}
                className={cn(
                  'flex h-8 min-w-10 items-center justify-center rounded-md border px-2.5 font-mono font-semibold text-sm transition-colors',
                  selected
                    ? 'border-accent bg-accent text-accent-foreground'
                    : 'border-border-strong hover:border-accent',
                )}
              >
                {count}
              </Button>
            );
          })}
        </div>
      )}

      {error && (
        <div className={'flex items-center gap-1.5 text-destructive text-sm'}>
          <CircleAlertIcon className={'size-3.5 shrink-0'} />
          {error}
        </div>
      )}
    </div>
  );
};
