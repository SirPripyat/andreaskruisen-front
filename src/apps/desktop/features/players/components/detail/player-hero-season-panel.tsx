import { ChevronRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import type { PlayerDetail } from '@/features/season/players';
import { pluralize } from '@/lib';
import { NegotiateButton } from '@/shared/features/players';

type PlayerHeroSeasonPanelProps = {
  player: PlayerDetail;
};

// Painel de destaque do hero (mesmo lugar do "Último jogo" no clube):
// gols e assistências da temporada e as ações do jogador.
export const PlayerHeroSeasonPanel = ({
  player,
}: PlayerHeroSeasonPanelProps) => {
  const { goalsScored, goalsAssisted } = player.stats;
  const participations = goalsScored + goalsAssisted;
  const numbers = [
    { label: 'Gols', value: goalsScored },
    { label: 'Assistências', value: goalsAssisted },
  ];

  return (
    <div
      className={
        'flex min-w-0 flex-[1_1_320px] flex-col gap-4.5 rounded-r-2xl bg-accent p-7 text-white'
      }
    >
      <span
        className={
          'font-mono font-semibold text-[11px] uppercase tracking-[0.12em]'
        }
      >
        {'Na temporada'}
      </span>

      <div className={'grid flex-1 grid-cols-2 content-center gap-4'}>
        {numbers.map((number) => (
          <div key={number.label} className={'flex flex-col gap-1'}>
            <span
              className={
                'font-black font-display text-[84px] tabular-nums leading-[0.85]'
              }
            >
              {number.value}
            </span>
            <span
              className={
                'font-mono font-semibold text-xs uppercase tracking-[0.08em]'
              }
            >
              {number.label}
            </span>
          </div>
        ))}
      </div>

      <span className={'font-medium text-sm'}>
        {participations === 0
          ? 'Nenhuma participação em gol ainda'
          : `${participations} ${pluralize(participations, 'participação direta', 'participações diretas')} em gol`}
      </span>

      <div
        className={
          'flex items-center justify-between gap-3 border-white/30 border-t pt-3.5'
        }
      >
        <NegotiateButton
          playerId={player.id}
          team={player.team}
          className={
            'h-11 border-0 bg-background px-4.5 text-foreground hover:bg-background/85'
          }
        />
        <Link
          to={`/teams/${player.team.id}`}
          className={
            'inline-flex h-11 min-w-0 items-center gap-1 font-semibold text-[13px] hover:underline'
          }
        >
          <span className={'truncate'}>Ver {player.team.name}</span>
          <ChevronRightIcon className={'size-3.5 shrink-0'} />
        </Link>
      </div>
    </div>
  );
};
