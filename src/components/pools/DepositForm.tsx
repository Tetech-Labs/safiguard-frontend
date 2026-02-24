import React, { useState } from 'react';
import { Landmark, AlertCircle } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import type { RiskPool } from '../../types';
import { formatCurrency } from '../../utils';

interface DepositFormProps {
  pool: RiskPool;
  onDeposit: (amount: number) => Promise<void>;
  maxAmount?: number;
}

const DepositForm: React.FC<DepositFormProps> = ({ pool, onDeposit, maxAmount }) => {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const remaining = pool.maxCapacity - pool.totalDeposits;
  const depositAmount = parseFloat(amount) || 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (depositAmount <= 0) return;

    setLoading(true);
    setError(null);

    try {
      await onDeposit(depositAmount);
      setAmount('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Deposit failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <div className="flex items-center gap-2">
        <Landmark className="h-5 w-5 text-safi-primary" />
        <h3 className="font-semibold text-gray-900">Deposit to Pool</h3>
      </div>

      <div className="mt-3 rounded-lg bg-gray-50 p-3">
        <p className="text-sm font-medium">{pool.name}</p>
        <p className="text-xs text-gray-500">
          Remaining capacity: {formatCurrency(remaining)}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label className="safi-label">Amount (USD)</label>
          <input
            type="number"
            className="safi-input"
            placeholder="Enter deposit amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="1"
            max={maxAmount || remaining}
            step="0.01"
          />
          {maxAmount && (
            <p className="mt-1 text-xs text-gray-500">
              Max: {formatCurrency(maxAmount)}
            </p>
          )}
        </div>

        {depositAmount > 0 && (
          <div className="rounded-lg bg-safi-primary-50 p-3">
            <p className="text-xs text-gray-600">Estimated APY</p>
            <p className="text-lg font-bold text-safi-primary">{pool.apy}%</p>
            <p className="text-xs text-gray-500">
              Estimated monthly return:{' '}
              {formatCurrency(depositAmount * (pool.apy / 100 / 12))}
            </p>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <Button
          type="submit"
          loading={loading}
          disabled={depositAmount <= 0 || pool.status !== 'active'}
          className="w-full"
        >
          Deposit {depositAmount > 0 ? formatCurrency(depositAmount) : ''}
        </Button>
      </form>
    </Card>
  );
};

export default DepositForm;
