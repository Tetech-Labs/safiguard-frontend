import React from 'react';
import { TrendingUp, Users, Landmark } from 'lucide-react';
import Card from '../common/Card';
import StatusBadge from '../common/StatusBadge';
import Button from '../common/Button';
import type { RiskPool } from '../../types';
import { formatCurrency, coverageTypeLabel } from '../../utils';

interface PoolCardProps {
  pool: RiskPool;
  onDeposit?: () => void;
}

const PoolCard: React.FC<PoolCardProps> = ({ pool, onDeposit }) => {
  const utilizationPct = Math.round(pool.utilization * 100);

  return (
    <Card>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-gray-900">{pool.name}</h3>
          <p className="text-sm text-gray-500">
            {pool.region} - {coverageTypeLabel(pool.coverageType)}
          </p>
        </div>
        <StatusBadge
          status={
            pool.status === 'active'
              ? 'success'
              : pool.status === 'paused'
                ? 'warning'
                : 'neutral'
          }
        >
          {pool.status}
        </StatusBadge>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Landmark className="h-3.5 w-3.5" />
            Total Deposits
          </div>
          <p className="mt-0.5 font-semibold">
            {formatCurrency(pool.totalDeposits)}
          </p>
        </div>
        <div>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <TrendingUp className="h-3.5 w-3.5" />
            APY
          </div>
          <p className="mt-0.5 font-semibold text-green-600">{pool.apy}%</p>
        </div>
      </div>

      <div className="mt-3">
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">Utilization</span>
          <span className="font-medium">{utilizationPct}%</span>
        </div>
        <div className="mt-1 h-2 w-full rounded-full bg-gray-100">
          <div
            className={`h-2 rounded-full transition-all ${
              utilizationPct > 80
                ? 'bg-red-500'
                : utilizationPct > 50
                  ? 'bg-yellow-500'
                  : 'bg-safi-primary'
            }`}
            style={{ width: `${utilizationPct}%` }}
          />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <Users className="h-3.5 w-3.5" />
          {pool.depositors} depositors
        </div>
        <Button size="sm" onClick={onDeposit} disabled={pool.status !== 'active'}>
          Deposit
        </Button>
      </div>
    </Card>
  );
};

export default PoolCard;
