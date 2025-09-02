import React from 'react';
import { clsx } from 'clsx';
import { LucideIcon } from 'lucide-react';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    // Base styles
    const baseStyles = [
      'inline-flex',
      'items-center',
      'justify-center',
      'font-medium',
      'rounded-lg',
      'transition-all',
      'duration-200',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-2',
      'disabled:opacity-50',
      'disabled:cursor-not-allowed',
      'disabled:pointer-events-none',
    ];

    // Variant styles
    const variantStyles = {
      primary: [
        'bg-primary-600',
        'text-white',
        'hover:bg-primary-700',
        'focus:ring-primary-500',
        'active:bg-primary-800',
      ],
      secondary: [
        'bg-gray-200',
        'text-gray-900',
        'hover:bg-gray-300',
        'focus:ring-gray-500',
        'active:bg-gray-400',
      ],
      outline: [
        'border',
        'border-gray-300',
        'bg-white',
        'text-gray-700',
        'hover:bg-gray-50',
        'focus:ring-primary-500',
        'active:bg-gray-100',
      ],
      ghost: [
        'text-gray-600',
        'hover:bg-gray-100',
        'hover:text-gray-900',
        'focus:ring-primary-500',
        'active:bg-gray-200',
      ],
      danger: [
        'bg-error-600',
        'text-white',
        'hover:bg-error-700',
        'focus:ring-error-500',
        'active:bg-error-800',
      ],
    };

    // Size styles
    const sizeStyles = {
      sm: ['px-3', 'py-1.5', 'text-sm', 'gap-1.5'],
      md: ['px-4', 'py-2', 'text-sm', 'gap-2'],
      lg: ['px-6', 'py-3', 'text-base', 'gap-2'],
      xl: ['px-8', 'py-4', 'text-lg', 'gap-3'],
    };

    // Icon sizes
    const iconSizes = {
      sm: 16,
      md: 16,
      lg: 18,
      xl: 20,
    };

    const classes = clsx(
      baseStyles,
      variantStyles[variant],
      sizeStyles[size],
      {
        'w-full': fullWidth,
        'cursor-wait': loading,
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
        {/* Left Icon */}
        {LeftIcon && !loading && (
          <LeftIcon size={iconSizes[size]} className="shrink-0" />
        )}

        {/* Loading Spinner */}
        {loading && (
          <div
            className={clsx(
              'loading-spinner shrink-0',
              size === 'sm' && 'w-4 h-4',
              size === 'md' && 'w-4 h-4',
              size === 'lg' && 'w-5 h-5',
              size === 'xl' && 'w-6 h-6'
            )}
          />
        )}

        {/* Button Text */}
        <span className={loading ? 'opacity-70' : ''}>{children}</span>

        {/* Right Icon */}
        {RightIcon && !loading && (
          <RightIcon size={iconSizes[size]} className="shrink-0" />
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };