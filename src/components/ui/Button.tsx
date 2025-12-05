import { forwardRef } from 'react';
import clsx from 'clsx';
import { ButtonProps } from '../../types/components/button.types';

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled,
    className,
    children,
    ...props
  }, ref) => {
    const baseClasses = 'btn font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';

    const variantClasses = {
      primary: 'btn-primary text-white hover:bg-blue-600 focus:ring-blue-500',
      secondary: 'btn-secondary text-gray-700 hover:bg-gray-50 focus:ring-gray-500',
      ghost: 'btn-ghost text-gray-600 hover:bg-gray-100 focus:ring-gray-500',
      outline: 'btn-outline border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500',
      danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
      success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500'
    };

    const sizeClasses = {
      xs: 'btn-xs',
      sm: 'btn-sm',
      md: '',
      lg: 'btn-lg'
    };

    const classes = clsx(
      baseClasses,
      variantClasses[variant],
      sizeClasses[size],
      {
        'loading': loading,
        'opacity-50 cursor-not-allowed': disabled || loading
      },
      className
    );

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <span className="loading loading-spinner" />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';