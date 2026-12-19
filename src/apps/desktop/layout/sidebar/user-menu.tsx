import { ChevronsUpDownIcon, LogOutIcon, UserIcon } from 'lucide-react';
import { Link } from 'react-router';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui';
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
  const { data: seasonsData } = useSeasons();
  const { selectedSeason } = useSelectedSeason();
  const { mutate: selectSeason } = useSelectSeason();

  const handleLogout = () => logout();
  const handleSelectSeason = (seasonId: string) => selectSeason(seasonId);

  const seasons = seasonsData ?? [];

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size={'lg'}
                aria-label={'Minha conta e temporada'}
                className={
                  'h-14 gap-2.5 rounded-xl px-2 data-popup-open:bg-sidebar-accent group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:p-0!'
                }
              />
            }
          >
            <UserAvatar name={user.name} size={'lg'} />
            <div
              className={
                'grid min-w-0 flex-1 gap-0.5 leading-tight group-data-[collapsible=icon]:hidden'
              }
            >
              <span className={'truncate font-semibold text-sm'}>
                {user.name}
              </span>
              {selectedSeason && (
                <span
                  className={
                    'truncate font-medium font-mono text-[11px] text-muted-foreground uppercase tracking-[0.06em]'
                  }
                >
                  {`Temporada ${selectedSeason.name}`}
                </span>
              )}
            </div>
            <ChevronsUpDownIcon
              aria-hidden={true}
              className={
                'ml-auto size-4 text-muted-foreground group-data-[collapsible=icon]:hidden'
              }
            />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            side={'right'}
            align={'end'}
            sideOffset={8}
            className={'w-64'}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className={'p-0 font-normal'}>
                <div className={'flex items-center gap-2.5 px-1.5 py-2'}>
                  <UserAvatar name={user.name} size={'lg'} />
                  <div className={'grid flex-1 text-left leading-tight'}>
                    <span
                      className={'truncate font-medium text-foreground text-sm'}
                    >
                      {user.name}
                    </span>
                    <span
                      className={
                        'truncate text-muted-foreground text-xs capitalize'
                      }
                    >
                      {USER_ROLE[user.role]}
                    </span>
                  </div>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <DropdownMenuItem render={<Link to={'/profile'} />}>
                <UserIcon />
                {'Meu perfil'}
              </DropdownMenuItem>
            </DropdownMenuGroup>

            {selectedSeason && seasons.length > 0 && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel
                    className={
                      'font-semibold text-muted-foreground text-xs uppercase tracking-wide'
                    }
                  >
                    {'Temporada'}
                  </DropdownMenuLabel>
                  <DropdownMenuRadioGroup
                    value={selectedSeason.id}
                    onValueChange={handleSelectSeason}
                  >
                    {seasons.map((season) => (
                      <DropdownMenuRadioItem key={season.id} value={season.id}>
                        {season.name}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuGroup>
              </>
            )}

            <DropdownMenuSeparator />

            <DropdownMenuItem
              variant={'destructive'}
              onClick={handleLogout}
              disabled={isPending}
            >
              <LogOutIcon />
              {'Sair'}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
};
