import React from 'react';
import { ThumbsUp, ThumbsDown, Minus } from 'lucide-react';
import clsx from 'clsx';

interface VoteButtonProps {
  choice: 'for' | 'against' | 'abstain';
  onClick: () => void;
  disabled?: boolean;
  active?: boolean;
}

const config = {
  for: {
    icon: ThumbsUp,
    label: 'For',
    activeClass: 'bg-green-100 text-green-800 border-green-300',
    hoverClass: 'hover:bg-green-50 hover:border-green-200',
  },
  against: {
    icon: ThumbsDown,
    label: 'Against',
    activeClass: 'bg-red-100 text-red-800 border-red-300',
    hoverClass: 'hover:bg-red-50 hover:border-red-200',
  },
  abstain: {
    icon: Minus,
    label: 'Abstain',
    activeClass: 'bg-gray-100 text-gray-800 border-gray-300',
    hoverClass: 'hover:bg-gray-50 hover:border-gray-200',
  },
};

const VoteButton: React.FC<VoteButtonProps> = ({
  choice,
  onClick,
  disabled = false,
  active = false,
}) => {
  const { icon: Icon, label, activeClass, hoverClass } = config[choice];

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors',
        active
          ? activeClass
          : `border-gray-200 text-gray-600 ${hoverClass}`,
        disabled && 'cursor-not-allowed opacity-50',
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
};

export default VoteButton;
