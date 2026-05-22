import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  bordered?: boolean;
  padded?: boolean;
  className?: string;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, hoverable = false, bordered = true, padded = true, className = '', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`bg-white rounded-xl ${
          bordered ? 'border border-slate-200/80 shadow-xs' : ''
        } ${
          hoverable ? 'hover:shadow-sm hover:border-slate-300 transition-all duration-200' : ''
        } ${padded ? 'p-5 sm:p-6' : ''} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  bordered?: boolean;
}

export const CardHeader: React.FC<CardHeaderProps> = ({ children, bordered = true, className = '', ...props }) => {
  return (
    <div
      className={`pb-4 mb-4 ${
        bordered ? 'border-b border-slate-100' : ''
      } flex items-center justify-between ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export const CardContent: React.FC<CardContentProps> = ({ children, className = '', ...props }) => {
  return (
    <div className={`space-y-4 ${className}`} {...props}>
      {children}
    </div>
  );
};

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  bordered?: boolean;
}

export const CardFooter: React.FC<CardFooterProps> = ({ children, bordered = true, className = '', ...props }) => {
  return (
    <div
      className={`pt-4 mt-4 ${
        bordered ? 'border-t border-slate-100' : ''
      } flex items-center justify-between ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

Card.displayName = 'Card';
export default Card;
