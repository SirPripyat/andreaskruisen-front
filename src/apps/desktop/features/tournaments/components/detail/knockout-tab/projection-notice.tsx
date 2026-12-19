import { InfoIcon } from 'lucide-react';
import type { Tournament } from '@/features/season/tournaments';

type ProjectionNoticeProps = {
  format: Tournament['format'];
};

export const ProjectionNotice = ({ format }: ProjectionNoticeProps) => (
  <div
    className={
      'flex items-center gap-3 rounded-xl border border-info/25 bg-info-surface/60 px-4 py-3 text-sm'
    }
  >
    <InfoIcon className={'size-4.5 shrink-0 text-info'} />
    <span>
      {'O mata-mata ainda não foi gerado. Este é o chaveamento '}
      <strong>
        {`previsto para quando a ${format === 'CHAMPIONS' ? 'fase de liga' : 'fase de grupos'} terminar`}
      </strong>
      {' — os confrontos são definidos ao avançar a fase.'}
    </span>
  </div>
);
