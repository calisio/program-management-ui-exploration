import { forwardRef } from 'react';
import clsx from 'clsx';
import { BadgeProps } from '../../types/components/badge.types';

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({
    variant = 'info',
    size = 'md',
    className,
    children,
    ...props
  }, ref) => {
    const baseClasses = 'badge font-medium';

    const variantClasses = {
      success: 'badge-success text-green-700 bg-green-100',
      warning: 'badge-warning text-yellow-700 bg-yellow-100',
      error: 'badge-error text-red-700 bg-red-100',
      info: 'badge-info text-blue-700 bg-blue-100'
    };

    const sizeClasses = {
      xs: 'badge-xs',
      sm: 'badge-sm',
      md: ''
    };

    const classes = clsx(
      baseClasses,
      variantClasses[variant],
      sizeClasses[size],
      className
    );

    return (
      <span ref={ref} className={classes} {...props}>
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';