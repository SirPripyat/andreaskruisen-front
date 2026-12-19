import { TeamCrest, type TeamCrestSize } from './team-crest';

type Size = 'sm' | 'md' | 'lg' | 'xl';

const CREST_SIZE: Record<Size, TeamCrestSize> = {
  sm: 'xs',
  md: 'sm',
  lg: 'md',
  xl: 'lg',
};

type TeamCellProps = {
  crestUrl: string;
  name: string;
  size?: Size;
  leagueName?: string;
  formation?: string | null;
};

export const TeamCell = ({
  crestUrl,
  name,
  size = 'md',
  leagueName,
  formation,
}: TeamCellProps) => {
  return (
    <div className={'flex items-center gap-2'}>
      <TeamCrest crestUrl={crestUrl} size={CREST_SIZE[size]} />
      <div className="flex flex-col gap-1">
        <span>{name}</span>

        {leagueName && (
          <div
            className={
              'flex items-center gap-1.5 text-muted-foreground text-xs'
            }
          >
            <span>{leagueName}</span>
            <span>·</span>
            <span className={'font-mono'}>{formation ?? 'Sem formação'}</span>
          </div>
        )}
      </div>
    </div>
  );
};
