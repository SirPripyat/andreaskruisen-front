import type { PlayerMovement } from '../../utils';
import { PlayerMovementRow } from './player-movement-row';

type PlayerMovementsListProps = {
  movements: PlayerMovement[];
};

export const PlayerMovementsList = ({
  movements,
}: PlayerMovementsListProps) => {
  if (movements.length === 0)
    return (
      <p className={'text-muted-foreground text-sm'}>
        {'Nenhuma transferência ainda.'}
      </p>
    );

  return (
    <ul className={'flex flex-col divide-y'}>
      {movements.map((movement) => (
        <PlayerMovementRow key={movement.key} movement={movement} />
      ))}
    </ul>
  );
};
