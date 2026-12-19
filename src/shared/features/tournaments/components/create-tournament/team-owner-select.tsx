import { SelectOptions, toSelectOptions } from '@/components/ui';
import { useUsers } from '@/features/admin/users';

export const CPU_OPTION = 'cpu';

// Dono (participante) de um time do elenco — "CPU" quando ninguém joga com
// ele. Um participante só pode ter um time, por isso usedOwnerIds.
export const TeamOwnerSelect = ({
  teamId,
  ownerId,
  usedOwnerIds,
  onOwnerChange,
  triggerClassName,
}: {
  teamId: string;
  ownerId?: string;
  usedOwnerIds: Set<string>;
  onOwnerChange: (teamId: string, ownerId: string | undefined) => void;
  triggerClassName?: string;
}) => {
  const { data: users } = useUsers();

  return (
    <SelectOptions
      value={ownerId ?? CPU_OPTION}
      onValueChange={(value) =>
        onOwnerChange(teamId, value === CPU_OPTION ? undefined : value)
      }
      options={toSelectOptions(
        { value: CPU_OPTION, label: 'CPU' },
        users,
        (user) => ({
          value: user.id,
          label: user.name,
          disabled: usedOwnerIds.has(user.id) && user.id !== ownerId,
        }),
      )}
      triggerClassName={triggerClassName}
    />
  );
};
