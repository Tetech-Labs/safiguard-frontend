import React, { useState } from 'react';
import { ArrowUpFromLine, AlertCircle } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import type { PoolShare } from '../../types';
import { formatCurrency } from '../../utils';

interface WithdrawFormProps {
  share: PoolShare;
  onWithdraw: (amount: number) => Promise<void>;
}

const WithdrawForm: React.FC<WithdrawFormProps> = ({ share, onWithdraw }) => {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const withdrawAmount = parseFloat(amount) || 0;
  const isLocked = new Date(share.lockUntil) > new Date();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (withdrawAmount <= 0 || withdrawAmount > share.amount) return;

    setLoading(true);
    setError(null);

    try {
      await onWithdraw(withdrawAmount);
      setAmount('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Withdrawal failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <div className="flex items-center gap-2">
        <ArrowUpFromLine className="h-5 w-5 text-safi-secondary" />
        <h3 className="font-semibold text-gray-900">Withdraw</h3>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-gray-50 p-3">
          <p className="text-xs text-gray-500">Your Deposit</p>
          <p className="font-semibold">{formatCurrency(share.amount)}</p>
        </div>
        <div className="rounded-lg bg-gray-50 p-3">
          <p className="text-xs text-gray-500">Earned Yield</p>
          <p className="font-semibold text-green-600">
            {formatCurrency(share.earnedYield)}
          </p>
        </div>
      </div>

      {isLocked && (
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-yellow-50 p-3">
          <AlertCircle className="h-4 w-4 text-yellow-600" />
          <p className="text-sm text-yellow-800">
            Funds locked until {new Date(share.lockUntil).toLocaleDateString()}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label className="safi-label">Withdraw Amount (USD)</label>
          <input
            type="number"
            className="safi-input"
            placeholder="Enter withdrawal amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0"
            max={share.amount}
            step="0.01"
            disabled={isLocked}
          />
          <button
            type="button"
            onClick={() => setAmount(share.amount.toString())}
            className="mt-1 text-xs text-safi-primary hover:underline"
            disabled={isLocked}
          >
            Withdraw all
          </button>
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <Button
          type="submit"
          variant="secondary"
          loading={loading}
          disabled={withdrawAmount <= 0 || isLocked}
          className="w-full"
        >
          Withdraw {withdrawAmount > 0 ? formatCurrency(withdrawAmount) : ''}
        </Button>
      </form>
    </Card>
  );
};

export default WithdrawForm;
