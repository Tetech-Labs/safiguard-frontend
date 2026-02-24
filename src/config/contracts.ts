/**
 * Contract addresses and network configuration for SafiGuard.
 * All contract IDs are loaded from environment variables.
 */

export const NETWORK_PASSPHRASE = import.meta.env.VITE_NETWORK_PASSPHRASE || 'Test SDF Network ; September 2015';
export const SOROBAN_RPC_URL = import.meta.env.VITE_SOROBAN_RPC_URL || 'https://soroban-testnet.stellar.org';
export const HORIZON_URL = import.meta.env.VITE_HORIZON_URL || 'https://horizon-testnet.stellar.org';

/** Policy registry contract */
export const POLICY_CONTRACT_ID = import.meta.env.VITE_POLICY_CONTRACT_ID || '';

/** Risk pool contract */
export const RISK_POOL_CONTRACT_ID = import.meta.env.VITE_RISK_POOL_CONTRACT_ID || '';

/** Oracle aggregator contract */
export const ORACLE_CONTRACT_ID = import.meta.env.VITE_ORACLE_CONTRACT_ID || '';

/** Governance contract */
export const GOVERNANCE_CONTRACT_ID = import.meta.env.VITE_GOVERNANCE_CONTRACT_ID || '';

/** SafiGuard token contract */
export const TOKEN_CONTRACT_ID = import.meta.env.VITE_TOKEN_CONTRACT_ID || '';

/** Payout processor contract */
export const PAYOUT_CONTRACT_ID = import.meta.env.VITE_PAYOUT_CONTRACT_ID || '';

/** All contract addresses for validation */
export const ALL_CONTRACTS = {
  policy: POLICY_CONTRACT_ID,
  riskPool: RISK_POOL_CONTRACT_ID,
  oracle: ORACLE_CONTRACT_ID,
  governance: GOVERNANCE_CONTRACT_ID,
  token: TOKEN_CONTRACT_ID,
  payout: PAYOUT_CONTRACT_ID,
} as const;

/** Check if all required contracts are configured */
export const areContractsConfigured = (): boolean => {
  return Object.values(ALL_CONTRACTS).every((id) => id.length > 0);
};

/** Minimum XLM balance required for transactions */
export const MIN_XLM_BALANCE = 5;

/** Transaction fee in stroops */
export const BASE_FEE = 100;

/** Default timeout for Soroban transactions (in seconds) */
export const TX_TIMEOUT = 30;
