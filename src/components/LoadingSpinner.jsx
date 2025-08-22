import React from 'react';
import clsx from 'clsx';

const LoadingSpinner = ({
  size = 'medium',
  variant = 'primary',
  text = 'Loading...',
  showText = true,
  className = '',
  ...props
}) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12',
    xlarge: 'w-16 h-16',
  };

  const variantClasses = {
    primary: 'border-primary',
    secondary: 'border-gray-400',
    success: 'border-green-500',
    warning: 'border-yellow-500',
    error: 'border-red-500',
    white: 'border-white',
  };

  return (
    <div
      className={clsx('flex flex-col items-center justify-center', className)}
      role='status'
      aria-live='polite'
      {...props}
    >
      <div
        className={clsx(
          'animate-spin rounded-full border-2 border-t-transparent',
          sizeClasses[size],
          variantClasses[variant]
        )}
        aria-hidden='true'
      />

      {showText && text && (
        <p className='mt-2 text-sm text-gray-500 animate-pulse'>{text}</p>
      )}

      <span className='sr-only'>Loading</span>
    </div>
  );
};

export default LoadingSpinner;
