import type { ComponentProps, ReactNode } from 'react';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetFooter,
  BottomSheetHeader,
} from '../bottom-sheet';

// Raiz do wizard mobile: BottomSheet alto. Aceita `handle`, `trigger` ou
// `open`/`onOpenChange`. O conteúdo só monta enquanto o sheet está aberto —
// estado interno do wizard zera sozinho ao fechar.
export const WizardSheet = <Payload,>(
  props: Omit<ComponentProps<typeof BottomSheet<Payload>>, 'size'>,
) => <BottomSheet size={'tall'} {...props} />;

type WizardShellProps = {
  title: string;
  isFirstStep: boolean;
  onBack: () => void;
  stepDots: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
};

// Moldura do wizard (barra, passos, corpo e rodapé). Vai dentro de um
// WizardSheet.
export const WizardShell = ({
  title,
  isFirstStep,
  onBack,
  stepDots,
  footer,
  children,
}: WizardShellProps) => (
  <>
    <BottomSheetHeader
      title={title}
      onBack={onBack}
      isBackDisabled={isFirstStep}
    />
    {stepDots}
    <BottomSheetBody>{children}</BottomSheetBody>
    {footer && <BottomSheetFooter>{footer}</BottomSheetFooter>}
  </>
);
