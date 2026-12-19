import { TrophyIcon } from 'lucide-react';
import type { SheetHandle } from '@/components/ui';
import {
  TOURNAMENT_FORMATS,
  type TournamentFormat,
} from '@/features/season/tournaments';
import { TournamentFormatIcon } from '@/shared/features/tournaments';
import { CreateTournamentDrawer } from './create-tournament-drawer';

const FORMAT_DESCRIPTIONS: Record<
  TournamentFormat,
  { title: string; description: string }
> = {
  LEAGUE: { title: 'Liga', description: 'Pontos corridos' },
  KNOCKOUT: { title: 'Mata-mata', description: 'Eliminação direta' },
  GROUP_STAGE_KNOCKOUT: {
    title: 'Grupos',
    description: 'Fase de grupos + mata-mata',
  },
  CHAMPIONS: { title: 'Champions', description: 'Fase de liga + mata-mata' },
};

type TournamentsEmptyStateProps = {
  seasonId?: string;
  handle?: SheetHandle;
};

export const TournamentsEmptyState = ({
  seasonId,
  handle,
}: TournamentsEmptyStateProps) => (
  <section
    className={
      'flex flex-wrap items-center gap-12 rounded-3xl border-[1.5px] border-border-strong border-dashed bg-background/40 p-12'
    }
  >
    <div className={'flex flex-[1_1_340px] flex-col items-start gap-4.5'}>
      <span
        className={
          'grid size-22 place-items-center rounded-full bg-accent-surface text-accent'
        }
      >
        <TrophyIcon className={'size-11'} strokeWidth={1.5} />
      </span>
      <h2
        className={
          'font-black font-display text-[44px] uppercase leading-[0.95]'
        }
      >
        {'Nenhum torneio ainda'}
      </h2>
      <p className={'max-w-105 text-base text-muted-foreground leading-normal'}>
        {'Crie o primeiro torneio da temporada e escolha o formato.'}
      </p>
      <CreateTournamentDrawer
        seasonId={seasonId}
        handle={handle}
        triggerClassName={'h-10 px-3.5'}
      />
    </div>

    <ul className={'grid flex-[1_1_480px] grid-cols-2 gap-3'}>
      {TOURNAMENT_FORMATS.map((format) => (
        <li
          key={format}
          className={'flex flex-col gap-3 rounded-2xl border bg-card p-5'}
        >
          <span
            className={'grid size-10 place-items-center rounded-xl bg-muted'}
          >
            <TournamentFormatIcon format={format} className={'size-5'} />
          </span>
          <span className={'flex flex-col gap-0.5'}>
            <span
              className={
                'font-display font-extrabold text-[22px] uppercase leading-tight'
              }
            >
              {FORMAT_DESCRIPTIONS[format].title}
            </span>
            <span className={'text-[13px] text-muted-foreground'}>
              {FORMAT_DESCRIPTIONS[format].description}
            </span>
          </span>
        </li>
      ))}
    </ul>
  </section>
);
