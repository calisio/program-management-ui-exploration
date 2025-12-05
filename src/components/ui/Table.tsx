import clsx from 'clsx';
import { useState } from 'react';
import { TableProps } from '../../types/components/table.types';

export function Table<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  emptyState = <div className="text-center py-8 text-gray-500">No data available</div>,
  onSort,
  sortKey,
  sortDirection = 'asc'
}: TableProps<T>) {
  const [internalSortKey, setInternalSortKey] = useState<keyof T | null>(null);
  const [internalSortDirection, setInternalSortDirection] = useState<'asc' | 'desc'>('asc');

  const currentSortKey = sortKey || internalSortKey;
  const currentSortDirection = sortDirection || internalSortDirection;

  const handleSort = (key: keyof T) => {
    const newDirection = currentSortKey === key && currentSortDirection === 'asc' ? 'desc' : 'asc';

    if (onSort) {
      onSort(key, newDirection);
    } else {
      setInternalSortKey(key);
      setInternalSortDirection(newDirection);
    }
  };

  const sortedData = [...data].sort((a, b) => {
    if (!currentSortKey) return 0;

    const aValue = a[currentSortKey];
    const bValue = b[currentSortKey];

    if (aValue === undefined || aValue === null) return 1;
    if (bValue === undefined || bValue === null) return -1;

    if (aValue < bValue) return currentSortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return currentSortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  if (loading) {
    return (
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={String(column.key)} className="bg-gray-50">
                  <div className="skeleton h-4 w-24"></div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3].map((row) => (
              <tr key={row}>
                {columns.map((column) => (
                  <td key={String(column.key)}>
                    <div className="skeleton h-4 w-full"></div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="overflow-x-auto">
        <table className="table w-full">
          <tbody>
            <tr>
              <td colSpan={columns.length} className="text-center">
                {emptyState}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="table table-zebra w-full">
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.key)}
                className={clsx(
                  'bg-gray-50 text-gray-900 font-semibold',
                  column.sortable && 'cursor-pointer hover:bg-gray-100 transition-colors'
                )}
                onClick={() => column.sortable && handleSort(column.key)}
              >
                <div className="flex items-center space-x-2">
                  <span>{column.label}</span>
                  {column.sortable && currentSortKey === column.key && (
                    <svg
                      className={clsx(
                        'w-4 h-4 transition-transform',
                        currentSortDirection === 'desc' && 'rotate-180'
                      )}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 15l7-7 7 7"
                      />
                    </svg>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row, rowIndex) => (
            <tr key={rowIndex} className="hover:bg-gray-50">
              {columns.map((column) => (
                <td key={String(column.key)} className="py-3 px-4">
                  {column.render ? (
                    column.render(row[column.key], row)
                  ) : (
                    <span className="text-sm text-gray-900">
                      {row[column.key]?.toString() || '-'}
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}