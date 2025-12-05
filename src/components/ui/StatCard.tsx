import clsx from 'clsx';
import { StatCardProps } from '../../types/components/statCard.types';
import { Card } from './Card';
import { Spinner } from './Spinner';

export const StatCard = ({
  title,
  value,
  change,
  icon,
  loading = false,
  error = false,
  variant = 'default'
}: StatCardProps) => {
  if (loading) {
    return (
      <Card className="h-32">
        <div className="flex items-center justify-center h-full">
          <Spinner size="lg" />
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="h-32">
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="text-red-500 text-sm">Error loading data</div>
          </div>
        </div>
      </Card>
    );
  }

  const variantClasses = {
    default: 'border-gray-200',
    success: 'border-green-200 bg-green-50',
    warning: 'border-yellow-200 bg-yellow-50',
    error: 'border-red-200 bg-red-50'
  };

  return (
    <Card className={clsx('h-32', variantClasses[variant])}>
      <div className="flex items-center justify-between h-full">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>

          {change && (
            <div className="flex items-center mt-2">
              {change.type === 'increase' ? (
                <svg className="w-4 h-4 text-green-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-red-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              )}
              <span className={clsx(
                'text-sm font-medium',
                change.type === 'increase' ? 'text-green-600' : 'text-red-600'
              )}>
                {Math.abs(change.value)}%
              </span>
              <span className="text-sm text-gray-500 ml-1">{change.period}</span>
            </div>
          )}
        </div>

        {icon && (
          <div className="ml-4 flex-shrink-0">
            <div className={clsx(
              'p-3 rounded-lg',
              variant === 'success' && 'bg-green-100',
              variant === 'warning' && 'bg-yellow-100',
              variant === 'error' && 'bg-red-100',
              variant === 'default' && 'bg-gray-100'
            )}>
              {icon}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};