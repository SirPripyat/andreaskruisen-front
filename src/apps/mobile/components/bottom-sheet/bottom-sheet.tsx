import { ChevronLeftIcon, XIcon } from 'lucide-react';
import type { ComponentProps, ReactElement, ReactNode } from 'react';
import {
  Button,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui';
import { cn } from '@/lib';

type BottomSheetSize = 'auto' | 'tall';

const BOTTOM_SHEET_SIZE_CLASSES: Record<BottomSheetSize, string> = {
  auto: 'h-auto max-h-[90%]',
  tall: 'h-[90%]',
};

type BottomSheetProps<Payload> = Omit<
  ComponentProps<typeof Sheet<Payload>>,
  'children'
> & {
  trigger?: ReactElement;
  // auto: cresce com o conteúdo (ações, menus); tall: 90% (wizards, filtros, listas).
  size?: BottomSheetSize;
  className?: string;
  // Função recebe o payload do `handle.openWithPayload(data)`.
  children: ReactNode | ((payload: Payload | undefined) => ReactNode);
};

// Bottom sheet padrão do app mobile. Anatomia fixa:
// BottomSheetHeader (barra ‹ título ✕) → BottomSheetBody → BottomSheetFooter.
// Aceita `handle` (abre de fora sem state), `trigger` ou `open`/`onOpenChange`.
// O conteúdo só monta enquanto o sheet está aberto.
export const BottomSheet = <Payload,>({
  trigger,
  size = 'auto',
  className,
  children,
  ...props
}: BottomSheetProps<Payload>) => {
  const renderContent = (content: ReactNode) => (
    <>
      {trigger && <SheetTrigger handle={props.handle} render={trigger} />}
      <SheetContent
        side={'bottom'}
        showCloseButton={false}
        className={cn(
          'gap-0 rounded-t-2xl p-0 pb-[env(safe-area-inset-bottom)]',
          BOTTOM_SHEET_SIZE_CLASSES[size],
          className,
        )}
      >
        {content}
      </SheetContent>
    </>
  );

  return (
    <Sheet {...props}>
      {typeof children === 'function'
        ? ({ payload }) => renderContent(children(payload))
        : renderContent(children)}
    </Sheet>
  );
};

type BottomSheetHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  // Mostra o ‹ quando informado (wizards, telas internas do sheet).
  onBack?: () => void;
  isBackDisabled?: boolean;
  // Ação de texto à direita (ex.: "Limpar"); o ✕ passa para a esquerda.
  action?: ReactNode;
};

const BottomSheetClose = () => (
  <SheetClose
    render={
      <Button
        type={'button'}
        variant={'ghost'}
        size={'icon-lg'}
        aria-label={'Fechar'}
        className={'size-10 justify-self-center'}
      />
    }
  >
    <XIcon className={'size-6'} />
  </SheetClose>
);

export const BottomSheetHeader = ({
  title,
  description,
  onBack,
  isBackDisabled,
  action,
}: BottomSheetHeaderProps) => (
  <header
    className={cn(
      'grid min-h-12 shrink-0 items-center gap-1 border-b px-1.5 py-1.5',
      action
        ? 'grid-cols-[4.5rem_1fr_4.5rem]'
        : 'grid-cols-[2.5rem_1fr_2.5rem]',
    )}
  >
    {action && !onBack ? (
      <div className={'flex'}>
        <BottomSheetClose />
      </div>
    ) : onBack ? (
      <Button
        type={'button'}
        variant={'ghost'}
        size={'icon-lg'}
        aria-label={'Voltar'}
        disabled={isBackDisabled}
        onClick={onBack}
        className={'size-10 justify-self-center'}
      >
        <ChevronLeftIcon className={'size-6'} />
      </Button>
    ) : (
      <span aria-hidden={true} />
    )}

    <div className={'flex min-w-0 flex-col items-center text-center'}>
      <SheetTitle
        className={
          'w-full truncate font-display font-semibold text-lg leading-tight'
        }
      >
        {title}
      </SheetTitle>
      {description && (
        <SheetDescription
          className={'w-full truncate text-muted-foreground text-sm'}
        >
          {description}
        </SheetDescription>
      )}
    </div>

    {action ? (
      <div className={'flex justify-end'}>{action}</div>
    ) : (
      <BottomSheetClose />
    )}
  </header>
);

export const BottomSheetBody = ({
  className,
  ...props
}: ComponentProps<'div'>) => (
  <div
    className={cn('min-h-0 flex-1 overflow-y-auto px-4 py-3', className)}
    {...props}
  />
);

export const BottomSheetFooter = ({
  className,
  ...props
}: ComponentProps<'footer'>) => (
  <footer
    className={cn('flex shrink-0 gap-2 border-t p-4', className)}
    {...props}
  />
);
