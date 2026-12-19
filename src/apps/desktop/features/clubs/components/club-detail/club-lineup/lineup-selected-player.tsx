import { ChevronRightIcon, MousePointerClickIcon } from 'lucide-react';
import { Link } from 'react-router';
import {
  getOverallAtPosition,
  type RosterPlayer,
} from '@/features/season/squads';
import { FOOT_LABELS } from '@/features/season/team-detail';
import {
  calculateAge,
  cn,
  getInitials,
  getOverallRatingClassName,
} from '@/lib';
import { KICKER_CLASS } from '../club-detail-constants';

const InfoTile = ({ label, value }: { label: string; value: string }) => (
  <span
    className={
      'flex min-w-0 flex-col gap-1 rounded-[10px] border bg-card px-3 py-2.5'
    }
  >
    <span
      className={
        'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.08em]'
      }
    >
      {label}
    </span>
    <span className={'truncate font-semibold text-sm'}>{value}</span>
  </span>
);

type LineupSelectedPlayerProps = {
  player: RosterPlayer | null | undefined;
};

// Detalhe do jogador clicado no campo; sem seleção, um convite pra clicar.
export const LineupSelectedPlayer = ({ player }: LineupSelectedPlayerProps) => {
  if (!player)
    return (
      <section
        className={
          'flex items-center gap-3 rounded-2xl border border-border-strong border-dashed p-4.5 text-muted-foreground text-sm'
        }
      >
        <MousePointerClickIcon className={'size-5 shrink-0'} />
        {'Clique num jogador do campo para ver os detalhes.'}
      </section>
    );

  const overall = Math.round(getOverallAtPosition(player, player.position));

  return (
    <section
      aria-label={'Jogador selecionado'}
      className={
        'flex flex-col gap-4 rounded-2xl border border-accent/45 bg-accent/5 p-4.5'
      }
    >
      <div className={'flex items-center gap-3.5'}>
        <span
          className={
            'relative grid size-13 shrink-0 place-items-center overflow-hidden rounded-full bg-muted'
          }
        >
          <span
            aria-hidden={true}
            className={'font-mono font-semibold text-[15px]'}
          >
            {getInitials(player.name)}
          </span>
          {player.photoUrl && (
            <img
              src={player.photoUrl}
              alt={''}
              className={'absolute inset-0 size-full object-cover object-top'}
              onError={(event) => {
                event.currentTarget.style.visibility = 'hidden';
              }}
            />
          )}
        </span>
        <span className={'flex min-w-0 flex-1 flex-col gap-1'}>
          <span className={KICKER_CLASS}>
            {'Jogando de '}
            {player.position}
          </span>
          <span
            className={
              'truncate font-display font-extrabold text-[26px] uppercase leading-none'
            }
          >
            {player.name}
          </span>
        </span>
        <span
          className={cn(
            'flex size-13 shrink-0 flex-col items-center justify-center rounded-xl',
            getOverallRatingClassName(overall),
          )}
        >
          <span
            className={
              'font-display font-extrabold text-[26px] tabular-nums leading-none'
            }
          >
            {overall}
          </span>
          <span
            className={'font-mono font-semibold text-[9px] tracking-[0.08em]'}
          >
            {'NA POS.'}
          </span>
        </span>
      </div>

      <div className={'grid grid-cols-3 gap-2'}>
        <InfoTile
          label={'Idade'}
          value={String(calculateAge(player.birthdate))}
        />
        <InfoTile label={'Pé'} value={FOOT_LABELS[player.preferredFoot]} />
        <InfoTile label={'País'} value={player.nationality.name} />
      </div>

      <Link
        to={`/players/${player.id}`}
        className={
          'inline-flex h-8 items-center gap-1 self-start font-semibold text-[13px] text-accent hover:underline'
        }
      >
        {'Ver perfil do jogador'}
        <ChevronRightIcon className={'size-3.5'} />
      </Link>
    </section>
  );
};
