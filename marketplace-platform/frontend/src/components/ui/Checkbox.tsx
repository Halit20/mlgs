import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
  error?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, error, className = '', ...props }, ref) => {
    return (
      <div className="space-y-1">
        <label className="relative flex items-start gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            ref={ref}
            className={`
              rounded-sm border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4 mt-0.5
              duration-150 ease-in-out transition-all cursor-pointer
              disabled:opacity-50 disabled:cursor-not-allowed
              ${className}
            `}
            {...props}
          />
          <div className="flex flex-col text-sm">
            {label && (
              <span className={`font-medium ${props.disabled ? 'text-slate-400' : 'text-slate-700'}`}>
                {label}
              </span>
            )}
            {description && (
              <span className="text-xs text-slate-400 font-normal leading-normal">
                {description}
              </span>
            )}
          </div>
        </label>
        {error && <p className="text-xs text-rose-600 font-medium pl-6">{error}</p>}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
export default Checkbox;
