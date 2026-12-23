import { CoinsIcon, MinusIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui';
import { cn, formatNumber } from '@/lib';

const STEP = 100;

type CoinDirection = 'pay' | 'receive' | 'none';

const DIRECTIONS: { value: CoinDirection; label: string }[] = [
  { value: 'pay', label: 'Eu pago' },
  { value: 'receive', label: 'Eu recebo' },
  { value: 'none', label: 'Sem moedas' },
];

const toDirection = (value: number | undefined): CoinDirection => {
  if (value === undefined) return 'none';
  return value < 0 ? 'receive' : 'pay';
};

type CoinsSectionProps = {
  // Positivo: meu time paga. Negativo: recebe. undefined: sem moedas.
  value: number | undefined;
  onChange: (value: number | undefined) => void;
  balance: number | undefined;
  referenceText: string;
  // Valor sugerido pela referência de mercado (sempre "eu pago").
  referenceCost: number | null;
};

export const CoinsSection = ({
  value,
  onChange,
  balance,
  referenceText,
  referenceCost,
}: CoinsSectionProps) => {
  const [direction, setDirection] = useState<CoinDirection>(() =>
    toDirection(value),
  );
  const amount = Math.abs(value ?? 0);
  const isNone = direction === 'none';
  const signed = direction === 'receive' ? -amount : amount;
  const balanceAfter =
    balance === undefined ? undefined : balance - (isNone ? 0 : signed);

  const emit = (nextDirection: CoinDirection, nextAmount: number) => {
    setDirection(nextDirection);
    if (nextDirection === 'none') return onChange(undefined);
    onChange(nextDirection === 'receive' ? -nextAmount : nextAmount);
  };

  return (
    <section
      aria-labelledby={'negotiate-coins-title'}
      className={'flex flex-col gap-3 rounded-[14px] border p-4'}
    >
      <div className={'flex items-center justify-between gap-3'}>
        <h3
          id={'negotiate-coins-title'}
          className={
            'flex items-center gap-2 font-bold font-display text-lg uppercase tracking-[0.02em]'
          }
        >
          <CoinsIcon aria-hidden={'true'} className={'size-4 text-value'} />
          {'Moedas'}
        </h3>
        {balance !== undefined && balanceAfter !== undefined && (
          <span className={'font-mono text-muted-foreground text-xs'}>
            {'Seu saldo '}
            <span className={'text-foreground'}>{formatNumber(balance)}</span>
            {' · depois do aceite '}
            <span
              className={cn(
                'text-foreground',
                balanceAfter < 0 && 'text-critical',
                balanceAfter > balance && 'text-success',
              )}
            >
              {formatNumber(balanceAfter)}
            </span>
          </span>
        )}
      </div>

      <div className={'flex flex-wrap items-center gap-3'}>
        <div
          role={'radiogroup'}
          aria-label={'Direção das moedas'}
          className={'flex gap-1 rounded-full border bg-background p-1'}
        >
          {DIRECTIONS.map((option) => (
            <Button
              key={option.value}
              variant={'unstyled'}
              type={'button'}
              role={'radio'}
              aria-checked={direction === option.value}
              onClick={() => emit(option.value, amount)}
              className={cn(
                'h-8 rounded-full px-3.5 text-[13px] transition-colors',
                direction === option.value
                  ? 'bg-foreground text-background'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {option.label}
            </Button>
          ))}
        </div>

        <div
          className={cn(
            'flex items-center gap-2',
            isNone && 'pointer-events-none opacity-40',
          )}
        >
          <Button
            type={'button'}
            variant={'outline'}
            size={'icon-lg'}
            aria-label={`Diminuir ${STEP} moedas`}
            disabled={isNone || amount === 0}
            onClick={() => emit(direction, Math.max(0, amount - STEP))}
            className={'size-10'}
          >
            <MinusIcon />
          </Button>
          <label htmlFor={'negotiate-coin-amount'} className={'sr-only'}>
            {'Quantidade de moedas'}
          </label>
          <input
            id={'negotiate-coin-amount'}
            type={'number'}
            min={0}
            inputMode={'numeric'}
            disabled={isNone}
            value={isNone ? '' : amount}
            placeholder={'—'}
            onChange={(event) =>
              emit(
                direction,
                Math.max(0, Math.trunc(Number(event.target.value))),
              )
            }
            className={
              'h-10 w-28 rounded-lg border border-border-strong bg-surface px-3 text-center font-mono font-semibold text-base tabular-nums outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-inner-spin-button]:appearance-none'
            }
          />
          <Button
            type={'button'}
            variant={'outline'}
            size={'icon-lg'}
            aria-label={`Aumentar ${STEP} moedas`}
            disabled={isNone}
            onClick={() => emit(direction, amount + STEP)}
            className={'size-10'}
          >
            <PlusIcon />
          </Button>
        </div>
      </div>

      <div
        className={
          'flex items-center justify-between gap-3 rounded-[10px] bg-surface-raised px-3 py-2.5'
        }
      >
        <span className={'text-muted-foreground text-xs'}>{referenceText}</span>
        {referenceCost !== null && referenceCost > 0 && (
          <Button
            type={'button'}
            variant={'outline'}
            size={'sm'}
            onClick={() => emit('pay', referenceCost)}
            className={'shrink-0 bg-transparent text-xs'}
          >
            {'Usar referência'}
          </Button>
        )}
      </div>
    </section>
  );
};
