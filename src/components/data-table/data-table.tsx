import type React from 'react';

import {
  type ColumnDef,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFacetedMinMaxValues,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getSortedRowModel,
  type RowData,
  type SortingState,
  useReactTable
} from '@tanstack/react-table';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { useState } from 'react';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select';
    colSpan?: number;
    align?: 'left' | 'center' | 'right';
    width?: string | number;
    minWidth?: string | number;
    maxWidth?: string | number;
    headerClassName?: string;
    cellClassName?: string;
    sortable?: boolean;
    resizable?: boolean;
    sticky?: 'left' | 'right';
    truncate?: boolean;
    wrap?: boolean;
    priority?: number; // for responsive hiding
    headerAlign?: 'left' | 'center' | 'right';
    tooltip?: string;
    format?: (value: any) => string;
    backgroundColor?: string;
    textColor?: string;
    fontWeight?: 'normal' | 'medium' | 'semibold' | 'bold';
    fontSize?: 'xs' | 'sm' | 'base' | 'lg' | 'xl';
  }
}

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  initialSorting?: SortingState;
  enableFilters?: boolean;
  filterComponent?: React.ComponentType<{ columns: ColumnDef<TData, TValue>[]; table: any }>;
  emptyMessage?: string;
  className?: string;
  striped?: boolean;
  bordered?: boolean;
  compact?: boolean;
  hoverable?: boolean;
  stickyHeader?: boolean;
  maxHeight?: string;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  initialSorting = [],
  enableFilters = false,
  filterComponent: FilterComponent,
  emptyMessage = 'No results.',
  className,
  striped = false,
  bordered = false,
  compact = false,
  hoverable = true,
  stickyHeader = false,
  maxHeight
}: DataTableProps<TData, TValue>) {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [sorting, setSorting] = useState<SortingState>(initialSorting);

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnFilters
    },
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues(),
    onSortingChange: setSorting,
    enableSortingRemoval: false
  });

  const getAlignmentClass = (align?: string) => {
    switch (align) {
      case 'center':
        return 'text-center';
      case 'right':
        return 'text-right';
      default:
        return 'text-left';
    }
  };

  const getWidthStyle = (meta: any) => {
    const style: React.CSSProperties = {};
    if (meta?.width) style.width = typeof meta.width === 'number' ? `${meta.width}px` : meta.width;
    if (meta?.minWidth) style.minWidth = typeof meta.minWidth === 'number' ? `${meta.minWidth}px` : meta.minWidth;
    if (meta?.maxWidth) style.maxWidth = typeof meta.maxWidth === 'number' ? `${meta.maxWidth}px` : meta.maxWidth;
    return style;
  };

  const getFontClasses = (meta: any) => {
    const classes = [];
    if (meta?.fontWeight) classes.push(`font-${meta.fontWeight}`);
    if (meta?.fontSize) classes.push(`text-${meta.fontSize}`);
    return classes.join(' ');
  };

  return (
    <div className={cn('space-y-6', className)}>
      {enableFilters && FilterComponent && <FilterComponent columns={columns} table={table} />}

      <div className={cn('relative overflow-auto', bordered && 'rounded-lg border')} style={{ maxHeight }}>
        <Table
          className={cn(striped && '[&_tbody_tr:nth-child(even)]:bg-muted/30', compact && '[&_td]:py-2 [&_th]:py-2')}
        >
          <TableHeader className={cn(stickyHeader && 'bg-background sticky top-0 z-10')}>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="bg-muted/50">
                {headerGroup.headers.map((header) => {
                  const meta = header.column.columnDef.meta;
                  const colSpan = meta?.colSpan || 1;
                  const canSort = meta?.sortable !== false && header.column.getCanSort();

                  return (
                    <TableHead
                      key={header.id}
                      className={cn(
                        'relative h-10 border-t select-none',
                        getAlignmentClass(meta?.headerAlign || meta?.align),
                        meta?.headerClassName,
                        meta?.sticky === 'left' && 'bg-background sticky left-0 z-20',
                        meta?.sticky === 'right' && 'bg-background sticky right-0 z-20',
                        getFontClasses(meta)
                      )}
                      style={{
                        ...getWidthStyle(meta),
                        backgroundColor: meta?.backgroundColor,
                        color: meta?.textColor
                      }}
                      colSpan={colSpan}
                      title={meta?.tooltip}
                      aria-sort={
                        header.column.getIsSorted() === 'asc'
                          ? 'ascending'
                          : header.column.getIsSorted() === 'desc'
                            ? 'descending'
                            : 'none'
                      }
                    >
                      {header.isPlaceholder ? null : canSort ? (
                        <div
                          className="flex h-full cursor-pointer items-center justify-between gap-2 select-none"
                          onClick={header.column.getToggleSortingHandler()}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              header.column.getToggleSortingHandler()?.(e);
                            }
                          }}
                          tabIndex={0}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {{
                            asc: <ChevronUpIcon className="shrink-0 opacity-60" size={16} aria-hidden="true" />,
                            desc: <ChevronDownIcon className="shrink-0 opacity-60" size={16} aria-hidden="true" />
                          }[header.column.getIsSorted() as string] ?? <span className="size-4" aria-hidden="true" />}
                        </div>
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                  className={cn(hoverable && 'hover:bg-muted/50')}
                >
                  {row.getVisibleCells().map((cell) => {
                    const meta = cell.column.columnDef.meta;
                    const colSpan = meta?.colSpan || 1;
                    const cellValue = cell.getValue();
                    const formattedValue = meta?.format ? meta.format(cellValue) : cellValue;

                    return (
                      <TableCell
                        key={cell.id}
                        colSpan={colSpan}
                        className={cn(
                          getAlignmentClass(meta?.align),
                          meta?.cellClassName,
                          meta?.sticky === 'left' && 'bg-background sticky left-0 z-10',
                          meta?.sticky === 'right' && 'bg-background sticky right-0 z-10',
                          meta?.truncate && 'truncate',
                          meta?.wrap === false && 'whitespace-nowrap',
                          getFontClasses(meta),
                          'py-0'
                        )}
                        style={{
                          ...getWidthStyle(meta),
                          backgroundColor: meta?.backgroundColor,
                          color: meta?.textColor
                        }}
                        title={meta?.tooltip || (meta?.truncate ? String(cellValue) : undefined)}
                      >
                        {meta?.format ? formattedValue : flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  {emptyMessage}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
