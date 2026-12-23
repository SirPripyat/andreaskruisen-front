import { useUsers } from '@/features/admin/users';
import { cn } from '@/lib';

type TeamOwnerNameProps = {
  ownerId?: string;
  className?: string;
};

// Nome do participante dono do time no elenco. Sem dono não mostra nada.
export const TeamOwnerName = ({ ownerId, className }: TeamOwnerNameProps) => {
  const { data: users } = useUsers();
  const name = ownerId && users?.find((user) => user.id === ownerId)?.name;
  if (!name) return null;

  return (
    <span className={cn('shrink-0 truncate font-medium text-xs', className)}>
      {name}
    </span>
  );
};
