import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRightIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import { OverallRatingBadge } from '@/components';
import { Button, SheetFooter } from '@/components/ui';
import { useMe } from '@/features/auth';
import { useClub, useMeCoins } from '@/features/season/clubs';
import {
  type CreateNegotiationFormValues,
  createNegotiationSchema,
  useProposeNegotiation,
} from '@/features/season/negotiations';
import type { SeasonSquad } from '@/features/season/squads';
import { useRoster, useSeasonSquads } from '@/features/season/squads';
import { useTransferQuote } from '@/features/season/transfers';
import { SwapAxis } from '@/shared/features/transfers';
import {
  describeCoinReference,
  describeProposal,
  findRosterPlayers,
} from '../../utils';
import { ClausesSection } from './clauses-section';
import { CoinsSection } from './coins-section';
import { SquadCombobox } from './squad-combobox';
import { TradeSidePanel } from './trade-side-panel';
import { TradeTeamCard } from './trade-team-card';

const FORM_ID = 'direct-negotiation-form';

type DirectNegotiationFormProps = {
  open: boolean;
  targetTeamId?: string;
  outgoingPlayerId?: string;
  incomingPlayerId?: string;
  onSuccess: () => void;
};

// Metade "proposta" do drawer unificado (ver NegotiateDrawer) — precisa do
// aceite do outro técnico, por isso o destino só lista participantes com
// Squad (SquadCombobox). Times de CPU seguem pelo modo de troca instantânea.
export const DirectNegotiationForm = ({
  open,
  targetTeamId: initialTargetTeamId,
  outgoingPlayerId: initialOutgoingPlayerId,
  incomingPlayerId: initialIncomingPlayerId,
  onSuccess,
}: DirectNegotiationFormProps) => {
  const [targetSquad, setTargetSquad] = useState<SeasonSquad | null>(null);

  const { data: me } = useMe();
  const { data: myTeam } = useClub(me?.teamId ?? undefined, open);
  const { data: meCoins } = useMeCoins(open);
  const { data: squads } = useSeasonSquads(open);
  const { data: targetTeam } = useClub(targetSquad?.team.id, open);

  const { mutateAsync, isPending: isProposing } = useProposeNegotiation();

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<CreateNegotiationFormValues>({
    resolver: zodResolver(createNegotiationSchema),
    defaultValues: {
      targetTeamId: '',
      outgoingPlayerIds: [],
      incomingPlayerIds: [],
      clauses: [],
    },
  });

  useEffect(() => {
    if (!open || !initialTargetTeamId || !squads) return;
    const squad = squads.find(
      (candidate) => candidate.team.id === initialTargetTeamId,
    );
    if (!squad) return;
    setTargetSquad(squad);
    setValue('targetTeamId', squad.team.id);
    setValue(
      'incomingPlayerIds',
      initialIncomingPlayerId ? [initialIncomingPlayerId] : [],
    );
  }, [open, squads, initialTargetTeamId, initialIncomingPlayerId, setValue]);

  useEffect(() => {
    if (!open) return;
    setValue(
      'outgoingPlayerIds',
      initialOutgoingPlayerId ? [initialOutgoingPlayerId] : [],
    );
  }, [open, initialOutgoingPlayerId, setValue]);

  useEffect(() => {
    if (open) return;
    reset();
    setTargetSquad(null);
  }, [open, reset]);

  const outgoingPlayerIds = useWatch({ control, name: 'outgoingPlayerIds' });
  const incomingPlayerIds = useWatch({ control, name: 'incomingPlayerIds' });
  const coinAmount = useWatch({ control, name: 'coinAmount' });
  const clauses = useWatch({ control, name: 'clauses' });

  const { data: myRoster, isPending: isMyRosterPending } = useRoster(
    myTeam?.id,
    open,
  );
  const { data: targetRoster, isPending: isTargetRosterPending } = useRoster(
    targetTeam?.id,
    open,
  );

  const outgoingPlayers = findRosterPlayers(myRoster, outgoingPlayerIds);
  const incomingPlayers = findRosterPlayers(targetRoster, incomingPlayerIds);
  const dealPlayerIds = [...outgoingPlayerIds, ...incomingPlayerIds];
  const dealKey = dealPlayerIds.join(',');

  // Jogador saiu da proposta: as cláusulas dele saem junto (o schema
  // recusaria cláusula de jogador fora da negociação).
  useEffect(() => {
    const ids = dealKey ? dealKey.split(',') : [];
    const current = getValues('clauses');
    const kept = current.filter((clause) => ids.includes(clause.playerId));
    if (kept.length !== current.length) setValue('clauses', kept);
  }, [dealKey, getValues, setValue]);

  // Referência de mercado: o custo que essa troca teria com CPU (diferença
  // de overall, ver QuoteTransferUseCase). useCoupon sempre false: é só uma
  // sugestão, não gasta cupom de ninguém.
  const canEstimate =
    outgoingPlayerIds.length > 0 && incomingPlayerIds.length > 0;
  const { data: referenceQuote } = useTransferQuote(
    outgoingPlayerIds,
    incomingPlayerIds,
    false,
    open && canEstimate,
  );
  const reference = canEstimate ? referenceQuote : undefined;

  const balance = meCoins?.hasTeam ? meCoins.coins : undefined;
  const isOverdrawn =
    balance !== undefined && coinAmount !== undefined && coinAmount > balance;
  const canSubmit =
    Boolean(targetSquad) && dealPlayerIds.length > 0 && !isOverdrawn;

  const onSubmit = (values: CreateNegotiationFormValues) =>
    mutateAsync({
      targetTeamId: values.targetTeamId,
      outgoingPlayerIds: values.outgoingPlayerIds,
      incomingPlayerIds: values.incomingPlayerIds,
      coinAmount: values.coinAmount || undefined,
      clauses: values.clauses.map((clause) => ({
        type: clause.type,
        playerId: clause.playerId,
        ...(clause.type === 'LEI_DO_EX'
          ? { matchesCount: clause.matchesCount }
          : {}),
        ...(clause.type === 'DIREITO_DE_RECOMPRA' ||
        clause.type === 'BONUS_POR_TITULO'
          ? { amount: clause.amount }
          : {}),
        ...(clause.terms ? { terms: clause.terms } : {}),
      })),
    })
      .then(() => {
        toast.success('Proposta enviada com sucesso.');
        onSuccess();
      })
      .catch(() => {
        // Erro já reportado pelo toast global de mutation (meta.errorMessage em useProposeNegotiation).
      });

  return (
    <>
      <form
        id={FORM_ID}
        onSubmit={handleSubmit(onSubmit)}
        className={
          'flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-7 pt-5 pb-6'
        }
      >
        <div className={'grid grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)]'}>
          <TradeSidePanel
            label={'Você entrega'}
            labelClassName={'text-warning'}
            teamSlot={
              myTeam ? (
                <TradeTeamCard team={myTeam} caption={'seu time'} />
              ) : null
            }
            hasTeam={Boolean(myTeam)}
            searchTarget={'seu elenco'}
            roster={myRoster}
            isRosterPending={isMyRosterPending}
            value={outgoingPlayerIds}
            onChange={(ids) => setValue('outgoingPlayerIds', ids)}
            error={errors.outgoingPlayerIds?.message}
          />

          <SwapAxis />

          <TradeSidePanel
            label={'Você recebe'}
            labelClassName={'text-success'}
            teamSlot={
              <div className={'flex flex-col gap-1.5'}>
                <SquadCombobox
                  value={targetSquad}
                  onValueChange={(squad) => {
                    setTargetSquad(squad);
                    setValue('targetTeamId', squad?.team.id ?? '');
                    setValue('incomingPlayerIds', []);
                  }}
                  excludeTeamId={myTeam?.id}
                />
                {targetSquad && targetTeam && (
                  <span
                    className={
                      'flex items-center justify-between gap-2 px-1 text-muted-foreground text-xs'
                    }
                  >
                    <span className={'truncate'}>
                      {`${targetTeam.formation ?? '—'} · téc. ${targetSquad.user.name}`}
                    </span>
                    <OverallRatingBadge
                      rating={targetTeam.averageOverallRating}
                    />
                  </span>
                )}
              </div>
            }
            hasTeam={Boolean(targetTeam)}
            searchTarget={targetTeam?.name ?? 'elenco'}
            roster={targetRoster}
            isRosterPending={isTargetRosterPending}
            value={incomingPlayerIds}
            onChange={(ids) => setValue('incomingPlayerIds', ids)}
            error={
              errors.incomingPlayerIds?.message ?? errors.targetTeamId?.message
            }
          />
        </div>

        <CoinsSection
          value={coinAmount}
          onChange={(value) => setValue('coinAmount', value)}
          balance={balance}
          referenceText={describeCoinReference(reference)}
          referenceCost={reference?.cost ?? null}
        />

        <ClausesSection
          control={control}
          dealPlayers={[...outgoingPlayers, ...incomingPlayers]}
          error={errors.clauses?.message ?? errors.clauses?.root?.message}
        />
      </form>

      <SheetFooter
        className={
          'mt-0 flex-row items-center justify-between gap-4 border-t px-7 py-4'
        }
      >
        <div className={'flex min-w-0 flex-col gap-0.5'}>
          <span
            className={
              'font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]'
            }
          >
            {'Resumo da proposta'}
          </span>
          <span className={'truncate text-[13px]'}>
            {describeProposal({
              outgoingPlayers,
              incomingPlayers,
              coinAmount,
              clausesCount: clauses.length,
            })}
          </span>
        </div>
        <Button
          type={'submit'}
          form={FORM_ID}
          size={'lg'}
          disabled={isProposing || !canSubmit}
          className={'h-11 shrink-0 px-5.5'}
        >
          {isProposing ? 'Enviando...' : 'Enviar proposta'}
          <ArrowRightIcon />
        </Button>
      </SheetFooter>
    </>
  );
};
