import React from 'react';
import { Wallet, LogOut } from 'lucide-react';
import Button from '../common/Button';
import WalletInfo from './WalletInfo';
import { useWallet } from '../../hooks/useWallet';

const ConnectButton: React.FC = () => {
  const { isConnected, isConnecting, connect, disconnect, error } = useWallet();

  if (isConnected) {
    return (
      <div className="flex items-center gap-2">
        <WalletInfo />
        <button
          onClick={disconnect}
          className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
          title="Disconnect wallet"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end">
      <Button onClick={connect} loading={isConnecting} size="sm">
        <Wallet className="mr-2 h-4 w-4" />
        {isConnecting ? 'Connecting...' : 'Connect Wallet'}
      </Button>
      {error && (
        <p className="mt-1 max-w-xs text-right text-xs text-red-500">{error}</p>
      )}
    </div>
  );
};

export default ConnectButton;
