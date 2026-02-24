import * as StellarSdk from '@stellar/stellar-sdk';
import {
  SOROBAN_RPC_URL,
  HORIZON_URL,
  NETWORK_PASSPHRASE,
  BASE_FEE,
  TX_TIMEOUT,
} from '../config/contracts';

/**
 * Create a Soroban RPC server connection.
 */
export const getSorobanServer = (): StellarSdk.SorobanRpc.Server => {
  return new StellarSdk.SorobanRpc.Server(SOROBAN_RPC_URL, {
    allowHttp: SOROBAN_RPC_URL.startsWith('http://'),
  });
};

/**
 * Create a Horizon server connection.
 */
export const getHorizonServer = (): StellarSdk.Horizon.Server => {
  return new StellarSdk.Horizon.Server(HORIZON_URL);
};

/**
 * Load an account from the Stellar network.
 */
export const loadAccount = async (publicKey: string): Promise<StellarSdk.Account> => {
  const server = getSorobanServer();
  const account = await server.getAccount(publicKey);
  return new StellarSdk.Account(account.accountId(), account.sequenceNumber());
};

/**
 * Build a Soroban contract invocation transaction.
 */
export const buildContractTx = async (
  sourcePublicKey: string,
  contractId: string,
  method: string,
  args: StellarSdk.xdr.ScVal[] = [],
): Promise<StellarSdk.Transaction> => {
  const server = getSorobanServer();
  const account = await loadAccount(sourcePublicKey);

  const contract = new StellarSdk.Contract(contractId);
  const operation = contract.call(method, ...args);

  const transaction = new StellarSdk.TransactionBuilder(account, {
    fee: BASE_FEE.toString(),
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(operation)
    .setTimeout(TX_TIMEOUT)
    .build();

  // Simulate the transaction to get the proper footprint
  const simulated = await server.simulateTransaction(transaction);

  if (StellarSdk.SorobanRpc.Api.isSimulationError(simulated)) {
    throw new Error(`Simulation failed: ${simulated.error}`);
  }

  // Assemble the transaction with the simulation results
  const assembled = StellarSdk.SorobanRpc.assembleTransaction(
    transaction,
    simulated,
  ).build();

  return assembled;
};

/**
 * Submit a signed transaction to the Soroban RPC.
 */
export const submitTransaction = async (
  signedXdr: string,
): Promise<StellarSdk.SorobanRpc.Api.GetTransactionResponse> => {
  const server = getSorobanServer();
  const transaction = StellarSdk.TransactionBuilder.fromXDR(
    signedXdr,
    NETWORK_PASSPHRASE,
  );

  const response = await server.sendTransaction(transaction);

  if (response.status === 'ERROR') {
    throw new Error(`Transaction submission failed: ${response.status}`);
  }

  // Poll for transaction result
  let result: StellarSdk.SorobanRpc.Api.GetTransactionResponse;
  const maxAttempts = 30;
  let attempts = 0;

  do {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    result = await server.getTransaction(response.hash);
    attempts++;
  } while (result.status === 'NOT_FOUND' && attempts < maxAttempts);

  if (result.status === 'NOT_FOUND') {
    throw new Error('Transaction not found after maximum polling attempts');
  }

  return result;
};

/**
 * Get the native XLM balance for an account.
 */
export const getXlmBalance = async (publicKey: string): Promise<string> => {
  const horizon = getHorizonServer();
  try {
    const account = await horizon.loadAccount(publicKey);
    const nativeBalance = account.balances.find(
      (b) => b.asset_type === 'native',
    );
    return nativeBalance ? nativeBalance.balance : '0';
  } catch {
    return '0';
  }
};

/**
 * Convert a native JS value to a Soroban ScVal.
 */
export const toScVal = {
  string: (value: string): StellarSdk.xdr.ScVal =>
    StellarSdk.nativeToScVal(value, { type: 'string' }),

  u64: (value: number | bigint): StellarSdk.xdr.ScVal =>
    StellarSdk.nativeToScVal(BigInt(value), { type: 'u64' }),

  i128: (value: number | bigint): StellarSdk.xdr.ScVal =>
    StellarSdk.nativeToScVal(BigInt(value), { type: 'i128' }),

  address: (value: string): StellarSdk.xdr.ScVal =>
    StellarSdk.nativeToScVal(StellarSdk.Address.fromString(value), { type: 'address' }),

  bool: (value: boolean): StellarSdk.xdr.ScVal =>
    StellarSdk.nativeToScVal(value, { type: 'bool' }),

  symbol: (value: string): StellarSdk.xdr.ScVal =>
    StellarSdk.nativeToScVal(value, { type: 'symbol' }),
};

/**
 * Parse a Soroban ScVal result to a native JS value.
 */
export const fromScVal = (scVal: StellarSdk.xdr.ScVal): unknown => {
  return StellarSdk.scValToNative(scVal);
};
