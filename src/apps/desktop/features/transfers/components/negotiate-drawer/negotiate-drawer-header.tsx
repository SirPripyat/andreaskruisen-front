import { XIcon } from 'lucide-react';
import {
  Button,
  SheetClose,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui';
import {
  MARKET_OPERATIONS,
  type NegotiateMode,
} from '@/shared/features/transfers';
import { NegotiateModeSwitch } from './negotiate-mode-switch';

const MODE_HINT: Record<NegotiateMode, string> = {
  direct:
    'Fica pendente até o outro técnico aceitar · aceita jogadores, moedas e cláusulas',
  cpu: 'Acontece na hora · custo pela diferença de overall · aceita cupom de isenção',
};

type NegotiateDrawerHeaderProps = {
  kicker: string;
  mode: NegotiateMode;
  // Outro lado já definido de fora (CPU ou participante, nunca os dois):
  // no lugar do seletor de modo, só um selo.
  modeLocked: boolean;
  onModeChange: (mode: NegotiateMode) => void;
};

export const NegotiateDrawerHeader = ({
  kicker,
  mode,
  modeLocked,
  onModeChange,
}: NegotiateDrawerHeaderProps) => {
  const operation = MARKET_OPERATIONS.find(
    (candidate) => candidate.mode === mode,
  );

  return (
    <SheetHeader className={'gap-3.5 border-b px-7 pt-6 pb-5'}>
      <div className={'flex items-center justify-between gap-4'}>
        <div className={'flex flex-col gap-0.5'}>
          <span
            className={
              'font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]'
            }
          >
            {kicker}
          </span>
          <SheetTitle
            className={
              'font-display font-extrabold text-[34px] uppercase leading-none tracking-[0.01em]'
            }
          >
            {'Negociar'}
          </SheetTitle>
        </div>
        <SheetClose
          render={
            <Button
              variant={'outline'}
              size={'icon-lg'}
              aria-label={'Fechar'}
              className={'size-10 bg-transparent text-muted-foreground'}
            />
          }
        >
          <XIcon className={'size-4.5'} />
        </SheetClose>
      </div>

      {modeLocked && operation ? (
        <span
          className={
            'flex h-10 w-fit items-center gap-2 rounded-full bg-foreground px-4 font-semibold text-background text-sm'
          }
        >
          <operation.icon aria-hidden={true} className={'size-4'} />
          {operation.title}
        </span>
      ) : (
        <NegotiateModeSwitch mode={mode} onModeChange={onModeChange} />
      )}

      <SheetDescription className={'font-mono text-muted-foreground text-xs'}>
        {MODE_HINT[mode]}
      </SheetDescription>
    </SheetHeader>
  );
};
