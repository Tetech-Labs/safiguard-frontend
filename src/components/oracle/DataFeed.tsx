import React from 'react';
import { Database, Clock, TrendingUp } from 'lucide-react';
import Card from '../common/Card';
import StatusBadge from '../common/StatusBadge';
import type { WeatherData } from '../../types';
import { formatRelativeTime } from '../../utils';

interface DataFeedProps {
  regionName: string;
  data: WeatherData | null;
  loading?: boolean;
}

const DataFeed: React.FC<DataFeedProps> = ({ regionName, data, loading }) => {
  if (loading) {
    return (
      <Card>
        <div className="animate-pulse space-y-3">
          <div className="h-4 w-32 rounded bg-gray-200" />
          <div className="h-8 w-24 rounded bg-gray-200" />
          <div className="space-y-2">
            <div className="h-3 w-full rounded bg-gray-200" />
            <div className="h-3 w-3/4 rounded bg-gray-200" />
          </div>
        </div>
      </Card>
    );
  }

  if (!data) {
    return (
      <Card>
        <div className="flex items-center gap-2">
          <Database className="h-5 w-5 text-gray-400" />
          <h4 className="font-semibold text-gray-900">{regionName}</h4>
        </div>
        <p className="mt-2 text-sm text-gray-500">No data available</p>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <Database className="h-5 w-5 text-safi-accent" />
          <div>
            <h4 className="font-semibold text-gray-900">{regionName}</h4>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Clock className="h-3 w-3" />
              {formatRelativeTime(data.timestamp)}
            </div>
          </div>
        </div>
        <StatusBadge status={data.confidence >= 0.9 ? 'success' : 'warning'}>
          {(data.confidence * 100).toFixed(0)}% confidence
        </StatusBadge>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-orange-50 p-2.5">
          <p className="text-xs text-orange-700">Temperature</p>
          <p className="text-lg font-bold text-orange-900">
            {data.temperature.toFixed(1)}°C
          </p>
        </div>
        <div className="rounded-lg bg-blue-50 p-2.5">
          <p className="text-xs text-blue-700">Rainfall</p>
          <p className="text-lg font-bold text-blue-900">
            {data.rainfall.toFixed(1)} mm
          </p>
        </div>
        <div className="rounded-lg bg-teal-50 p-2.5">
          <p className="text-xs text-teal-700">Humidity</p>
          <p className="text-lg font-bold text-teal-900">
            {data.humidity.toFixed(0)}%
          </p>
        </div>
        <div className="rounded-lg bg-purple-50 p-2.5">
          <p className="text-xs text-purple-700">Wind Speed</p>
          <p className="text-lg font-bold text-purple-900">
            {data.windSpeed.toFixed(1)} m/s
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1 text-xs text-gray-400">
        <TrendingUp className="h-3 w-3" />
        Source: {data.source}
      </div>
    </Card>
  );
};

export default DataFeed;
