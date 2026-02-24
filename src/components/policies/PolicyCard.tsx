import React from 'react';
import { Shield, Calendar, MapPin } from 'lucide-react';
import Card from '../common/Card';
import StatusBadge from '../common/StatusBadge';
import type { Policy } from '../../types';
import { formatCurrency, formatDate, coverageTypeLabel, coverageTypeColor } from '../../utils';

interface PolicyCardProps {
  policy: Policy;
  onClick?: () => void;
}

const statusMap: Record<string, 'success' | 'warning' | 'error' | 'info' | 'neutral'> = {
  active: 'success',
  pending: 'warning',
  expired: 'neutral',
  claimed: 'info',
  cancelled: 'error',
};

const PolicyCard: React.FC<PolicyCardProps> = ({ policy, onClick }) => {
  return (
    <Card hover onClick={onClick}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-lg"
            style={{ backgroundColor: `${coverageTypeColor(policy.coverageType)}15` }}
          >
            <Shield
              className="h-5 w-5"
              style={{ color: coverageTypeColor(policy.coverageType) }}
            />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">
              {coverageTypeLabel(policy.coverageType)}
            </h3>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <MapPin className="h-3.5 w-3.5" />
              {policy.region}
            </div>
          </div>
        </div>
        <StatusBadge status={statusMap[policy.status] || 'neutral'}>
          {policy.status}
        </StatusBadge>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-gray-500">Coverage</p>
          <p className="font-semibold">{formatCurrency(policy.coverageAmount)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Premium</p>
          <p className="font-semibold">{formatCurrency(policy.premium)}</p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1 text-xs text-gray-500">
        <Calendar className="h-3.5 w-3.5" />
        {formatDate(policy.startDate)} - {formatDate(policy.endDate)}
      </div>

      {/* Trigger Progress */}
      <div className="mt-3">
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">Trigger Progress</span>
          <span className="font-medium">
            {policy.currentValue} / {policy.triggerThreshold}
          </span>
        </div>
        <div className="mt-1 h-1.5 w-full rounded-full bg-gray-100">
          <div
            className="h-1.5 rounded-full bg-safi-secondary transition-all"
            style={{
              width: `${Math.min((policy.currentValue / policy.triggerThreshold) * 100, 100)}%`,
            }}
          />
        </div>
      </div>
    </Card>
  );
};

export default PolicyCard;
