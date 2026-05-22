import React from 'react';

interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  wrapperClassName?: string;
  empty?: boolean;
  emptyContent?: React.ReactNode;
}

export const Table: React.FC<TableProps> = ({
  children,
  empty = false,
  emptyContent,
  className = '',
  wrapperClassName = '',
  ...props
}) => {
  return (
    <div className={`w-full overflow-x-auto border border-slate-200 rounded-xl bg-white shadow-3xs ${wrapperClassName}`}>
      <table className={`min-w-full divide-y divide-slate-150 text-left text-sm ${className}`} {...props}>
        {children}
      </table>
      {empty && (
        <div className="py-12 text-center text-slate-400 font-normal">
          {emptyContent || 'No records available.'}
        </div>
      )}
    </div>
  );
};

export const TableHeader: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({ children, className = '', ...props }) => {
  return (
    <thead className={`bg-slate-50/75 select-none ${className}`} {...props}>
      {children}
    </thead>
  );
};

export const TableBody: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({ children, className = '', ...props }) => {
  return (
    <tbody className={`divide-y divide-slate-100 bg-white ${className}`} {...props}>
      {children}
    </tbody>
  );
};

interface TableHeadCellProps extends React.ThHTMLAttributes<HTMLTableCellElement> {}

export const TableHeadCell: React.FC<TableHeadCellProps> = ({ children, className = '', ...props }) => {
  return (
    <th
      scope="col"
      className={`px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap ${className}`}
      {...props}
    >
      {children}
    </th>
  );
};

interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {}

export const TableCell: React.FC<TableCellProps> = ({ children, className = '', ...props }) => {
  return (
    <td className={`px-4 py-4 text-slate-600 whitespace-nowrap text-xs md:text-sm ${className}`} {...props}>
      {children}
    </td>
  );
};

export const TableRow: React.FC<React.HTMLAttributes<HTMLTableRowElement>> = ({ children, className = '', ...props }) => {
  return (
    <tr className={`hover:bg-slate-50/50 transition-colors duration-100 ${className}`} {...props}>
      {children}
    </tr>
  );
};

export default Table;
