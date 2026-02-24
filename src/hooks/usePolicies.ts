import { useCallback, useEffect, useState } from 'react';
import type { Policy } from '../types';
import { useWallet } from './useWallet';

interface UsePoliciesReturn {
  policies: Policy[];
  activePolicies: Policy[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook to fetch and manage user's insurance policies.
 */
export const usePolicies = (): UsePoliciesReturn => {
  const { publicKey, isConnected } = useWallet();
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPolicies = useCallback(async () => {
    if (!isConnected || !publicKey) {
      setPolicies([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // TODO: Implement actual contract call to fetch policies
      // const server = getSorobanServer();
      // const result = await buildContractTx(publicKey, POLICY_CONTRACT_ID, 'get_policies', [
      //   toScVal.address(publicKey),
      // ]);
      setPolicies([]);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch policies';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [publicKey, isConnected]);

  useEffect(() => {
    fetchPolicies();
  }, [fetchPolicies]);

  const activePolicies = policies.filter((p) => p.status === 'active');

  return {
    policies,
    activePolicies,
    loading,
    error,
    refetch: fetchPolicies,
  };
};
