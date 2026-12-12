import { ChevronRightIcon } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { PlayerPhoto, SectionTitle } from '@/apps/mobile/components';
import { FilterChips } from '@/components';
import { Skeleton } from '@/components/ui';
import {
  type RosterBySector,
  type RosterPlayer,
  useRoster,
} from '@/features/season/squads';
import { FOOT_LABELS, SECTOR_GROUPS } from '@/features/season/team-detail';
import {
  calculateAge,
  cn,
  formatDecimal,
  getOverallRatingTextClassName,
  getPositionGroupClassName,
} from '@/lib';
import {
  CARD_CLASSES,
  LABEL_CLASSES,
  STAT_TILE_CLASSES,
} from './club-detail-constants';

type Sector = keyof RosterBySector;

type SectorFilter = 'all' | Sector;

// Do gol pro ataque, como se lê uma escalação.
const SECTOR_ORDER: Sector[] = [
  'goalkeepers',
  'defenders',
  'midfielders',
  'attackers',
];

const SECTOR_SHORT_LABELS: Record<Sector, string> = {
  goalkeepers: 'Goleiros',
  defenders: 'Defensores',
  midfielders: 'Meias',
  attackers: 'Atacantes',
};

const average = (values: number[]) =>
  values.length === 0
    ? 0
    : values.reduce((sum, value) => sum + value, 0) / values.length;

const PlayerRow = ({ player }: { player: RosterPlayer }) => (
  <li className={'border-b last:border-b-0'}>
    <Link
      to={`/players/${player.id}`}
      className={'flex items-center gap-3.5 px-3.5 py-3 active:bg-muted'}
    >
      <PlayerPhoto
        name={player.name}
        photoUrl={player.photoUrl}
        overall={player.overallRating}
        size={'sm'}
      />

      <span className={'flex min-w-0 flex-1 flex-col gap-0.75'}>
        <span className={'truncate font-semibold text-sm leading-tight'}>
          {player.name}
        </span>
        <span className={'flex min-w-0 items-center gap-1.5'}>
          <span
            className={cn(
              'inline-flex h-4.5 shrink-0 items-center rounded-full px-1.5 font-mono font-semibold text-[10px]',
              getPositionGroupClassName(player.position),
            )}
          >
            {player.position}
          </span>
          <span
            className={'truncate font-mono text-[11px] text-muted-foreground'}
          >
            {calculateAge(player.birthdate)} anos ·{' '}
            {FOOT_LABELS[player.preferredFoot]}
          </span>
        </span>
      </span>

      {player.isStarter && (
        <span
          className={
            'inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-success'
          }
        >
          <span className={'size-1.5 rounded-full bg-success'} />
          {'Titular'}
        </span>
      )}
      <ChevronRightIcon className={'size-4 shrink-0 text-muted-foreground'} />
    </Link>
  </li>
);

type ClubRosterTabProps = {
  teamId: string;
};

export const ClubRosterTab = ({ teamId }: ClubRosterTabProps) => {
  const { data: roster, isPending } = useRoster(teamId);
  const [filter, setFilter] = useState<SectorFilter>('all');

  if (isPending)
    return (
      <div className={'flex flex-col gap-2.5'}>
        <Skeleton className={'h-20 w-full rounded-2xl'} />
        <Skeleton className={'h-80 w-full rounded-2xl'} />
      </div>
    );

  const players = SECTOR_ORDER.flatMap((sector) => roster?.[sector] ?? []);

  if (players.length === 0)
    return (
      <p className={'text-center text-muted-foreground text-sm'}>
        {'Nenhum jogador no plantel.'}
      </p>
    );

  const averageAge = average(
    players.map((player) => calculateAge(player.birthdate)),
  );
  const averageOverall = Math.round(
    average(players.map((player) => player.overallRating)),
  );

  const filterOptions = [
    { value: 'all' as const, label: 'Todos', count: players.length },
    ...SECTOR_ORDER.map((sector) => ({
      value: sector,
      label: SECTOR_SHORT_LABELS[sector],
      count: roster?.[sector]?.length ?? 0,
    })),
  ];

  const visibleSectors = SECTOR_ORDER.filter(
    (sector) =>
      (filter === 'all' || filter === sector) &&
      (roster?.[sector]?.length ?? 0) > 0,
  );

  return (
    <div className={'flex flex-col gap-6'}>
      <div className={'grid grid-cols-3 gap-2.5'}>
        <div className={STAT_TILE_CLASSES}>
          <span className={LABEL_CLASSES}>{'Elenco'}</span>
          <span
            className={
              'font-display font-extrabold text-[26px] leading-none tabular-nums'
            }
          >
            {players.length}
          </span>
        </div>
        <div className={STAT_TILE_CLASSES}>
          <span className={LABEL_CLASSES}>{'Idade méd.'}</span>
          <span
            className={
              'font-display font-extrabold text-[26px] leading-none tabular-nums'
            }
          >
            {formatDecimal(Math.round(averageAge * 10) / 10)}
          </span>
        </div>
        <div className={STAT_TILE_CLASSES}>
          <span className={LABEL_CLASSES}>{'OVR méd.'}</span>
          <span
            className={cn(
              'font-display font-extrabold text-[26px] leading-none tabular-nums',
              getOverallRatingTextClassName(averageOverall),
            )}
          >
            {averageOverall}
          </span>
        </div>
      </div>

      <FilterChips
        size={'sm'}
        wrap={true}
        ariaLabel={'Filtrar por setor'}
        value={filter}
        onChange={setFilter}
        options={filterOptions}
      />

      {visibleSectors.map((sector) => (
        <section key={sector} className={'flex flex-col gap-2.5'}>
          <SectionTitle
            title={SECTOR_GROUPS[sector]}
            count={roster?.[sector]?.length ?? 0}
          />
          <ul className={CARD_CLASSES}>
            {roster?.[sector]?.map((player) => (
              <PlayerRow key={player.id} player={player} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
};
