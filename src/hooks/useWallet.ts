import { useContext } from 'react';
import { WalletContext, type WalletContextValue } from '../contexts/WalletContext';

/**
 * Hook to access wallet state and actions.
 * Must be used within a WalletProvider.
 */
export const useWallet = (): WalletContextValue => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};
