import { zodResolver } from '@hookform/resolvers/zod';
import { CheckIcon, CoinsIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import { Button, SheetFooter } from '@/components/ui';
import type { TeamWithRatings } from '@/features/admin/teams';
import { useMe } from '@/features/auth';
import { useClub, useMeCoins } from '@/features/season/clubs';
import { useRoster } from '@/features/season/squads';
import {
  type CreateTransferFormValues,
  createTransferSchema,
  useCreateTransfer,
  useTransferQuote,
} from '@/features/season/transfers';
import { SwapAxis, TeamCombobox } from '@/shared/features/transfers';
import { describeCpuCost } from '../../utils';
import { CpuCostSummary } from './cpu-cost-summary';
import { CpuTeamCombobox } from './cpu-team-combobox';
import { TradeSidePanel } from './trade-side-panel';
import { TradeTeamCard } from './trade-team-card';

const FORM_ID = 'cpu-transfer-form';

type CpuTransferFormProps = {
  open: boolean;
  incomingTeamId?: string;
  outgoingPlayerId?: string;
  incomingPlayerId?: string;
  onSuccess: () => void;
};

// Metade "instantânea" do drawer unificado (ver NegotiateDrawer) — troca
// pelo valor de mercado, sem precisar de aceite. O destino só lista times
// de CPU (CpuTeamCombobox); times de participante seguem só pelo modo de
// negociação direta.
export const CpuTransferForm = ({
  open,
  incomingTeamId,
  outgoingPlayerId: initialOutgoingPlayerId,
  incomingPlayerId: initialIncomingPlayerId,
  onSuccess,
}: CpuTransferFormProps) => {
  const [outgoingTeam, setOutgoingTeam] = useState<TeamWithRatings | null>(
    null,
  );
  const [incomingTeam, setIncomingTeam] = useState<TeamWithRatings | null>(
    null,
  );
  const { mutateAsync, isPending: isCreating } = useCreateTransfer();
  const { data: me } = useMe();
  const isAdmin = me?.role === 'ADMIN';
  const { data: myTeam } = useClub(me?.teamId ?? undefined, open);
  const { data: meCoins } = useMeCoins(open);
  const { data: preselectedIncomingTeam } = useClub(incomingTeamId, open);
  const { control, handleSubmit, reset, setValue, formState } =
    useForm<CreateTransferFormValues>({
      resolver: zodResolver(createTransferSchema),
      defaultValues: {
        outgoingPlayerIds: [],
        incomingPlayerIds: [],
        useCoupon: false,
      },
    });
  const { errors } = formState;

  // Sem time de saída pré-definido, o painel de saída começa com o time do
  // usuário logado — participante nunca troca esse time, só o admin pode.
  useEffect(() => {
    if (!open || !myTeam) return;
    setOutgoingTeam(myTeam);
  }, [open, myTeam]);

  useEffect(() => {
    if (!open || !initialOutgoingPlayerId) return;
    setValue('outgoingPlayerIds', [initialOutgoingPlayerId]);
  }, [open, initialOutgoingPlayerId, setValue]);

  useEffect(() => {
    if (!open || !preselectedIncomingTeam) return;
    setIncomingTeam(preselectedIncomingTeam);
    setValue(
      'incomingPlayerIds',
      initialIncomingPlayerId ? [initialIncomingPlayerId] : [],
    );
  }, [open, preselectedIncomingTeam, initialIncomingPlayerId, setValue]);

  useEffect(() => {
    if (open) return;
    reset();
    setOutgoingTeam(null);
    setIncomingTeam(null);
  }, [open, reset]);

  const outgoingPlayerIds = useWatch({ control, name: 'outgoingPlayerIds' });
  const incomingPlayerIds = useWatch({ control, name: 'incomingPlayerIds' });
  const useCoupon = useWatch({ control, name: 'useCoupon' });

  const { data: outgoingRoster, isPending: isOutgoingRosterPending } =
    useRoster(outgoingTeam?.id, open);
  const { data: incomingRoster, isPending: isIncomingRosterPending } =
    useRoster(incomingTeam?.id, open);

  const canQuote = Boolean(
    outgoingPlayerIds.length &&
      incomingPlayerIds.length &&
      outgoingPlayerIds.every((id) => !incomingPlayerIds.includes(id)),
  );
  const {
    data: quoteData,
    isPending: isQuoteLoading,
    error: quoteError,
  } = useTransferQuote(
    outgoingPlayerIds,
    incomingPlayerIds,
    useCoupon,
    open && canQuote,
  );
  const quote = canQuote ? quoteData : undefined;
  const isQuotePending = canQuote && isQuoteLoading;

  const onSubmit = (values: CreateTransferFormValues) =>
    mutateAsync({
      outgoingPlayerIds: values.outgoingPlayerIds,
      incomingPlayerIds: values.incomingPlayerIds,
      useCoupon: values.useCoupon,
    })
      .then(() => {
        toast.success('Transferência registrada com sucesso.');
        onSuccess();
      })
      .catch(() => {
        // Erro já reportado pelo toast global de mutation (meta.errorMessage em useCreateTransfer).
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
            label={'Sai do seu elenco'}
            labelClassName={'text-warning'}
            teamSlot={
              // Com time próprio, o lado de saída é sempre ele (igual à
              // negociação direta). Só o admin sem time escolhe por busca.
              myTeam ? (
                <TradeTeamCard team={myTeam} caption={'seu time'} />
              ) : isAdmin ? (
                <TeamCombobox
                  value={outgoingTeam}
                  onValueChange={(team) => {
                    setOutgoingTeam(team);
                    setValue('outgoingPlayerIds', []);
                  }}
                  excludeTeamId={incomingTeam?.id}
                  placeholder={'Buscar time de saída...'}
                />
              ) : null
            }
            hasTeam={Boolean(outgoingTeam)}
            searchTarget={
              outgoingTeam && outgoingTeam.id !== myTeam?.id
                ? outgoingTeam.name
                : 'seu elenco'
            }
            roster={outgoingRoster}
            isRosterPending={isOutgoingRosterPending}
            value={outgoingPlayerIds}
            onChange={(ids) => setValue('outgoingPlayerIds', ids)}
            error={errors.outgoingPlayerIds?.message}
          />

          <SwapAxis />

          <TradeSidePanel
            label={'Entra do time CPU'}
            labelClassName={'text-success'}
            teamSlot={
              <CpuTeamCombobox
                value={incomingTeam}
                onValueChange={(team) => {
                  setIncomingTeam(team);
                  setValue('incomingPlayerIds', []);
                }}
              />
            }
            hasTeam={Boolean(incomingTeam)}
            searchTarget={incomingTeam?.name ?? 'elenco'}
            roster={incomingRoster}
            isRosterPending={isIncomingRosterPending}
            value={incomingPlayerIds}
            onChange={(ids) => setValue('incomingPlayerIds', ids)}
            error={errors.incomingPlayerIds?.message}
          />
        </div>

        <p
          className={
            'flex items-center gap-2.5 rounded-[10px] border px-3.5 py-3 text-muted-foreground text-xs'
          }
        >
          <CoinsIcon
            aria-hidden={'true'}
            className={'size-4 shrink-0 text-value'}
          />
          {isQuotePending
            ? 'Calculando custo...'
            : describeCpuCost(quote, useCoupon)}
        </p>
      </form>

      <SheetFooter
        className={
          'mt-0 flex-row items-center justify-between gap-4 border-t px-7 py-4'
        }
      >
        <CpuCostSummary
          quote={quote}
          isQuotePending={isQuotePending}
          quoteError={canQuote ? quoteError : null}
          balance={meCoins?.hasTeam ? meCoins.coins : undefined}
          couponBalance={meCoins?.hasTeam ? meCoins.couponBalance : 0}
          useCoupon={useCoupon}
          onUseCouponChange={(checked) => setValue('useCoupon', checked)}
        />
        <Button
          type={'submit'}
          form={FORM_ID}
          size={'lg'}
          disabled={
            isCreating ||
            !canQuote ||
            isQuotePending ||
            Boolean(quoteError) ||
            quote?.sufficientBalance === false ||
            (useCoupon && quote?.couponBalance === 0)
          }
          className={'h-11 shrink-0 px-5.5'}
        >
          {isCreating ? 'Registrando...' : 'Registrar transferência'}
          <CheckIcon />
        </Button>
      </SheetFooter>
    </>
  );
};
