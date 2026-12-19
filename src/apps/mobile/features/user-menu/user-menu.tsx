import { CheckIcon, LogOutIcon, UserIcon } from 'lucide-react';
import { Link } from 'react-router';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetHeader,
} from '@/apps/mobile/components';
import { Button, Skeleton } from '@/components/ui';
import {
  useSeasons,
  useSelectedSeason,
  useSelectSeason,
} from '@/features/admin/seasons';
import { type Me, useLogout } from '@/features/auth';
import { USER_ROLE, UserAvatar } from '@/shared/features/user-menu';

type UserMenuProps = {
  user: Omit<Me, 'id'>;
};

export const UserMenu = ({ user }: UserMenuProps) => {
  const { mutate: logout, isPending } = useLogout();
  const { data: seasonsData, isPending: isSeasonsPending } = useSeasons();
  const { selectedSeason, isPending: isSelectedSeasonPending } =
    useSelectedSeason();
  const { mutate: selectSeason } = useSelectSeason();

  const handleLogout = () => logout();

  const seasons = seasonsData ?? [];
  const isSeasonSwitcherPending = isSeasonsPending || isSelectedSeasonPending;

  return (
    <BottomSheet
      trigger={
        <Button
          variant={'ghost'}
          size={'icon'}
          aria-label={'Minha conta e temporada'}
          className={'size-10 rounded-full p-0'}
        >
          <UserAvatar name={user.name} size={'lg'} />
        </Button>
      }
    >
      <BottomSheetHeader title={'Minha conta'} />

      <BottomSheetBody className={'flex flex-col gap-4 pb-4'}>
        <div className={'flex items-center gap-3'}>
          <UserAvatar name={user.name} size={'lg'} />
          <div className={'grid flex-1 text-left leading-tight'}>
            <span className={'truncate text-sm font-medium'}>{user.name}</span>
            <span
              className={'truncate text-xs text-muted-foreground capitalize'}
            >
              {USER_ROLE[user.role]}
            </span>
          </div>
        </div>

        <div
          className={
            'divide-y divide-border overflow-hidden rounded-xl border bg-card'
          }
        >
          <Link
            to={'/profile'}
            className={'flex items-center gap-3 px-3 py-2.5 active:bg-muted/60'}
          >
            <span
              className={
                'flex size-7 shrink-0 items-center justify-center rounded-md bg-accent-surface text-accent'
              }
            >
              <UserIcon className={'size-4'} />
            </span>
            <span className={'flex-1 text-sm'}>Meu perfil</span>
          </Link>
        </div>

        {isSeasonSwitcherPending ? (
          <Skeleton className={'h-20 w-full rounded-xl'} />
        ) : selectedSeason && seasons.length > 0 ? (
          <div className={'flex flex-col gap-1.5'}>
            <p
              className={
                'px-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase'
              }
            >
              Temporada
            </p>
            <div
              className={
                'divide-y divide-border overflow-hidden rounded-xl border bg-card'
              }
            >
              {seasons.map((season) => (
                <Button
                  variant={'unstyled'}
                  key={season.id}
                  type={'button'}
                  className={
                    'flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-medium active:bg-muted/60'
                  }
                  onClick={() => selectSeason(season.id)}
                >
                  {season.name}
                  {season.id === selectedSeason.id && (
                    <CheckIcon className={'size-4 text-muted-foreground'} />
                  )}
                </Button>
              ))}
            </div>
          </div>
        ) : null}

        <Button
          variant={'destructive'}
          disabled={isPending}
          onClick={handleLogout}
        >
          <LogOutIcon />
          Sair
        </Button>
      </BottomSheetBody>
    </BottomSheet>
  );
};
