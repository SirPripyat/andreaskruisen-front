import {
  AlertTriangleIcon,
  CheckIcon,
  CircleAlertIcon,
  InfoIcon,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { cn } from '@/lib';

type MatchFootStatusTone = 'error' | 'warning' | 'success' | 'info';

const TONE_CLASSES: Record<MatchFootStatusTone, string> = {
  error: 'font-medium text-critical',
  warning: 'text-value',
  success: 'text-success',
  info: 'text-muted-foreground',
};

const TONE_ICONS: Record<
  MatchFootStatusTone,
  ComponentType<{ className?: string; 'aria-hidden'?: 'true' }>
> = {
  error: CircleAlertIcon,
  warning: AlertTriangleIcon,
  success: CheckIcon,
  info: InfoIcon,
};

type MatchFootStatusProps = {
  tone: MatchFootStatusTone;
  text: string;
};

export const MatchFootStatus = ({ tone, text }: MatchFootStatusProps) => {
  const Icon = TONE_ICONS[tone];

  return (
    <span
      role={tone === 'error' ? 'alert' : undefined}
      className={cn(
        'flex min-w-0 items-center gap-2 text-[13px]',
        TONE_CLASSES[tone],
      )}
    >
      <Icon aria-hidden={'true'} className={'size-3.5 shrink-0'} />
      <span className={'truncate'}>{text}</span>
    </span>
  );
};
