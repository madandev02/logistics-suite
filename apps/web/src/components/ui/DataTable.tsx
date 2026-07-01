import clsx from 'clsx';
import { ChevronDown, ChevronUp, MoreHorizontal } from 'lucide-react';
import { Button } from './Button';

export type TableColumn<T> = {
  key: string;
  header: string;
  render?: (row: T) => React.ReactNode;
  align?: 'left' | 'right' | 'center';
};

type DataTableProps<T> = {
  columns: TableColumn<T>[];
  data: T[];
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  onSort?: (columnKey: string) => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  rowKey: (row: T) => string;
};

export function DataTable<T>({ columns, data, sortBy, sortOrder, onSort, onEdit, onDelete, rowKey }: DataTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-brand-border bg-brand-card">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-brand-border">
          <thead className="bg-white/3 text-left text-xs uppercase tracking-[0.18em] text-brand-secondary">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className={clsx('px-4 py-3 font-medium', column.align === 'right' && 'text-right', column.align === 'center' && 'text-center')}>
                  <button type="button" onClick={() => onSort?.(column.key)} className={clsx('inline-flex items-center gap-1', onSort ? 'hover:text-white' : 'cursor-default')}>
                    {column.header}
                    {sortBy === column.key ? sortOrder === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} /> : null}
                  </button>
                </th>
              ))}
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border text-sm text-white">
            {data.map((row) => (
              <tr key={rowKey(row)} className="transition-colors hover:bg-white/3">
                {columns.map((column) => (
                  <td key={column.key} className={clsx('px-4 py-4', column.align === 'right' && 'text-right', column.align === 'center' && 'text-center')}>
                    {column.render ? column.render(row) : (row as Record<string, React.ReactNode>)[column.key]}
                  </td>
                ))}
                <td className="px-4 py-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    {onEdit ? <Button variant="ghost" className="px-2 py-1" onClick={() => onEdit(row)}><MoreHorizontal size={16} /></Button> : null}
                    {onDelete ? <Button variant="ghost" className="px-2 py-1 text-red-300 hover:text-red-200" onClick={() => onDelete(row)}>Delete</Button> : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}