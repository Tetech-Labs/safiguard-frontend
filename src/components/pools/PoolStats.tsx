import React from 'react';
import { TrendingUp, Shield, Users, BarChart3 } from 'lucide-react';
import Card from '../common/Card';
import type { RiskPool } from '../../types';
import { formatCurrency, formatCompactNumber } from '../../utils';

interface PoolStatsProps {
  pool: RiskPool;
}

const PoolStats: React.FC<PoolStatsProps> = ({ pool }) => {
  const utilizationPct = Math.round(pool.utilization * 100);

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900">Pool Statistics</h3>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="rounded-lg bg-gray-50 p-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Shield className="h-3.5 w-3.5" />
            Total Deposits
          </div>
          <p className="mt-1 text-lg font-bold">
            {formatCurrency(pool.totalDeposits)}
          </p>
        </div>

        <div className="rounded-lg bg-gray-50 p-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <BarChart3 className="h-3.5 w-3.5" />
            Available Capital
          </div>
          <p className="mt-1 text-lg font-bold">
            {formatCurrency(pool.availableCapital)}
          </p>
        </div>

        <div className="rounded-lg bg-gray-50 p-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <TrendingUp className="h-3.5 w-3.5" />
            APY
          </div>
          <p className="mt-1 text-lg font-bold text-green-600">{pool.apy}%</p>
        </div>

        <div className="rounded-lg bg-gray-50 p-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Users className="h-3.5 w-3.5" />
            Depositors
          </div>
          <p className="mt-1 text-lg font-bold">
            {formatCompactNumber(pool.depositors)}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Pool Utilization</span>
          <span className="font-medium">{utilizationPct}%</span>
        </div>
        <div className="mt-2 h-3 w-full rounded-full bg-gray-100">
          <div
            className={`h-3 rounded-full transition-all ${
              utilizationPct > 80
                ? 'bg-red-500'
                : utilizationPct > 50
                  ? 'bg-yellow-500'
                  : 'bg-safi-primary'
            }`}
            style={{ width: `${utilizationPct}%` }}
          />
        </div>
        <div className="mt-1 flex justify-between text-xs text-gray-400">
          <span>0%</span>
          <span>Max: {formatCurrency(pool.maxCapacity)}</span>
        </div>
      </div>
    </Card>
  );
};

export default PoolStats;
