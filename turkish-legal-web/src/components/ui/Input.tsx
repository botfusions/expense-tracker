import React from 'react';
import { clsx } from 'clsx';
import { LucideIcon } from 'lucide-react';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  fullWidth?: boolean;
  helperText?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = 'text',
      label,
      error,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      fullWidth = false,
      helperText,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    // Generate unique ID if not provided
    const inputId = id || React.useId();

    // Base input styles
    const baseInputStyles = [
      'block',
      'px-3',
      'py-2',
      'border',
      'rounded-lg',
      'shadow-sm',
      'placeholder-gray-400',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-0',
      'transition-colors',
      'duration-200',
      'disabled:bg-gray-50',
      'disabled:text-gray-500',
      'disabled:cursor-not-allowed',
    ];

    // Conditional styles based on state
    const conditionalStyles = error
      ? [
          'border-error-300',
          'text-error-900',
          'placeholder-error-300',
          'focus:ring-error-500',
          'focus:border-error-500',
        ]
      : [
          'border-gray-300',
          'text-gray-900',
          'focus:ring-primary-500',
          'focus:border-primary-500',
        ];

    // Width styles
    const widthStyles = fullWidth ? ['w-full'] : [];

    // Icon padding adjustments
    const iconStyles = {
      left: LeftIcon ? ['pl-10'] : [],
      right: RightIcon ? ['pr-10'] : [],
    };

    const inputClasses = clsx(
      baseInputStyles,
      conditionalStyles,
      widthStyles,
      iconStyles.left,
      iconStyles.right,
      className
    );

    return (
      <div className={clsx('flex flex-col', fullWidth && 'w-full')}>
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            {label}
          </label>
        )}

        {/* Input Container */}
        <div className="relative">
          {/* Left Icon */}
          {LeftIcon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <LeftIcon
                size={18}
                className={clsx(
                  error ? 'text-error-400' : 'text-gray-400',
                  disabled && 'text-gray-300'
                )}
              />
            </div>
          )}

          {/* Input Field */}
          <input
            ref={ref}
            type={type}
            id={inputId}
            className={inputClasses}
            disabled={disabled}
            {...props}
          />

          {/* Right Icon */}
          {RightIcon && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <RightIcon
                size={18}
                className={clsx(
                  error ? 'text-error-400' : 'text-gray-400',
                  disabled && 'text-gray-300'
                )}
              />
            </div>
          )}
        </div>

        {/* Helper Text or Error Message */}
        {(helperText || error) && (
          <p
            className={clsx(
              'mt-1 text-sm',
              error ? 'text-error-600' : 'text-gray-500'
            )}
          >
            {error || helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };