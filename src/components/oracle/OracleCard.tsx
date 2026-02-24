import React from 'react';
import { Activity, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import Card from '../common/Card';
import type { OracleFeed } from '../../types';
import { formatRelativeTime } from '../../utils';

interface OracleCardProps {
  feed: OracleFeed;
}

const statusConfig = {
  active: {
    icon: CheckCircle,
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-200',
  },
  stale: {
    icon: AlertTriangle,
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
  },
  offline: {
    icon: XCircle,
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200',
  },
};

const OracleCard: React.FC<OracleCardProps> = ({ feed }) => {
  const config = statusConfig[feed.status];
  const StatusIcon = config.icon;

  return (
    <Card className={`border ${config.border}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <div className={`rounded-lg p-1.5 ${config.bg}`}>
            <Activity className={`h-4 w-4 ${config.color}`} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">{feed.name}</h4>
            <p className="text-xs text-gray-500">{feed.provider}</p>
          </div>
        </div>
        <StatusIcon className={`h-5 w-5 ${config.color}`} />
      </div>

      <div className="mt-3 space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">Data Type</span>
          <span className="font-medium capitalize">
            {feed.dataType.replace('_', ' ')}
          </span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">Last Update</span>
          <span className="font-medium">
            {formatRelativeTime(feed.lastUpdate)}
          </span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">Reliability</span>
          <span
            className={`font-medium ${
              feed.reliability >= 98
                ? 'text-green-600'
                : feed.reliability >= 95
                  ? 'text-yellow-600'
                  : 'text-red-600'
            }`}
          >
            {feed.reliability.toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Reliability bar */}
      <div className="mt-3 h-1.5 w-full rounded-full bg-gray-100">
        <div
          className={`h-1.5 rounded-full ${
            feed.reliability >= 98
              ? 'bg-green-500'
              : feed.reliability >= 95
                ? 'bg-yellow-500'
                : 'bg-red-500'
          }`}
          style={{ width: `${feed.reliability}%` }}
        />
      </div>
    </Card>
  );
};

export default OracleCard;
