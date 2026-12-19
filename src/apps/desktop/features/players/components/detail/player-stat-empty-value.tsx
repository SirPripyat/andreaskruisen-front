import { cn } from '@/lib';
import { TILE_VALUE_CLASS } from '../../utils';

export const PlayerStatEmptyValue = () => (
  <span className={cn(TILE_VALUE_CLASS, 'text-muted-foreground')}>{'—'}</span>
);
