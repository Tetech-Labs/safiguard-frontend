import React from 'react';
import { FileCheck, ExternalLink } from 'lucide-react';
import Card from '../common/Card';
import StatusBadge from '../common/StatusBadge';
import type { Payout } from '../../types';
import { formatCurrency, formatDate, truncateAddress } from '../../utils';

interface ClaimCardProps {
  payout: Payout;
}

const statusMap: Record<string, 'success' | 'warning' | 'error' | 'info'> = {
  pending: 'warning',
  processing: 'info',
  completed: 'success',
  failed: 'error',
};

const ClaimCard: React.FC<ClaimCardProps> = ({ payout }) => {
  return (
    <Card>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-safi-accent-50 p-2">
            <FileCheck className="h-5 w-5 text-safi-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">
              Payout #{payout.id.slice(0, 8)}
            </h3>
            <p className="text-sm text-gray-500">
              Policy: {payout.policyId}
            </p>
          </div>
        </div>
        <StatusBadge status={statusMap[payout.status] || 'info'}>
          {payout.status}
        </StatusBadge>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Amount</span>
          <span className="font-semibold text-safi-primary">
            {formatCurrency(payout.amount)}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Trigger Value</span>
          <span className="font-medium">{payout.triggerValue}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Date</span>
          <span className="text-gray-700">{formatDate(payout.createdAt)}</span>
        </div>
        {payout.txHash && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Tx Hash</span>
            <a
              href={`https://stellar.expert/explorer/testnet/tx/${payout.txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 font-mono text-xs text-safi-accent hover:underline"
            >
              {truncateAddress(payout.txHash, 6, 6)}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ClaimCard;
