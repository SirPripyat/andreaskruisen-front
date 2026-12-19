import { useState } from 'react';
import { Link } from 'react-router';
import {
  OverallChip,
  PlayerAvatar,
} from '@/apps/desktop/features/players/components';
import { FilterChips, SearchInput, SectionHeading } from '@/components';
import { Skeleton } from '@/components/ui';
import { NationalityCell } from '@/features/admin/players';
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
  getPositionGroupTextClassName,
} from '@/lib';
import {
  EMPTY_CLASS,
  PILL_CLASS,
  TABLE_CELL_CLASS,
  TABLE_HEAD_CLASS,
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

const normalize = (value: string) =>
  value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Principal primeiro, como na tabela de Jogadores.
const getPositions = (player: RosterPlayer) => {
  const positions = [...player.positions]
    .sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary))
    .map(({ position }) => position);
  return positions.length > 0 ? positions : [player.position];
};

const RosterTable = ({ players }: { players: RosterPlayer[] }) => (
  <div className={'overflow-x-auto rounded-2xl border'}>
    <table className={'w-full min-w-[680px] border-separate border-spacing-0'}>
      <thead>
        <tr>
          <th scope={'col'} className={cn(TABLE_HEAD_CLASS, 'w-[44%]')}>
            {'Jogador'}
          </th>
          <th
            scope={'col'}
            className={cn(TABLE_HEAD_CLASS, 'w-[10%] text-center')}
          >
            {'Overall'}
          </th>
          <th scope={'col'} className={cn(TABLE_HEAD_CLASS, 'w-[20%]')}>
            {'Nacionalidade'}
          </th>
          <th
            scope={'col'}
            className={cn(TABLE_HEAD_CLASS, 'w-[10%] text-right')}
          >
            {'Idade'}
          </th>
          <th scope={'col'} className={cn(TABLE_HEAD_CLASS, 'w-[16%]')}>
            {'Status'}
          </th>
        </tr>
      </thead>
      <tbody>
        {players.map((player) => {
          const positions = getPositions(player);

          return (
            <tr key={player.id} className={'group hover:bg-muted/40'}>
              <td className={TABLE_CELL_CLASS}>
                <div className={'flex min-w-0 items-center gap-3'}>
                  <PlayerAvatar name={player.name} photoUrl={player.photoUrl} />
                  <div className={'flex min-w-0 flex-col gap-0.5'}>
                    <Link
                      to={`/players/${player.id}`}
                      className={
                        'truncate font-semibold text-sm hover:underline'
                      }
                    >
                      {player.name}
                    </Link>
                    <span
                      className={
                        'truncate font-mono text-muted-foreground text-xs'
                      }
                    >
                      <span
                        className={cn(
                          'font-semibold',
                          getPositionGroupTextClassName(positions[0]),
                        )}
                      >
                        {positions.join(' ')}
                      </span>
                      {' · '}
                      {FOOT_LABELS[player.preferredFoot]}
                    </span>
                  </div>
                </div>
              </td>
              <td className={cn(TABLE_CELL_CLASS, 'text-center')}>
                <OverallChip rating={player.overallRating} />
              </td>
              <td className={TABLE_CELL_CLASS}>
                <NationalityCell
                  flagUrl={player.nationality.flagUrl}
                  name={player.nationality.name}
                />
              </td>
              <td
                className={cn(
                  TABLE_CELL_CLASS,
                  'text-right font-mono tabular-nums',
                )}
              >
                {calculateAge(player.birthdate)}
              </td>
              <td className={TABLE_CELL_CLASS}>
                {player.isStarter ? (
                  <span
                    className={cn(PILL_CLASS, 'bg-accent-surface text-accent')}
                  >
                    {'Titular'}
                  </span>
                ) : (
                  <span
                    className={cn(
                      PILL_CLASS,
                      'border border-border text-muted-foreground',
                    )}
                  >
                    {'Reserva'}
                  </span>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

type ClubRosterTabProps = {
  teamId: string;
};

export const ClubRosterTab = ({ teamId }: ClubRosterTabProps) => {
  const { data: roster, isPending } = useRoster(teamId);
  const [filter, setFilter] = useState<SectorFilter>('all');
  const [search, setSearch] = useState('');

  if (isPending)
    return (
      <div className={'flex flex-col gap-4'}>
        <Skeleton className={'h-10 w-full rounded-full'} />
        <Skeleton className={'h-96 w-full rounded-2xl'} />
      </div>
    );

  const players = SECTOR_ORDER.flatMap((sector) => roster?.[sector] ?? []);

  if (players.length === 0)
    return <p className={EMPTY_CLASS}>{'Nenhum jogador no plantel.'}</p>;

  const query = normalize(search.trim());
  const matches = (player: RosterPlayer) =>
    !query || normalize(player.name).includes(query);

  const starters = players.filter((player) => player.isStarter).length;
  const averageAge =
    players.reduce((sum, player) => sum + calculateAge(player.birthdate), 0) /
    players.length;

  const filterOptions = [
    { value: 'all' as const, label: 'Todos', count: players.length },
    ...SECTOR_ORDER.map((sector) => ({
      value: sector,
      label: SECTOR_GROUPS[sector],
      count: roster?.[sector]?.length ?? 0,
    })),
  ];

  const sections = SECTOR_ORDER.filter(
    (sector) => filter === 'all' || filter === sector,
  )
    .map((sector) => ({
      sector,
      players: (roster?.[sector] ?? []).filter(matches),
    }))
    .filter((section) => section.players.length > 0);

  return (
    <div className={'flex flex-col gap-6'}>
      <div className={'flex flex-wrap items-center gap-3'}>
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder={'Buscar no plantel…'}
          className={
            'w-75 max-w-none [&_input]:h-10 [&_input]:rounded-full [&_input]:pl-9'
          }
        />
        <FilterChips
          size={'lg'}
          wrap={true}
          ariaLabel={'Filtrar por setor'}
          value={filter}
          onChange={setFilter}
          options={filterOptions}
        />
        <span className={'ml-auto font-mono text-muted-foreground text-xs'}>
          {players.length} jogadores · {starters} titulares · idade média{' '}
          {formatDecimal(Math.round(averageAge * 10) / 10)}
        </span>
      </div>

      {sections.length === 0 ? (
        <p className={EMPTY_CLASS}>{'Nenhum jogador encontrado.'}</p>
      ) : (
        sections.map((section) => (
          <section key={section.sector} className={'flex flex-col gap-3'}>
            <SectionHeading
              title={SECTOR_GROUPS[section.sector]}
              count={section.players.length}
            />
            <RosterTable players={section.players} />
          </section>
        ))
      )}
    </div>
  );
};
