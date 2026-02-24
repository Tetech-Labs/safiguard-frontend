import React from 'react';
import { FileCheck, Clock, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import Card from '../components/common/Card';
import StatusBadge from '../components/common/StatusBadge';
import { useWallet } from '../hooks/useWallet';
import { formatCurrency, formatDate, truncateAddress } from '../utils';

// Placeholder data for UI structure
const PLACEHOLDER_CLAIMS = [
  {
    id: 'CLM-001',
    policyId: 'POL-001',
    region: 'Nairobi',
    coverageType: 'drought',
    triggerValue: 12.5,
    amount: 2500,
    status: 'completed' as const,
    txHash: 'GABCDEF1234567890ABCDEF1234567890ABCDEF1234567890ABCDEF12',
    timestamp: '2024-03-15T10:30:00Z',
  },
  {
    id: 'CLM-002',
    policyId: 'POL-003',
    region: 'Lagos',
    coverageType: 'flood',
    triggerValue: 180.0,
    amount: 5000,
    status: 'processing' as const,
    txHash: '',
    timestamp: '2024-03-20T14:00:00Z',
  },
  {
    id: 'CLM-003',
    policyId: 'POL-005',
    region: 'Mexico City',
    coverageType: 'excess_rain',
    triggerValue: 95.0,
    amount: 1800,
    status: 'pending' as const,
    txHash: '',
    timestamp: '2024-03-22T08:15:00Z',
  },
];

const statusConfig = {
  pending: { icon: Clock, color: 'warning' as const, label: 'Pending' },
  processing: { icon: AlertTriangle, color: 'info' as const, label: 'Processing' },
  completed: { icon: CheckCircle, color: 'success' as const, label: 'Completed' },
  failed: { icon: XCircle, color: 'error' as const, label: 'Failed' },
};

const Claims: React.FC = () => {
  const { isConnected } = useWallet();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="safi-section-title">Claims</h1>
        <p className="safi-section-subtitle">
          View your claim history and payout status. Claims are automatically triggered
          when oracle data confirms a qualifying event.
        </p>
      </div>

      {/* Claims Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2">
              <FileCheck className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="safi-stat-label">Total Claims</p>
              <p className="text-xl font-bold">3</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="safi-stat-label">Completed</p>
              <p className="text-xl font-bold">1</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-yellow-50 p-2">
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="safi-stat-label">Pending</p>
              <p className="text-xl font-bold">2</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-safi-primary-50 p-2">
              <FileCheck className="h-5 w-5 text-safi-primary" />
            </div>
            <div>
              <p className="safi-stat-label">Total Paid Out</p>
              <p className="text-xl font-bold">{formatCurrency(2500)}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Claims List */}
      {!isConnected ? (
        <Card className="text-center">
          <FileCheck className="mx-auto h-16 w-16 text-gray-300" />
          <p className="mt-4 text-gray-500">Connect your wallet to view claims</p>
        </Card>
      ) : (
        <Card>
          <h2 className="mb-4 text-lg font-semibold">Claim History</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-3 font-medium text-gray-500">Claim ID</th>
                  <th className="pb-3 font-medium text-gray-500">Region</th>
                  <th className="pb-3 font-medium text-gray-500">Type</th>
                  <th className="pb-3 font-medium text-gray-500">Amount</th>
                  <th className="pb-3 font-medium text-gray-500">Status</th>
                  <th className="pb-3 font-medium text-gray-500">Date</th>
                  <th className="pb-3 font-medium text-gray-500">Tx Hash</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {PLACEHOLDER_CLAIMS.map((claim) => {
                  const config = statusConfig[claim.status];
                  return (
                    <tr key={claim.id} className="hover:bg-gray-50">
                      <td className="py-3 font-mono text-xs">{claim.id}</td>
                      <td className="py-3">{claim.region}</td>
                      <td className="py-3 capitalize">{claim.coverageType}</td>
                      <td className="py-3 font-medium">
                        {formatCurrency(claim.amount)}
                      </td>
                      <td className="py-3">
                        <StatusBadge status={config.color}>
                          {config.label}
                        </StatusBadge>
                      </td>
                      <td className="py-3 text-gray-500">
                        {formatDate(claim.timestamp)}
                      </td>
                      <td className="py-3 font-mono text-xs text-gray-500">
                        {claim.txHash ? truncateAddress(claim.txHash, 6, 6) : '-'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Claims;
