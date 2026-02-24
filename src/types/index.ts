/** Coverage types supported by SafiGuard */
export type CoverageType = 'drought' | 'flood' | 'excess_rain' | 'temperature' | 'wind';

/** Policy lifecycle status */
export type PolicyStatus = 'active' | 'expired' | 'claimed' | 'pending' | 'cancelled';

/** Proposal lifecycle status */
export type ProposalStatus = 'active' | 'passed' | 'rejected' | 'executed' | 'expired';

/** Individual insurance policy */
export interface Policy {
  id: string;
  contractId: string;
  holder: string;
  region: string;
  coverageType: CoverageType;
  status: PolicyStatus;
  premium: number;
  coverageAmount: number;
  startDate: string;
  endDate: string;
  triggerThreshold: number;
  currentValue: number;
  createdAt: string;
  updatedAt: string;
}

/** Payout record for a triggered policy */
export interface Payout {
  id: string;
  policyId: string;
  amount: number;
  triggerValue: number;
  triggerTimestamp: string;
  txHash: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: string;
}

/** Weather data from oracle feeds */
export interface WeatherData {
  regionId: string;
  temperature: number;
  rainfall: number;
  humidity: number;
  windSpeed: number;
  timestamp: string;
  source: string;
  confidence: number;
}

/** Monitored geographic region */
export interface Region {
  id: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
  activePolicies: number;
  totalCoverage: number;
}

/** Risk pool for capital providers */
export interface RiskPool {
  id: string;
  name: string;
  region: string;
  coverageType: CoverageType;
  totalDeposits: number;
  availableCapital: number;
  utilization: number;
  apy: number;
  depositors: number;
  maxCapacity: number;
  status: 'active' | 'paused' | 'full';
}

/** Individual share in a risk pool */
export interface PoolShare {
  poolId: string;
  depositor: string;
  amount: number;
  sharePercentage: number;
  earnedYield: number;
  depositDate: string;
  lockUntil: string;
}

/** Governance proposal */
export interface Proposal {
  id: string;
  title: string;
  description: string;
  proposer: string;
  status: ProposalStatus;
  votesFor: number;
  votesAgainst: number;
  votesAbstain: number;
  quorum: number;
  startDate: string;
  endDate: string;
  executionData?: string;
  createdAt: string;
}

/** Individual vote on a proposal */
export interface Vote {
  proposalId: string;
  voter: string;
  choice: 'for' | 'against' | 'abstain';
  weight: number;
  timestamp: string;
  txHash: string;
}

/** Oracle data feed status */
export interface OracleFeed {
  id: string;
  name: string;
  provider: string;
  regionId: string;
  dataType: 'rainfall' | 'temperature' | 'humidity' | 'wind_speed';
  lastUpdate: string;
  updateFrequency: number;
  status: 'active' | 'stale' | 'offline';
  reliability: number;
}

/** Dashboard statistics */
export interface DashboardStats {
  totalPolicies: number;
  activePolicies: number;
  totalCoverage: number;
  totalPayouts: number;
  totalDeposits: number;
  averageApy: number;
  activeRegions: number;
  oraclesOnline: number;
}

/** Transaction record */
export interface Transaction {
  hash: string;
  type: 'policy_purchase' | 'claim' | 'deposit' | 'withdrawal' | 'vote' | 'payout';
  amount: number;
  timestamp: string;
  status: 'pending' | 'success' | 'failed';
  from: string;
  to: string;
}

/** Notification for the user */
export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}
