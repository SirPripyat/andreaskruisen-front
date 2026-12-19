import { ChevronLeftIcon } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '@/components/ui';
import type { HeaderBack } from '@/shared/layout';

type HeaderBackButtonProps = {
  back: HeaderBack;
};

const hasHistory = () => (window.history.state?.idx ?? 0) > 0;

export const HeaderBackButton = ({ back }: HeaderBackButtonProps) => {
  const navigate = useNavigate();

  const handleBack = () => (hasHistory() ? navigate(-1) : navigate(back.to));

  return (
    <Button
      variant={'unstyled'}
      type={'button'}
      onClick={handleBack}
      className={
        'flex h-9 min-w-0 items-center gap-0.5 rounded-full bg-muted/70 pr-3.5 pl-2 font-medium text-[15px] transition-transform active:scale-95'
      }
    >
      <ChevronLeftIcon
        aria-hidden={true}
        className={'size-5.5 shrink-0'}
        strokeWidth={2.25}
      />
      <span className={'truncate'}>{back.label}</span>
    </Button>
  );
};
