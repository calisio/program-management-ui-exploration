import clsx from 'clsx';
import { SpinnerProps } from '../../types/components/spinner.types';

export const Spinner = ({
  size = 'md',
  color = 'primary',
  variant = 'spinner',
  className
}: SpinnerProps) => {
  const sizeClasses = {
    xs: 'w-4 h-4',
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const colorClasses = {
    primary: 'text-primary',
    secondary: 'text-secondary',
    accent: 'text-accent',
    success: 'text-success',
    warning: 'text-warning',
    error: 'text-error'
  };

  const baseClasses = clsx(
    'inline-block animate-spin',
    sizeClasses[size],
    colorClasses[color],
    className
  );

  if (variant === 'spinner') {
    return (
      <div className={baseClasses} role="status" aria-label="Loading">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      </div>
    );
  }

  if (variant === 'dots') {
    return (
      <div className="flex space-x-1" role="status" aria-label="Loading">
        {[1, 2, 3].map((dot) => (
          <div
            key={dot}
            className={clsx(
              'bg-current rounded-full animate-bounce',
              sizeClasses[size].replace('w-', 'w-').replace('h-', 'h-')
            )}
            style={{
              animationDelay: `${dot * 0.1}s`,
              width: sizeClasses[size].replace('w-', '').replace('h-', '') + 'px',
              height: sizeClasses[size].replace('w-', '').replace('h-', '') + 'px'
            }}
          />
        ))}
      </div>
    );
  }

  if (variant === 'bars') {
    return (
      <div className="flex space-x-1 items-end" role="status" aria-label="Loading">
        {[1, 2, 3, 4].map((bar) => (
          <div
            key={bar}
            className={clsx(
              'bg-current animate-pulse',
              sizeClasses[size].replace('w-', 'w-').replace('h-', 'h-')
            )}
            style={{
              animationDelay: `${bar * 0.1}s`,
              width: '3px',
              height: sizeClasses[size].replace('w-', '').replace('h-', '') + 'px'
            }}
          />
        ))}
      </div>
    );
  }

  return null;
};