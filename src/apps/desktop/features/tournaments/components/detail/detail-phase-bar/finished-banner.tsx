import { CheckIcon } from 'lucide-react';
import type { TournamentDetail } from '@/features/season/tournaments';
import { getFinishedBannerText } from '../../../utils';

type FinishedBannerProps = {
  champion: TournamentDetail['champion'];
};

export const FinishedBanner = ({ champion }: FinishedBannerProps) => (
  <section
    className={
      'flex items-center gap-2.5 rounded-[14px] border border-success/50 bg-success-surface px-4.5 py-3.5 font-semibold text-sm text-success'
    }
  >
    <CheckIcon className={'size-4 shrink-0'} />
    {getFinishedBannerText(champion)}
  </section>
);
