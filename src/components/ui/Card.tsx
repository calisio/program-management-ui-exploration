import { forwardRef } from 'react';
import clsx from 'clsx';
import { CardProps } from '../../types/components/card.types';

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({
    title,
    actions,
    children,
    padding = 'md',
    className,
    ...props
  }, ref) => {
    const baseClasses = 'card bg-white shadow-sm border border-gray-200';

    const paddingClasses = {
      none: '',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8'
    };

    const classes = clsx(
      baseClasses,
      paddingClasses[padding],
      className
    );

    return (
      <article ref={ref} className={classes} role="article" {...props}>
        {(title || actions) && (
          <div className="card-body border-b border-gray-200 pb-4">
            <div className="flex items-center justify-between">
              {title && (
                <h2 className="card-title text-lg font-semibold text-gray-900">
                  {title}
                </h2>
              )}
              {actions && (
                <div className="card-actions">
                  {actions}
                </div>
              )}
            </div>
          </div>
        )}
        <div className={clsx('card-body', paddingClasses[padding])}>
          {children}
        </div>
      </article>
    );
  }
);

Card.displayName = 'Card';