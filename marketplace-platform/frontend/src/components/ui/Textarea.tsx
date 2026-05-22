import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, className = '', ...props }, ref) => {
    const textareaStyles = `
      block w-full rounded-md border text-sm font-sans px-3 py-2 bg-white text-slate-900 shadow-2xs placeholder:text-slate-400
      outline-hidden duration-150 ease-in-out transition-all min-h-[100px]
      ${error 
        ? 'border-rose-300 text-rose-900 focus:border-rose-500 focus:ring-rose-500/25' 
        : 'border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10'
      }
      ${props.disabled ? 'bg-slate-50 text-slate-400 cursor-not-allowed border-slate-200' : ''}
      ${className}
    `;

    return (
      <div className="w-full space-y-1">
        {label && (
          <label className="block text-xs font-semibold tracking-wider text-slate-500 uppercase select-none">
            {label}
          </label>
        )}
        <textarea ref={ref} className={textareaStyles} {...props} />
        {error ? (
          <p className="text-xs text-rose-600 font-medium">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-slate-400 font-normal">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
export default Textarea;
