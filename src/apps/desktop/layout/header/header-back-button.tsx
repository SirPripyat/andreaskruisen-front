import { ChevronLeftIcon } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '@/components';
import type { HeaderBack } from '@/shared/layout';

type HeaderBackButtonProps = {
  back: HeaderBack;
};

const hasHistory = () => (window.history.state?.idx ?? 0) > 0;

export const HeaderBackButton = ({ back }: HeaderBackButtonProps) => {
  const navigate = useNavigate();

  const handleBack = () => (hasHistory() ? navigate(-1) : navigate(back.to));

  return (
    <Button type={'button'} onClick={handleBack} variant="secondary">
      <ChevronLeftIcon
        aria-hidden={true}
        className={'size-5 shrink-0'}
        strokeWidth={2.25}
      />
      <span className={'truncate'}>{back.label}</span>
    </Button>
  );
};
