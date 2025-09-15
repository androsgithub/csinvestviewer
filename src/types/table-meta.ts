export interface TableColumnMeta {
  // Filtering
  filterVariant?: 'text' | 'range' | 'select';

  // Layout & Sizing
  colSpan?: number;
  width?: string | number;
  minWidth?: string | number;
  maxWidth?: string | number;

  // Alignment & Text
  align?: 'left' | 'center' | 'right';
  headerAlign?: 'left' | 'center' | 'right';
  truncate?: boolean;
  wrap?: boolean;

  // Styling
  headerClassName?: string;
  cellClassName?: string;
  backgroundColor?: string;
  textColor?: string;
  fontWeight?: 'normal' | 'medium' | 'semibold' | 'bold';
  fontSize?: 'xs' | 'sm' | 'base' | 'lg' | 'xl';

  // Behavior
  sortable?: boolean;
  resizable?: boolean;
  sticky?: 'left' | 'right';
  priority?: number; // for responsive hiding
  tooltip?: string;
  format?: (value: any) => string;
}

export interface TableProps {
  // Visual styling
  striped?: boolean;
  bordered?: boolean;
  compact?: boolean;
  hoverable?: boolean;

  // Layout
  stickyHeader?: boolean;
  maxHeight?: string;

  // Data & behavior
  emptyMessage?: string;
  className?: string;
}
