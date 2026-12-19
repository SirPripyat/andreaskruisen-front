import { PlusIcon, TrophyIcon } from 'lucide-react';
import { Button } from '@/components/ui';
import {
  TOURNAMENT_FORMATS,
  type TournamentFormat,
} from '@/features/season/tournaments';
import { TournamentFormatIcon } from '@/shared/features/tournaments';

const FORMAT_DESCRIPTIONS: Record<
  TournamentFormat,
  { title: string; description: string }
> = {
  LEAGUE: { title: 'Liga', description: 'pontos corridos' },
  KNOCKOUT: { title: 'Mata-mata', description: 'eliminação direta' },
  GROUP_STAGE_KNOCKOUT: { title: 'Grupos', description: '+ mata-mata' },
  CHAMPIONS: { title: 'Champions', description: 'liga + mata-mata' },
};

type TournamentsEmptyStateProps = {
  isCreateDisabled: boolean;
  onCreate: () => void;
};

export const TournamentsEmptyState = ({
  isCreateDisabled,
  onCreate,
}: TournamentsEmptyStateProps) => (
  <div
    className={
      'flex flex-col items-center gap-4 rounded-3xl border-[1.5px] border-border-strong border-dashed bg-card px-6 py-8 text-center'
    }
  >
    <div
      className={
        'grid size-22 place-items-center rounded-full bg-accent-surface text-accent'
      }
    >
      <TrophyIcon className={'size-11'} strokeWidth={1.5} />
    </div>

    <h2
      className={'font-display font-extrabold text-3xl uppercase leading-none'}
    >
      {'Nenhum torneio ainda'}
    </h2>
    <p className={'text-[15px] text-muted-foreground leading-normal'}>
      {'Crie o primeiro torneio da temporada e escolha o formato.'}
    </p>

    <ul className={'flex w-full flex-col gap-2'}>
      {TOURNAMENT_FORMATS.map((format) => (
        <li
          key={format}
          className={
            'flex items-center gap-2.5 rounded-xl bg-muted/50 px-3 py-2.5 text-left'
          }
        >
          <TournamentFormatIcon
            format={format}
            className={'size-4.5 text-muted-foreground'}
          />
          <span className={'font-semibold text-sm'}>
            {FORMAT_DESCRIPTIONS[format].title}
          </span>
          <span className={'text-[13px] text-muted-foreground'}>
            {FORMAT_DESCRIPTIONS[format].description}
          </span>
        </li>
      ))}
    </ul>

    <Button disabled={isCreateDisabled} onClick={onCreate}>
      <PlusIcon />
      {'Criar torneio'}
    </Button>
  </div>
);
