import { DicesIcon, PlusIcon, XIcon } from 'lucide-react';
import { OverallRatingBadge } from '@/components';
import { Button } from '@/components/ui';
import type { TeamWithRatings } from '@/features/admin/teams';
import type {
  ConfederationQuotasFormValues,
  RosterAutoOrigin,
} from '../../types';
import {
  getUsedOwnerIds,
  type SelectedTeamEntry,
  SelectTournamentTeams,
  TeamOwnerSelect,
} from '../select-tournament-teams';
import { ConfederationQuotaStrip } from './confederation-quota-strip';
import {
  getSwapCandidate,
  type RosterAutoFill,
  RosterAutoFillActions,
  RosterOriginBadge,
} from './roster-auto-fill';

const byOverallDesc = (a: SelectedTeamEntry, b: SelectedTeamEntry) =>
  (b.team.averageOverallRating ?? 0) - (a.team.averageOverallRating ?? 0);

// Escolhidos à mão primeiro, depois os automáticos — cada grupo por overall.
const byOriginThenOverall =
  (origins: ReadonlyMap<string, RosterAutoOrigin>) =>
  (a: SelectedTeamEntry, b: SelectedTeamEntry) =>
    Number(origins.has(a.team.id)) - Number(origins.has(b.team.id)) ||
    byOverallDesc(a, b);

const plural = (count: number, singular: string, pluralForm: string) =>
  count === 1 ? singular : pluralForm;

type RosterTeamRowProps = {
  entry: SelectedTeamEntry;
  origin: RosterAutoOrigin | undefined;
  usedOwnerIds: Set<string>;
  onRemove: (teamId: string) => void;
  onOwnerChange: (teamId: string, ownerId: string | undefined) => void;
};

const RosterTeamRow = ({
  entry: { team, ownerId },
  origin,
  usedOwnerIds,
  onRemove,
  onOwnerChange,
}: RosterTeamRowProps) => (
  <li
    className={
      'flex min-h-11 items-center gap-2 rounded-lg border bg-surface py-1 pr-1 pl-2.5'
    }
  >
    <img
      src={team.crestUrl}
      alt={''}
      className={'size-7 shrink-0 object-contain'}
      onError={(event) => {
        event.currentTarget.style.visibility = 'hidden';
      }}
    />
    <span className={'min-w-0 flex-1 truncate font-semibold text-sm'}>
      {team.name}
    </span>
    <RosterOriginBadge origin={origin} />
    <OverallRatingBadge rating={team.averageOverallRating} />
    <TeamOwnerSelect
      teamId={team.id}
      ownerId={ownerId}
      usedOwnerIds={usedOwnerIds}
      onOwnerChange={onOwnerChange}
      triggerClassName={'h-9 w-24 px-2 text-xs @xl:h-8 @xl:w-28'}
    />
    <Button
      type={'button'}
      variant={'ghost'}
      size={'icon'}
      onClick={() => onRemove(team.id)}
      aria-label={`Remover ${team.name}`}
      className={'shrink-0'}
    >
      <XIcon />
    </Button>
  </li>
);

type StandardRosterBoardProps = {
  selectedTeams: Map<string, SelectedTeamEntry>;
  onSelect: (team: TeamWithRatings) => void;
  onRemove: (teamId: string) => void;
  onOwnerChange: (teamId: string, ownerId: string | undefined) => void;
  onSwap: (outTeamId: string, team: TeamWithRatings) => void;
  maxTeams: number;
  // Só com cotas ligadas: as vagas que ficarem abertas são sorteadas pelo
  // backend ao criar, então completar antes é opcional.
  quotas?: ConfederationQuotasFormValues;
  autoFill: RosterAutoFill;
};

