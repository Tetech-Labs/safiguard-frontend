import React from 'react';
import {
  Shield,
  TrendingUp,
  Users,
  Activity,
  CloudRain,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import Card from '../components/common/Card';
import { useWallet } from '../hooks/useWallet';
import { formatCurrency, formatCompactNumber } from '../utils';

interface StatCardProps {
  title: string;
  value: string;
  change?: number;
  icon: React.ReactNode;
  iconBgColor: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  icon,
  iconBgColor,
}) => (
  <Card>
    <div className="flex items-center justify-between">
      <div>
        <p className="safi-stat-label">{title}</p>
        <p className="safi-stat-value mt-1">{value}</p>
        {change !== undefined && (
          <div className="mt-2 flex items-center text-sm">
            {change >= 0 ? (
              <ArrowUpRight className="mr-1 h-4 w-4 text-green-600" />
            ) : (
              <ArrowDownRight className="mr-1 h-4 w-4 text-red-600" />
            )}
            <span className={change >= 0 ? 'text-green-600' : 'text-red-600'}>
              {Math.abs(change)}%
            </span>
            <span className="ml-1 text-gray-500">vs last month</span>
          </div>
        )}
      </div>
      <div className={`rounded-xl p-3 ${iconBgColor}`}>{icon}</div>
    </div>
  </Card>
);

const Dashboard: React.FC = () => {
  const { isConnected } = useWallet();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="safi-section-title">Dashboard</h1>
        <p className="safi-section-subtitle">
          Overview of SafiGuard parametric insurance platform
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Policies"
          value={formatCompactNumber(1247)}
          change={12.5}
          icon={<Shield className="h-6 w-6 text-safi-primary" />}
          iconBgColor="bg-safi-primary-50"
        />
        <StatCard
          title="Total Coverage"
          value={formatCurrency(2450000)}
          change={8.3}
          icon={<TrendingUp className="h-6 w-6 text-safi-secondary" />}
          iconBgColor="bg-safi-secondary-50"
        />
        <StatCard
          title="Active Depositors"
          value={formatCompactNumber(342)}
          change={-2.1}
          icon={<Users className="h-6 w-6 text-safi-accent" />}
          iconBgColor="bg-safi-accent-50"
        />
        <StatCard
          title="Oracles Online"
          value="8/8"
          icon={<Activity className="h-6 w-6 text-green-600" />}
          iconBgColor="bg-green-50"
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            <div className="mt-4 space-y-4">
              {!isConnected ? (
                <div className="rounded-lg bg-gray-50 p-8 text-center">
                  <Shield className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2 text-gray-500">
                    Connect your wallet to view activity
                  </p>
                </div>
              ) : (
                <div className="rounded-lg bg-gray-50 p-8 text-center">
                  <Activity className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2 text-gray-500">No recent activity</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Weather Summary */}
        <div>
          <Card>
            <h2 className="text-lg font-semibold text-gray-900">Weather Alerts</h2>
            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3 rounded-lg bg-orange-50 p-3">
                <CloudRain className="mt-0.5 h-5 w-5 text-orange-600" />
                <div>
                  <p className="text-sm font-medium text-orange-900">
                    Low Rainfall - Nairobi
                  </p>
                  <p className="text-xs text-orange-700">
                    Rainfall 40% below average for the season
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg bg-blue-50 p-3">
                <CloudRain className="mt-0.5 h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-blue-900">
                    Heavy Rain - Lagos
                  </p>
                  <p className="text-xs text-blue-700">
                    150mm expected over next 48 hours
                  </p>
                </div>
              </div>
              <div className="rounded-lg bg-gray-50 p-3 text-center">
                <p className="text-sm text-gray-500">
                  6 other regions normal conditions
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
