import React from 'react';
import { useWallet } from '../../hooks/useWallet';
import { truncateAddress, stringToColor } from '../../utils';

const WalletInfo: React.FC = () => {
  const { publicKey } = useWallet();

  if (!publicKey) return null;

  const avatarColor = stringToColor(publicKey);

  return (
    <div className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-1.5">
      {/* Avatar */}
      <div
        className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white"
        style={{ backgroundColor: avatarColor }}
      >
        {publicKey[0]}
      </div>

      {/* Address */}
      <span className="font-mono text-sm text-gray-700">
        {truncateAddress(publicKey, 4, 4)}
      </span>

      {/* Copy button */}
      <button
        onClick={() => navigator.clipboard.writeText(publicKey)}
        className="text-gray-400 transition-colors hover:text-gray-600"
        title="Copy address"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-3.5 w-3.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
      </button>
    </div>
  );
};

export default WalletInfo;