// Etapa de elenco de liga, mata-mata e fase de grupos: resumo (vagas,
// cotas, sortear / N melhores), lista de times e elenco com dono.
// CHAMPIONS usa o ChampionsRosterBoard.
export const StandardRosterBoard = ({
  selectedTeams,
  onSelect,
  onRemove,
  onOwnerChange,
  onSwap,
  maxTeams,
  quotas,
  autoFill,
}: StandardRosterBoardProps) => {
  const entries = Array.from(selectedTeams.values());
  const sortedEntries = [...entries].sort(
    byOriginThenOverall(autoFill.origins),
  );
  const openSlots = Math.max(0, maxTeams - entries.length);
  const usedOwnerIds = getUsedOwnerIds(selectedTeams);
  const isDrawnOnCreate = !!quotas;
  // Com cotas a troca podia estourar a cota da confederação (o front não
  // sabe a confederação do clube), então lá o elenco cheio bloqueia.
  const swapCandidate = isDrawnOnCreate
    ? undefined
    : getSwapCandidate(entries, autoFill.origins);

  const summaryText = () => {
    if (openSlots === 0)
      return (
        <>
          <strong className={'text-foreground'}>{'Elenco completo.'}</strong>
          {autoFill.hasAutoTeams
            ? ' Os automáticos podem ser trocados na lista — os escolhidos à mão ficam fixos.'
            : ' Confira os donos de cada time antes de criar.'}
        </>
      );

    if (isDrawnOnCreate)
      return (
        <>
          <strong className={'text-foreground'}>
            {`${openSlots} ${plural(openSlots, 'vaga aberta.', 'vagas abertas.')}`}
          </strong>
          {
            ' Sorteie agora pra revisar antes de criar — o que ficar aberto é sorteado ao criar, dentro das cotas. Os escolhidos contam na cota da confederação deles.'
          }
        </>
      );

    return (
      <>
        <strong className={'text-foreground'}>
          {`${openSlots} ${plural(openSlots, 'vaga aberta.', 'vagas abertas.')}`}
        </strong>
        {
          ' O torneio só é criado com o elenco completo — escolha os times, sorteie ou complete pelos melhores overalls.'
        }
      </>
    );
  };

  return (
    <div className={'@container flex flex-col gap-4'}>
      <section
        aria-label={'Resumo do elenco'}
        className={'flex flex-col gap-3.5 rounded-xl border p-4'}
      >
        <div className={'flex flex-wrap items-center justify-between gap-3'}>
          <div className={'flex items-center gap-4'}>
            <span
              className={
                'shrink-0 font-display font-extrabold text-4xl tabular-nums leading-none'
              }
            >
              {entries.length}
              <span className={'text-border-strong'}>{`/${maxTeams}`}</span>
            </span>
            <p
              className={
                'max-w-md text-muted-foreground text-sm leading-relaxed'
              }
            >
              {summaryText()}
            </p>
          </div>

          <RosterAutoFillActions
            autoFill={autoFill}
            hasOpenSlots={openSlots > 0}
          />
        </div>

        {quotas && <ConfederationQuotaStrip quotas={quotas} />}
      </section>

      <div className={'grid min-w-0 gap-5 @3xl:grid-cols-2 @3xl:items-start'}>
        <section
          aria-labelledby={'standard-picker-title'}
          className={'flex min-w-0 flex-col gap-2'}
        >
          <div
            className={
              'flex flex-wrap items-baseline justify-between gap-2 px-0.5'
            }
          >
            <h3
              id={'standard-picker-title'}
              className={'font-semibold text-sm'}
            >
              {isDrawnOnCreate ? 'Escolher time (opcional)' : 'Escolher time'}
            </h3>
            <span className={'text-muted-foreground text-xs'}>
              {'Melhores overalls primeiro'}
            </span>
          </div>
          <SelectTournamentTeams
            selectedTeams={selectedTeams}
            onSelect={onSelect}
            onRemove={onRemove}
            onOwnerChange={onOwnerChange}
            maxTeams={maxTeams}
            canAssignOwners={true}
            canAutoFill={false}
            showSelectionPanel={false}
            teamOrigins={autoFill.origins}
            swapCandidate={swapCandidate?.team}
            onSwap={onSwap}
            searchPlaceholder={'Buscar time…'}
          />
        </section>

        <section
          aria-labelledby={'standard-roster-title'}
          className={'flex min-w-0 flex-col gap-2'}
        >
          <div
            className={
              'flex flex-wrap items-baseline justify-between gap-2 px-0.5'
            }
          >
            <h3
              id={'standard-roster-title'}
              className={'font-semibold text-sm'}
            >
              {isDrawnOnCreate ? 'Escolhidos' : 'Elenco'}
            </h3>
            <span className={'text-muted-foreground text-xs'}>
              {'Dono · cada participante joga com 1 time'}
            </span>
          </div>

          <ul
            className={
              'flex flex-col gap-1 @3xl:max-h-[34rem] @3xl:overflow-y-auto'
            }
          >
            {sortedEntries.map((entry) => (
              <RosterTeamRow
                key={entry.team.id}
                entry={entry}
                origin={autoFill.origins.get(entry.team.id)}
                usedOwnerIds={usedOwnerIds}
                onRemove={onRemove}
                onOwnerChange={onOwnerChange}
              />
            ))}

            {openSlots > 0 && (
              <li
                className={
                  'flex min-h-11 items-center gap-2.5 rounded-lg border-[1.5px] border-border-strong border-dashed px-3 py-2 text-muted-foreground text-sm'
                }
              >
                {isDrawnOnCreate ? (
                  <DicesIcon aria-hidden={'true'} className={'size-4'} />
                ) : (
                  <PlusIcon aria-hidden={'true'} className={'size-4'} />
                )}
                <span>
                  <strong className={'font-mono text-foreground'}>
                    {isDrawnOnCreate ? `+${openSlots}` : openSlots}
                  </strong>
                  {isDrawnOnCreate
                    ? ` ${plural(openSlots, 'vaga', 'vagas')} — sorteie agora ou deixe pro sorteio ao criar`
                    : ` ${plural(openSlots, 'vaga aberta', 'vagas abertas')} — escolha, sorteie ou complete pelos melhores`}
                </span>
              </li>
            )}
          </ul>
        </section>
      </div>
    </div>
  );
};
