import { ChevronRightIcon } from 'lucide-react';
import { Fragment } from 'react';
import {
  CHAMPIONS_DIRECT_QUALIFIERS,
  CHAMPIONS_MAX_TEAMS,
  CHAMPIONS_POTS_COUNT,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { CHAMPIONS_PLAYOFF_LAST } from '../../../utils';
import { SectionTitle } from './section-title';

const POT_SIZE = CHAMPIONS_MAX_TEAMS / CHAMPIONS_POTS_COUNT;
const PLAYOFF_TEAMS = CHAMPIONS_PLAYOFF_LAST - CHAMPIONS_DIRECT_QUALIFIERS;

const STAGES = [
  {
    kicker: 'Fase de liga',
    kickerClassName: 'text-muted-foreground',
    title: `${CHAMPIONS_MAX_TEAMS} times`,
    detail: `${CHAMPIONS_POTS_COUNT} potes de ${POT_SIZE}`,
  },
  {
    kicker: 'Playoff',
    kickerClassName: 'text-info',
    title: `${CHAMPIONS_DIRECT_QUALIFIERS + 1}º ao ${CHAMPIONS_PLAYOFF_LAST}º`,
    detail: `${PLAYOFF_TEAMS} times, ${PLAYOFF_TEAMS / 2} avançam`,
  },
  {
    kicker: 'Quartas',
    kickerClassName: 'text-accent',
    title: `${CHAMPIONS_DIRECT_QUALIFIERS * 2} times`,
    detail: `top ${CHAMPIONS_DIRECT_QUALIFIERS} + playoff`,
  },
  {
    kicker: 'Semi e final',
    kickerClassName: 'text-value',
    title: 'Jogo único',
    detail: 'sem ida e volta',
  },
];

const CUT_LEGEND = [
  { label: 'direto às quartas', className: 'bg-accent' },
  { label: 'playoff', className: 'bg-info' },
  { label: 'eliminados', className: 'bg-border-strong' },
];

const TABLE_POSITIONS = Array.from(
  { length: CHAMPIONS_MAX_TEAMS },
  (_, index) => index + 1,
);

const cellClassName = (position: number) => {
  if (position <= CHAMPIONS_DIRECT_QUALIFIERS) return 'bg-accent';
  if (position <= CHAMPIONS_PLAYOFF_LAST) return 'bg-info';
  return 'bg-border';
};

export const ChampionsRules = () => (
  <section aria-labelledby={'sec-estrutura'} className={'flex flex-col gap-4'}>
    <SectionTitle
      id={'sec-estrutura'}
      title={'Estrutura'}
      meta={`${CHAMPIONS_MAX_TEAMS} times · fixo`}
      metaTone={'pill'}
    />
    <p className={'text-[13px] text-muted-foreground leading-normal'}>
      {`Este formato não tem escolha de vagas: são sempre ${CHAMPIONS_MAX_TEAMS} times, divididos em ${CHAMPIONS_POTS_COUNT} potes pelo overall.`}
    </p>

    <div className={'flex items-stretch gap-2'}>
      {STAGES.map((stage, index) => (
        <Fragment key={stage.kicker}>
          {index > 0 && (
            <div className={'flex items-center text-border-strong'}>
              <ChevronRightIcon aria-hidden={'true'} className={'size-4'} />
            </div>
          )}
          <div
            className={
              'flex min-w-0 flex-1 flex-col gap-1.5 rounded-xl border bg-background/50 px-3.5 py-3'
            }
          >
            <span
              className={cn(
                'font-mono font-semibold text-[10px] uppercase tracking-[0.12em]',
                stage.kickerClassName,
              )}
            >
              {stage.kicker}
            </span>
            <span
              className={
                'font-display font-extrabold text-[22px] uppercase leading-[0.95]'
              }
            >
              {stage.title}
            </span>
            <span className={'font-mono text-[11px] text-muted-foreground'}>
              {stage.detail}
            </span>
          </div>
        </Fragment>
      ))}
    </div>

    <div
      aria-hidden={'true'}
      className={
        'flex flex-col gap-2.5 rounded-[14px] border bg-background/50 p-3.5'
      }
    >
      <span
        className={
          'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.12em]'
        }
      >
        {`Tabela da fase de liga · 1º ao ${CHAMPIONS_MAX_TEAMS}º`}
      </span>
      <div className={'flex gap-0.75'}>
        {TABLE_POSITIONS.map((position) => (
          <span
            key={position}
            className={cn('h-6.5 flex-1 rounded-sm', cellClassName(position))}
          />
        ))}
      </div>
      <div
        className={'flex gap-4.5 font-mono text-[11px] text-muted-foreground'}
      >
        {CUT_LEGEND.map((item) => (
          <span key={item.label} className={'flex items-center gap-1.5'}>
            <span
              aria-hidden={'true'}
              className={cn('size-2 rounded-xs', item.className)}
            />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  </section>
);
