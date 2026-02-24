import React, { createContext, useCallback, useEffect, useState } from 'react';
import {
  isConnected as freighterIsConnected,
  getPublicKey,
  signTransaction,
  getNetwork,
} from '@stellar/freighter-api';

export interface WalletState {
  publicKey: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  network: string | null;
  error: string | null;
}

export interface WalletContextValue extends WalletState {
  connect: () => Promise<void>;
  disconnect: () => void;
  signTx: (xdr: string) => Promise<string>;
}

const initialState: WalletState = {
  publicKey: null,
  isConnected: false,
  isConnecting: false,
  network: null,
  error: null,
};

export const WalletContext = createContext<WalletContextValue>({
  ...initialState,
  connect: async () => {},
  disconnect: () => {},
  signTx: async () => '',
});

interface WalletProviderProps {
  children: React.ReactNode;
}

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const [state, setState] = useState<WalletState>(initialState);

  const checkConnection = useCallback(async () => {
    try {
      const connected = await freighterIsConnected();
      if (connected) {
        const publicKey = await getPublicKey();
        const network = await getNetwork();
        setState({
          publicKey,
          isConnected: true,
          isConnecting: false,
          network,
          error: null,
        });
      }
    } catch {
      // Freighter not installed or not available
    }
  }, []);

  useEffect(() => {
    checkConnection();
  }, [checkConnection]);

  const connect = useCallback(async () => {
    setState((prev) => ({ ...prev, isConnecting: true, error: null }));
    try {
      const connected = await freighterIsConnected();
      if (!connected) {
        throw new Error(
          'Freighter wallet is not installed. Please install the Freighter browser extension.',
        );
      }

      const publicKey = await getPublicKey();
      const network = await getNetwork();

      setState({
        publicKey,
        isConnected: true,
        isConnecting: false,
        network,
        error: null,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to connect wallet';
      setState((prev) => ({
        ...prev,
        isConnecting: false,
        error: message,
      }));
    }
  }, []);

  const disconnect = useCallback(() => {
    setState(initialState);
  }, []);

  const signTx = useCallback(
    async (xdr: string): Promise<string> => {
      if (!state.isConnected) {
        throw new Error('Wallet not connected');
      }
      const signed = await signTransaction(xdr, {
        networkPassphrase: state.network || undefined,
      });
      return signed;
    },
    [state.isConnected, state.network],
  );

  return (
    <WalletContext.Provider value={{ ...state, connect, disconnect, signTx }}>
      {children}
    </WalletContext.Provider>
  );
};
