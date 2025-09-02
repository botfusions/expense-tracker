import React from 'react';
import { clsx } from 'clsx';
import { LucideIcon } from 'lucide-react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
  courtType?: 'yargitay' | 'danistay' | 'anayasa' | 'emsal' | 'mevzuat' | 'kik' | 'rekabet' | 'sayistay' | 'kvkk' | 'bddk';
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  children: React.ReactNode;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant = 'default',
      size = 'md',
      courtType,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      children,
      ...props
    },
    ref
  ) => {
    // Base styles
    const baseStyles = [
      'inline-flex',
      'items-center',
      'font-medium',
      'rounded-full',
      'border',
      'transition-colors',
      'duration-200',
    ];

    // Size styles
    const sizeStyles = {
      sm: ['px-2', 'py-0.5', 'text-xs', 'gap-1'],
      md: ['px-2.5', 'py-0.5', 'text-sm', 'gap-1.5'],
      lg: ['px-3', 'py-1', 'text-sm', 'gap-2'],
    };

    // Court-specific variant styles (overrides variant if provided)
    const courtStyles = {
      yargitay: [
        'bg-blue-50',
        'text-blue-800',
        'border-blue-200',
        'hover:bg-blue-100',
      ],
      danistay: [
        'bg-green-50',
        'text-green-800',
        'border-green-200',
        'hover:bg-green-100',
      ],
      anayasa: [
        'bg-red-50',
        'text-red-800',
        'border-red-200',
        'hover:bg-red-100',
      ],
      emsal: [
        'bg-purple-50',
        'text-purple-800',
        'border-purple-200',
        'hover:bg-purple-100',
      ],
      mevzuat: [
        'bg-orange-50',
        'text-orange-800',
        'border-orange-200',
        'hover:bg-orange-100',
      ],
      kik: [
        'bg-cyan-50',
        'text-cyan-800',
        'border-cyan-200',
        'hover:bg-cyan-100',
      ],
      rekabet: [
        'bg-pink-50',
        'text-pink-800',
        'border-pink-200',
        'hover:bg-pink-100',
      ],
      sayistay: [
        'bg-indigo-50',
        'text-indigo-800',
        'border-indigo-200',
        'hover:bg-indigo-100',
      ],
      kvkk: [
        'bg-teal-50',
        'text-teal-800',
        'border-teal-200',
        'hover:bg-teal-100',
      ],
      bddk: [
        'bg-amber-50',
        'text-amber-800',
        'border-amber-200',
        'hover:bg-amber-100',
      ],
    };

    // Standard variant styles
    const variantStyles = {
      default: [
        'bg-gray-50',
        'text-gray-700',
        'border-gray-200',
        'hover:bg-gray-100',
      ],
      primary: [
        'bg-primary-50',
        'text-primary-800',
        'border-primary-200',
        'hover:bg-primary-100',
      ],
      success: [
        'bg-success-50',
        'text-success-800',
        'border-success-200',
        'hover:bg-success-100',
      ],
      warning: [
        'bg-warning-50',
        'text-warning-800',
        'border-warning-200',
        'hover:bg-warning-100',
      ],
      error: [
        'bg-error-50',
        'text-error-800',
        'border-error-200',
        'hover:bg-error-100',
      ],
      info: [
        'bg-info-50',
        'text-info-800',
        'border-info-200',
        'hover:bg-info-100',
      ],
    };

    // Icon sizes
    const iconSizes = {
      sm: 12,
      md: 14,
      lg: 16,
    };

    // Use court styles if provided, otherwise use variant styles
    const colorStyles = courtType ? courtStyles[courtType] : variantStyles[variant];

    const classes = clsx(
      baseStyles,
      sizeStyles[size],
      colorStyles,
      className
    );

    return (
      <span ref={ref} className={classes} {...props}>
        {/* Left Icon */}
        {LeftIcon && (
          <LeftIcon size={iconSizes[size]} className="shrink-0" />
        )}

        {/* Badge Text */}
        <span className="truncate">{children}</span>

        {/* Right Icon */}
        {RightIcon && (
          <RightIcon size={iconSizes[size]} className="shrink-0" />
        )}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };