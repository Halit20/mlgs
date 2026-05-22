import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, icon, iconPosition = 'left', className = '', ...props }, ref) => {
    const inputStyles = `
      block w-full rounded-md border text-sm font-sans px-3 py-2 bg-white text-slate-900 shadow-2xs placeholder:text-slate-400
      outline-hidden duration-150 ease-in-out transition-all
      ${error 
        ? 'border-rose-300 text-rose-900 focus:border-rose-500 focus:ring-rose-500/25' 
        : 'border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10'
      }
      ${props.disabled ? 'bg-slate-50 text-slate-400 cursor-not-allowed border-slate-200' : ''}
      ${icon && iconPosition === 'left' ? 'pl-9' : ''}
      ${icon && iconPosition === 'right' ? 'pr-9' : ''}
      ${className}
    `;

    return (
      <div className="w-full space-y-1">
        {label && (
          <label className="block text-xs font-semibold tracking-wider text-slate-500 uppercase select-none">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && iconPosition === 'left' && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              {icon}
            </div>
          )}
          <input ref={ref} className={inputStyles} {...props} />
          {icon && iconPosition === 'right' && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
              {icon}
            </div>
          )}
        </div>
        {error ? (
          <p className="text-xs text-rose-600 font-medium">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-slate-400 font-normal">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
