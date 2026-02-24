import React from 'react';
import { Activity, CheckCircle, AlertTriangle, XCircle, RefreshCw } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import StatusBadge from '../components/common/StatusBadge';
import OracleCard from '../components/oracle/OracleCard';
import { formatRelativeTime } from '../utils';
import type { OracleFeed } from '../types';

// Placeholder oracle feeds for UI structure
const PLACEHOLDER_FEEDS: OracleFeed[] = [
  {
    id: 'oracle-1',
    name: 'Nairobi Rainfall',
    provider: 'OpenWeatherMap',
    regionId: 'nairobi-ke',
    dataType: 'rainfall',
    lastUpdate: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    updateFrequency: 3600,
    status: 'active',
    reliability: 99.2,
  },
  {
    id: 'oracle-2',
    name: 'Mombasa Temperature',
    provider: 'WeatherAPI',
    regionId: 'mombasa-ke',
    dataType: 'temperature',
    lastUpdate: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    updateFrequency: 3600,
    status: 'active',
    reliability: 98.5,
  },
  {
    id: 'oracle-3',
    name: 'Lagos Rainfall',
    provider: 'OpenWeatherMap',
    regionId: 'lagos-ng',
    dataType: 'rainfall',
    lastUpdate: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    updateFrequency: 3600,
    status: 'active',
    reliability: 97.8,
  },
  {
    id: 'oracle-4',
    name: 'Abuja Humidity',
    provider: 'WeatherAPI',
    regionId: 'abuja-ng',
    dataType: 'humidity',
    lastUpdate: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    updateFrequency: 3600,
    status: 'active',
    reliability: 96.1,
  },
  {
    id: 'oracle-5',
    name: 'Mexico City Wind',
    provider: 'OpenWeatherMap',
    regionId: 'mexico-city-mx',
    dataType: 'wind_speed',
    lastUpdate: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    updateFrequency: 3600,
    status: 'active',
    reliability: 99.5,
  },
  {
    id: 'oracle-6',
    name: 'Guadalajara Rainfall',
    provider: 'WeatherAPI',
    regionId: 'guadalajara-mx',
    dataType: 'rainfall',
    lastUpdate: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    updateFrequency: 3600,
    status: 'stale',
    reliability: 94.3,
  },
  {
    id: 'oracle-7',
    name: 'Bogota Temperature',
    provider: 'OpenWeatherMap',
    regionId: 'bogota-co',
    dataType: 'temperature',
    lastUpdate: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    updateFrequency: 3600,
    status: 'active',
    reliability: 98.9,
  },
  {
    id: 'oracle-8',
    name: 'Medellin Rainfall',
    provider: 'WeatherAPI',
    regionId: 'medellin-co',
    dataType: 'rainfall',
    lastUpdate: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    updateFrequency: 3600,
    status: 'active',
    reliability: 97.2,
  },
];

const OracleStatus: React.FC = () => {
  const activeFeedsCount = PLACEHOLDER_FEEDS.filter(
    (f) => f.status === 'active',
  ).length;
  const staleFeedsCount = PLACEHOLDER_FEEDS.filter(
    (f) => f.status === 'stale',
  ).length;
  const offlineFeedsCount = PLACEHOLDER_FEEDS.filter(
    (f) => f.status === 'offline',
  ).length;
  const avgReliability =
    PLACEHOLDER_FEEDS.reduce((sum, f) => sum + f.reliability, 0) /
    PLACEHOLDER_FEEDS.length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="safi-section-title">Oracle Status</h1>
          <p className="safi-section-subtitle">
            Monitor weather data oracle feeds and health across all regions
          </p>
        </div>
        <Button variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
      </div>

      {/* Oracle Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="safi-stat-label">Active Feeds</p>
              <p className="text-xl font-bold text-green-600">
                {activeFeedsCount}
              </p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-yellow-50 p-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="safi-stat-label">Stale Feeds</p>
              <p className="text-xl font-bold text-yellow-600">
                {staleFeedsCount}
              </p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-red-50 p-2">
              <XCircle className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <p className="safi-stat-label">Offline Feeds</p>
              <p className="text-xl font-bold text-red-600">
                {offlineFeedsCount}
              </p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2">
              <Activity className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="safi-stat-label">Avg Reliability</p>
              <p className="text-xl font-bold">{avgReliability.toFixed(1)}%</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Oracle Feeds Grid */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">Data Feeds</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {PLACEHOLDER_FEEDS.map((feed) => (
            <OracleCard key={feed.id} feed={feed} />
          ))}
        </div>
      </div>

      {/* Feed Details Table */}
      <Card>
        <h2 className="mb-4 text-lg font-semibold">Feed Details</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left">
                <th className="pb-3 font-medium text-gray-500">Feed Name</th>
                <th className="pb-3 font-medium text-gray-500">Provider</th>
                <th className="pb-3 font-medium text-gray-500">Data Type</th>
                <th className="pb-3 font-medium text-gray-500">Last Update</th>
                <th className="pb-3 font-medium text-gray-500">Status</th>
                <th className="pb-3 font-medium text-gray-500">Reliability</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {PLACEHOLDER_FEEDS.map((feed) => (
                <tr key={feed.id} className="hover:bg-gray-50">
                  <td className="py-3 font-medium">{feed.name}</td>
                  <td className="py-3 text-gray-600">{feed.provider}</td>
                  <td className="py-3 capitalize text-gray-600">
                    {feed.dataType.replace('_', ' ')}
                  </td>
                  <td className="py-3 text-gray-500">
                    {formatRelativeTime(feed.lastUpdate)}
                  </td>
                  <td className="py-3">
                    <StatusBadge
                      status={
                        feed.status === 'active'
                          ? 'success'
                          : feed.status === 'stale'
                            ? 'warning'
                            : 'error'
                      }
                    >
                      {feed.status}
                    </StatusBadge>
                  </td>
                  <td className="py-3">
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
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default OracleStatus;
