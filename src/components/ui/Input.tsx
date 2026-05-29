import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, icon, className = '', ...props }, ref) => {
    return (
      <div className="w-full mb-4">
        {label && (
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={`block w-full rounded-lg border bg-white py-2 px-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-unionBlue/20 ${
              icon ? 'pl-10' : ''
            } ${
              error
                ? 'border-danger text-red-900 placeholder-red-300 focus:border-danger focus:ring-danger/20'
                : 'border-gray-300 text-darkText placeholder-gray-400 focus:border-unionBlue'
            } ${className}`}
            {...props}
          />
        </div>
        {error && <p className="mt-1 text-xs text-danger font-medium">{error}</p>}
        {!error && helperText && <p className="mt-1 text-xs text-gray-500">{helperText}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
