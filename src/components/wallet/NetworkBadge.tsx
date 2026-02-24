import React from 'react';
import clsx from 'clsx';
import { useWallet } from '../../hooks/useWallet';

const NetworkBadge: React.FC = () => {
  const { network, isConnected } = useWallet();

  if (!isConnected || !network) return null;

  const isTestnet =
    network.toLowerCase().includes('test') ||
    network.toLowerCase().includes('futurenet');
  const isMainnet = network.toLowerCase().includes('public');

  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        isMainnet
          ? 'bg-green-100 text-green-800'
          : isTestnet
            ? 'bg-yellow-100 text-yellow-800'
            : 'bg-gray-100 text-gray-800',
      )}
    >
      <span
        className={clsx(
          'mr-1.5 inline-block h-1.5 w-1.5 rounded-full',
          isMainnet ? 'bg-green-500' : isTestnet ? 'bg-yellow-500' : 'bg-gray-500',
        )}
      />
      {isMainnet ? 'Mainnet' : isTestnet ? 'Testnet' : network}
    </span>
  );
};

export default NetworkBadge;
