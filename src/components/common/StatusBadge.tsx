import React from 'react';
import clsx from 'clsx';

interface StatusBadgeProps {
  status: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  children: React.ReactNode;
  dot?: boolean;
}

const statusClasses: Record<string, string> = {
  success: 'bg-green-100 text-green-800',
  warning: 'bg-orange-100 text-orange-800',
  error: 'bg-red-100 text-red-800',
  info: 'bg-blue-100 text-blue-800',
  neutral: 'bg-gray-100 text-gray-800',
};

const dotClasses: Record<string, string> = {
  success: 'bg-green-500',
  warning: 'bg-orange-500',
  error: 'bg-red-500',
  info: 'bg-blue-500',
  neutral: 'bg-gray-500',
};

const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  children,
  dot = true,
}) => {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize',
        statusClasses[status],
      )}
    >
      {dot && (
        <span
          className={clsx(
            'mr-1.5 inline-block h-1.5 w-1.5 rounded-full',
            dotClasses[status],
          )}
        />
      )}
      {children}
    </span>
  );
};

export default StatusBadge;
