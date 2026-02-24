import React, { useState } from 'react';
import { BarChart3, TrendingUp, Map, Calendar } from 'lucide-react';
import Card from '../components/common/Card';
import { formatCurrency, formatCompactNumber } from '../utils';

type TimeRange = '7d' | '30d' | '90d' | '1y' | 'all';

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState<TimeRange>('30d');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="safi-section-title">Analytics</h1>
          <p className="safi-section-subtitle">
            Platform metrics, trends, and data visualization
          </p>
        </div>
        <div className="flex gap-1 rounded-lg bg-gray-100 p-1">
          {(['7d', '30d', '90d', '1y', 'all'] as TimeRange[]).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                timeRange === range
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {range.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <p className="safi-stat-label">Policies Sold</p>
          <p className="safi-stat-value text-safi-primary">
            {formatCompactNumber(1247)}
          </p>
          <p className="mt-1 text-xs text-green-600">+12% from previous period</p>
        </Card>
        <Card>
          <p className="safi-stat-label">Premium Volume</p>
          <p className="safi-stat-value text-safi-secondary">
            {formatCurrency(85700)}
          </p>
          <p className="mt-1 text-xs text-green-600">+8% from previous period</p>
        </Card>
        <Card>
          <p className="safi-stat-label">Claims Paid</p>
          <p className="safi-stat-value text-safi-accent">
            {formatCurrency(42300)}
          </p>
          <p className="mt-1 text-xs text-red-600">+23% from previous period</p>
        </Card>
        <Card>
          <p className="safi-stat-label">Loss Ratio</p>
          <p className="safi-stat-value text-gray-900">49.4%</p>
          <p className="mt-1 text-xs text-gray-500">Target: below 60%</p>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Premium Volume Chart Placeholder */}
        <Card>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Premium Volume</h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          <div className="mt-4 flex h-64 items-center justify-center rounded-lg bg-gray-50">
            <div className="text-center">
              <BarChart3 className="mx-auto h-12 w-12 text-gray-300" />
              <p className="mt-2 text-sm text-gray-400">
                Chart will render with live data
              </p>
              <p className="text-xs text-gray-400">
                (Recharts integration ready)
              </p>
            </div>
          </div>
        </Card>

        {/* Claims Trend Chart Placeholder */}
        <Card>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Claims Trend</h3>
            <TrendingUp className="h-5 w-5 text-gray-400" />
          </div>
          <div className="mt-4 flex h-64 items-center justify-center rounded-lg bg-gray-50">
            <div className="text-center">
              <TrendingUp className="mx-auto h-12 w-12 text-gray-300" />
              <p className="mt-2 text-sm text-gray-400">
                Trend chart will render with live data
              </p>
              <p className="text-xs text-gray-400">
                (Recharts integration ready)
              </p>
            </div>
          </div>
        </Card>

        {/* Regional Coverage Map Placeholder */}
        <Card>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Regional Coverage</h3>
            <Map className="h-5 w-5 text-gray-400" />
          </div>
          <div className="mt-4 flex h-64 items-center justify-center rounded-lg bg-gray-50">
            <div className="text-center">
              <Map className="mx-auto h-12 w-12 text-gray-300" />
              <p className="mt-2 text-sm text-gray-400">
                Map showing coverage by region
              </p>
              <p className="text-xs text-gray-400">
                (React-Leaflet integration ready)
              </p>
            </div>
          </div>
        </Card>

        {/* Coverage by Type Placeholder */}
        <Card>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Coverage Distribution</h3>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <div className="mt-4 space-y-3">
            {[
              { type: 'Drought', pct: 42, color: 'bg-orange-500' },
              { type: 'Flood', pct: 28, color: 'bg-blue-500' },
              { type: 'Excess Rain', pct: 15, color: 'bg-indigo-500' },
              { type: 'Temperature', pct: 10, color: 'bg-red-500' },
              { type: 'Wind', pct: 5, color: 'bg-purple-500' },
            ].map((item) => (
              <div key={item.type}>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{item.type}</span>
                  <span className="font-medium">{item.pct}%</span>
                </div>
                <div className="mt-1 h-2 w-full rounded-full bg-gray-100">
                  <div
                    className={`h-2 rounded-full ${item.color}`}
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
