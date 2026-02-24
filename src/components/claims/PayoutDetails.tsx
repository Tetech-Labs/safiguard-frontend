import React from 'react';
import { DollarSign, Clock, Hash, MapPin } from 'lucide-react';
import Card from '../common/Card';
import type { Payout } from '../../types';
import { formatCurrency, formatDate, truncateAddress } from '../../utils';

interface PayoutDetailsProps {
  payout: Payout;
  region?: string;
  coverageType?: string;
}

const PayoutDetails: React.FC<PayoutDetailsProps> = ({
  payout,
  region,
  coverageType,
}) => {
  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900">Payout Details</h3>

      <div className="mt-4 space-y-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-green-50 p-2">
            <DollarSign className="h-5 w-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Payout Amount</p>
            <p className="text-xl font-bold text-green-600">
              {formatCurrency(payout.amount)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-start gap-2">
            <Clock className="mt-0.5 h-4 w-4 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Trigger Time</p>
              <p className="text-sm font-medium">
                {formatDate(payout.triggerTimestamp, 'MMM d, yyyy HH:mm')}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Hash className="mt-0.5 h-4 w-4 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Trigger Value</p>
              <p className="text-sm font-medium">{payout.triggerValue}</p>
            </div>
          </div>
        </div>

        {region && (
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Region</p>
              <p className="text-sm font-medium">{region}</p>
            </div>
          </div>
        )}

        {coverageType && (
          <div>
            <p className="text-xs text-gray-500">Coverage Type</p>
            <p className="text-sm font-medium capitalize">{coverageType}</p>
          </div>
        )}

        {payout.txHash && (
          <div className="rounded-lg bg-gray-50 p-3">
            <p className="text-xs text-gray-500">Transaction Hash</p>
            <p className="mt-0.5 font-mono text-xs text-gray-700">
              {truncateAddress(payout.txHash, 12, 12)}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default PayoutDetails;
