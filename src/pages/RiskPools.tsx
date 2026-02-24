import React from 'react';
import { Landmark, TrendingUp, Users, Wallet } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import PoolCard from '../components/pools/PoolCard';
import { useWallet } from '../hooks/useWallet';
import { useRiskPool } from '../hooks/useRiskPool';
import { formatCurrency } from '../utils';

// Placeholder pool data for UI structure
const PLACEHOLDER_POOLS = [
  {
    id: 'pool-1',
    name: 'East Africa Drought Pool',
    region: 'East Africa',
    coverageType: 'drought' as const,
    totalDeposits: 500000,
    availableCapital: 350000,
    utilization: 0.3,
    apy: 8.5,
    depositors: 45,
    maxCapacity: 1000000,
    status: 'active' as const,
  },
  {
    id: 'pool-2',
    name: 'West Africa Flood Pool',
    region: 'West Africa',
    coverageType: 'flood' as const,
    totalDeposits: 300000,
    availableCapital: 180000,
    utilization: 0.4,
    apy: 12.2,
    depositors: 28,
    maxCapacity: 750000,
    status: 'active' as const,
  },
  {
    id: 'pool-3',
    name: 'LATAM Temperature Pool',
    region: 'Latin America',
    coverageType: 'temperature' as const,
    totalDeposits: 200000,
    availableCapital: 160000,
    utilization: 0.2,
    apy: 6.8,
    depositors: 19,
    maxCapacity: 500000,
    status: 'active' as const,
  },
];

const RiskPools: React.FC = () => {
  const { isConnected } = useWallet();
  const { loading } = useRiskPool();

  if (loading) {
    return <Loading message="Loading risk pools..." />;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="safi-section-title">Risk Pools</h1>
        <p className="safi-section-subtitle">
          Provide liquidity to insurance pools and earn yield from premiums
        </p>
      </div>

      {/* Pool Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-safi-primary-50 p-2">
              <Landmark className="h-5 w-5 text-safi-primary" />
            </div>
            <div>
              <p className="safi-stat-label">Total Deposits</p>
              <p className="text-xl font-bold">{formatCurrency(1000000)}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="safi-stat-label">Average APY</p>
              <p className="text-xl font-bold text-green-600">9.2%</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="safi-stat-label">Total Depositors</p>
              <p className="text-xl font-bold">92</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-safi-secondary-50 p-2">
              <Wallet className="h-5 w-5 text-safi-secondary" />
            </div>
            <div>
              <p className="safi-stat-label">Your Deposits</p>
              <p className="text-xl font-bold">
                {isConnected ? formatCurrency(0) : '-'}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Pool List */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">Available Pools</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PLACEHOLDER_POOLS.map((pool) => (
            <PoolCard key={pool.id} pool={pool} />
          ))}
        </div>
      </div>

      {/* Info Section */}
      <Card>
        <h3 className="text-lg font-semibold">How Risk Pools Work</h3>
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-safi-primary-50 text-safi-primary font-bold">
              1
            </div>
            <h4 className="mt-3 font-medium">Deposit Capital</h4>
            <p className="mt-1 text-sm text-gray-500">
              Choose a pool and deposit XLM to provide coverage capital for
              policyholders.
            </p>
          </div>
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-safi-secondary-50 text-safi-secondary font-bold">
              2
            </div>
            <h4 className="mt-3 font-medium">Earn Premiums</h4>
            <p className="mt-1 text-sm text-gray-500">
              Earn a share of premiums proportional to your deposit as
              policyholders purchase coverage.
            </p>
          </div>
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-safi-accent-50 text-safi-accent font-bold">
              3
            </div>
            <h4 className="mt-3 font-medium">Manage Risk</h4>
            <p className="mt-1 text-sm text-gray-500">
              Capital may be used for payouts when trigger events occur.
              Diversify across pools for lower risk.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default RiskPools;
