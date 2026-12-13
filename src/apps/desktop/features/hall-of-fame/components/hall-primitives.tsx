import { ShieldIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import type {
  MatchPlayerOption,
  TeamSummary,
} from '@/features/season/tournaments';
import { cn, getInitials } from '@/lib';
import { KICKER_CLASS } from '../utils';

// Peças pequenas repetidas pelas seções do hall da fama: escudo, avatar,
// títulos de capítulo/seção, tabela e estados vazio/erro.

type TeamCrestProps = {
  team: TeamSummary;
  className?: string;
};

export const TeamCrest = ({ team, className }: TeamCrestProps) => (
  <span
    className={cn(
      'grid size-9 shrink-0 place-items-center overflow-hidden rounded-[10px] bg-muted',
      className,
    )}
  >
    {team.crestUrl ? (
      <img
        src={team.crestUrl}
        alt={''}
        className={'size-full object-contain p-1'}
        onError={(event) => {
          event.currentTarget.style.visibility = 'hidden';
        }}
      />
    ) : (
      <ShieldIcon
        className={'size-4 text-muted-foreground'}
        aria-hidden={true}
      />
    )}
  </span>
);

type PlayerAvatarProps = {
  player: MatchPlayerOption;
  className?: string;
};

export const PlayerAvatar = ({ player, className }: PlayerAvatarProps) => (
  <span
    className={cn(
      'relative grid size-8.5 shrink-0 place-items-center overflow-hidden rounded-full border bg-muted font-semibold text-muted-foreground text-xs',
      className,
    )}
  >
    {getInitials(player.name)}
    {player.photoUrl && (
      <img
        src={player.photoUrl}
        alt={''}
        className={'absolute inset-0 size-full object-cover'}
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      />
    )}
  </span>
);

type InitialsAvatarProps = {
  name: string;
  className?: string;
};

export const InitialsAvatar = ({ name, className }: InitialsAvatarProps) => (
  <span
    className={cn(
      'grid size-8.5 shrink-0 place-items-center rounded-full border bg-muted font-semibold text-muted-foreground text-xs',
      className,
    )}
  >
    {getInitials(name)}
  </span>
);

export const MineBadge = ({ label = 'Você' }: { label?: string }) => (
  <span
    className={
      'inline-flex h-5.5 shrink-0 items-center rounded-full bg-accent-surface px-2 font-semibold text-[11px] text-accent'
    }
  >
    {label}
  </span>
);

type ChapterHeadingProps = {
  id: string;
  number: string;
  kicker: string;
  title: string;
};

// Abertura de cada uma das 4 seções grandes da página.
export const ChapterHeading = ({
  id,
  number,
  kicker,
  title,
}: ChapterHeadingProps) => (
  <div id={id} className={'flex scroll-mt-24 items-end gap-4 border-t pt-6'}>
    <span
      aria-hidden={true}
      className={
        'font-black font-display text-[56px] text-border-strong leading-[0.8]'
      }
    >
      {number}
    </span>
    <div className={'flex flex-col gap-1.5'}>
      <span className={cn(KICKER_CLASS, 'text-muted-foreground')}>
        {kicker}
      </span>
      <h2
        className={
          'font-black font-display text-[40px] uppercase leading-[0.9]'
        }
      >
        {title}
      </h2>
    </div>
  </div>
);

type SectionHeadingProps = {
  title: string;
  caption?: string;
};

// Mesmo título de seção da tela de Torneios: display + legenda mono +
// filete até a borda.
export const SectionHeading = ({ title, caption }: SectionHeadingProps) => (
  <div className={'flex flex-wrap items-center gap-x-2.5 gap-y-1'}>
    <h3
      className={
        'font-display font-extrabold text-[22px] uppercase tracking-wide'
      }
    >
      {title}
    </h3>
    {caption && (
      <span className={'font-mono text-muted-foreground text-xs'}>
        {caption}
      </span>
    )}
    <span className={'h-px min-w-6 flex-1 bg-border'} />
  </div>
);

export const EmptyNote = ({ children }: { children: ReactNode }) => (
  <p
    className={
      'rounded-2xl border border-border-strong border-dashed p-7 text-center text-muted-foreground text-sm'
    }
  >
    {children}
  </p>
);

export const ErrorNote = ({ children }: { children: ReactNode }) => (
  <p className={'text-destructive text-sm'}>{children}</p>
);

export type HallTableColumn = {
  label: string;
  className?: string;
};

type HallTableProps = {
  columns: HallTableColumn[];
  children: ReactNode;
};

export const HallTable = ({ columns, children }: HallTableProps) => (
  <div className={'overflow-x-auto rounded-2xl border'}>
    <table className={'w-full border-separate border-spacing-0'}>
      <thead>
        <tr
          className={
            '[&>th]:border-b [&>th]:bg-muted/40 [&>th]:px-4 [&>th]:py-2.5 [&>th]:font-mono [&>th]:font-semibold [&>th]:text-[10px] [&>th]:text-muted-foreground [&>th]:uppercase [&>th]:tracking-[0.08em]'
          }
        >
          {columns.map((column) => (
            <th
              key={column.label}
              scope={'col'}
              className={cn('text-left', column.className)}
            >
              {column.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className={'[&>tr:last-child>*]:border-b-0'}>{children}</tbody>
    </table>
  </div>
);

// Célula padrão das tabelas — com a linha do usuário destacada.
export const getCellClass = (isMine = false) =>
  cn('border-b px-4 py-2.5 text-sm', isMine && 'bg-accent-surface/60');

export const getRankClass = (rank: number, tone = 'text-value') =>
  cn(
    'text-center font-mono font-semibold',
    rank <= 3 ? tone : 'text-muted-foreground',
  );
