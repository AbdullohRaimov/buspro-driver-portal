import React from 'react';
import { Bell } from 'lucide-react';

interface BellButtonProps {
  count?: number;
  onClick?: () => void;
  ariaLabel?: string;
}

const BellButton: React.FC<BellButtonProps> = ({ count = 0, onClick, ariaLabel = 'Notifications' }) => (
  <button
    className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full"
    onClick={onClick}
    aria-label={ariaLabel}
  >
    <Bell size={20} />
    {count > 0 ? (
      <span className="absolute -top-1 -right-1 min-w-[18px] h-4 px-1 rounded-full bg-red-500 text-white text-xs font-semibold flex items-center justify-center border-2 border-white">
        {count > 99 ? '99+' : count}
      </span>
    ) : (
      <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
    )}
  </button>
);

export default BellButton;
