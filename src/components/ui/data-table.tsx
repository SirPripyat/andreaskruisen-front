import type {
  CellContext,
  Column,
  Table as TanstackTable,
} from '@tanstack/react-table';
import { flexRender } from '@tanstack/react-table';
import { cn } from 'cn';
import {
  ArrowDownIcon,
  ArrowUpDownIcon,
  ArrowUpIcon,
  CircleAlertIcon,
  InboxIcon,
} from 'lucide-react';
import { Fragment, type ReactNode } from 'react';
import { formatNumber, getErrorMessage } from '@/lib';
import { Button } from './button';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from './pagination';
import { Skeleton } from './skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './table';

declare module '@tanstack/react-table' {
  // Declaration merging is the only way to extend a library's generic
  // interface, so `interface` is required here instead of `type`.
  interface ColumnMeta<TData, TValue> {
    // Aplicado no cabeçalho e nas células da coluna.
    className?: string;
    // Classes por célula, calculadas a partir da linha (ex.: cor de saldo).
    cellClassName?: (context: CellContext<TData, TValue>) => string | undefined;
  }
}

// Linha divisória renderizada antes de uma linha (ex.: faixas da tabela).
export type DataTableGroupRow = { label: ReactNode; className?: string };

const HEAD_CLASS =
  'h-auto border-b bg-muted/40 px-2.5 py-2.5 font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.08em]';
const CELL_CLASS = 'px-2.5 py-2 text-[13px] tabular-nums';

type DataTableProps<TData> = {
  table: TanstackTable<TData>;
  isPending?: boolean;
  isError?: boolean;
  error?: unknown;
  errorMessage?: string;
  emptyMessage?: string;
  skeletonRowCount?: number;
  className?: string;
  // Classes extras por linha (ex.: destacar o elenco do usuário).
  getRowClassName?: (row: TData) => string | undefined;
  // Classes extras do cabeçalho, aplicadas por cima do estilo padrão.
  headClassName?: string;
  striped?: boolean;
  // Sem borda/arredondamento quando o container já desenha o card.
  bordered?: boolean;
  getGroupRow?: (row: TData, index: number) => DataTableGroupRow | undefined;
};

export const DataTable = <TData,>({
  table,
  isPending,
  isError,
  error,
  errorMessage = 'Não foi possível carregar os dados.',
  emptyMessage = 'Nenhum dado encontrado.',
  skeletonRowCount = 5,
  className,
  getRowClassName,
  headClassName,
  striped = false,
  bordered = true,
  getGroupRow,
}: DataTableProps<TData>) => {
  const columnCount = table.getAllLeafColumns().length;
  const rows = table.getRowModel().rows;

  return (
    <div className={cn(bordered && 'overflow-hidden rounded-xl border')}>
      <Table className={className}>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className={cn(
                    HEAD_CLASS,
                    header.column.columnDef.meta?.className,
                    headClassName,
                  )}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {isPending &&
            Array.from(
              { length: skeletonRowCount },
              (_, index) => `skeleton-row-${index}`,
            ).map((rowKey) => (
              <TableRow key={rowKey}>
                {table.getAllLeafColumns().map((column) => (
                  <TableCell
                    key={column.id}
                    className={cn(CELL_CLASS, column.columnDef.meta?.className)}
                  >
                    <Skeleton className="h-5 w-full max-w-32" />
                  </TableCell>
                ))}
              </TableRow>
            ))}

          {!isPending && isError && (
            <TableRow>
              <TableCell colSpan={columnCount} className="h-32 text-center">
                <div className="flex flex-col items-center justify-center gap-2 text-destructive">
                  <CircleAlertIcon className="size-5" />
                  <span className="text-sm">
                    {getErrorMessage(error, errorMessage)}
                  </span>
                </div>
              </TableCell>
            </TableRow>
          )}

          {!isPending && !isError && rows.length === 0 && (
            <TableRow>
              <TableCell colSpan={columnCount} className="h-32 text-center">
                <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                  <InboxIcon className="size-5" />
                  <span className="text-sm">{emptyMessage}</span>
                </div>
              </TableCell>
            </TableRow>
          )}

          {!isPending &&
            !isError &&
            rows.map((row, index) => {
              const groupRow = getGroupRow?.(row.original, index);

              return (
                <Fragment key={row.id}>
                  {groupRow && (
                    <TableRow className={'hover:bg-transparent'}>
                      <TableCell
                        colSpan={columnCount}
                        className={cn(
                          'bg-background/60 px-3.5 py-1.5 font-mono font-semibold text-[10px] uppercase tracking-wider',
                          groupRow.className,
                        )}
                      >
                        {groupRow.label}
                      </TableCell>
                    </TableRow>
                  )}
                  <TableRow
                    className={cn(
                      'hover:bg-muted/30',
                      striped && index % 2 === 1 && 'bg-muted/40',
                      getRowClassName?.(row.original),
                    )}
                  >
                    {row.getVisibleCells().map((cell) => {
                      const meta = cell.column.columnDef.meta;

                      return (
                        <TableCell
                          key={cell.id}
                          className={cn(
                            CELL_CLASS,
                            meta?.className,
                            meta?.cellClassName?.(cell.getContext()),
                          )}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                </Fragment>
              );
            })}
        </TableBody>
      </Table>
    </div>
  );
};

type DataTableColumnHeaderProps<TData, TValue> = {
  column: Column<TData, TValue>;
  children: ReactNode;
};

export const DataTableColumnHeader = <TData, TValue>({
  column,
  children,
}: DataTableColumnHeaderProps<TData, TValue>) => {
  if (!column.getCanSort()) {
    return <>{children}</>;
  }

  const sorted = column.getIsSorted();

  return (
    <Button
      variant={'unstyled'}
      type="button"
      onClick={column.getToggleSortingHandler()}
      className={cn(
        'inline-flex items-center gap-1 hover:text-foreground',
        sorted && 'text-accent',
      )}
    >
      {children}
      {sorted === 'asc' && <ArrowUpIcon className="size-3.5" />}
      {sorted === 'desc' && <ArrowDownIcon className="size-3.5" />}
      {!sorted && (
        <ArrowUpDownIcon className="size-3.5 text-muted-foreground/50" />
      )}
    </Button>
  );
};

type DataTablePaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
};

export const DataTablePagination = ({
  page,
  totalPages,
  onPageChange,
  className,
}: DataTablePaginationProps) => {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className={cn('flex items-center justify-between', className)}>
      <span className="text-muted-foreground text-sm">
        Página {formatNumber(page)} de {formatNumber(totalPages)}
      </span>
      <Pagination className="mx-0 w-fit">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              text="Anterior"
              onClick={(event) => {
                event.preventDefault();
                onPageChange(Math.max(1, page - 1));
              }}
              aria-disabled={page === 1}
              className={cn(
                'text-accent hover:bg-accent/10 hover:text-accent',
                page === 1 && 'pointer-events-none opacity-50',
              )}
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              href="#"
              text="Próxima"
              onClick={(event) => {
                event.preventDefault();
                onPageChange(Math.min(totalPages, page + 1));
              }}
              aria-disabled={page === totalPages}
              className={cn(
                'text-accent hover:bg-accent/10 hover:text-accent',
                page === totalPages && 'pointer-events-none opacity-50',
              )}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};
