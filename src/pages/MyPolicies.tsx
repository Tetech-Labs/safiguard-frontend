import React from 'react';
import { Shield, Plus, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import PolicyCard from '../components/policies/PolicyCard';
import { useWallet } from '../hooks/useWallet';
import { usePolicies } from '../hooks/usePolicies';

const MyPolicies: React.FC = () => {
  const { isConnected } = useWallet();
  const { policies, activePolicies, loading, error } = usePolicies();

  if (!isConnected) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center animate-fade-in">
        <Card className="max-w-md text-center">
          <Shield className="mx-auto h-16 w-16 text-safi-primary" />
          <h2 className="mt-4 text-xl font-bold text-gray-900">
            Connect Your Wallet
          </h2>
          <p className="mt-2 text-gray-500">
            Connect your Freighter wallet to view your policies
          </p>
        </Card>
      </div>
    );
  }

  if (loading) {
    return <Loading message="Loading your policies..." />;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="safi-section-title">My Policies</h1>
          <p className="safi-section-subtitle">
            Manage your active and expired insurance policies
          </p>
        </div>
        <Link to="/buy-policy">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Buy New Policy
          </Button>
        </Link>
      </div>

      {/* Policy Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <p className="safi-stat-label">Active Policies</p>
          <p className="safi-stat-value text-safi-primary">
            {activePolicies.length}
          </p>
        </Card>
        <Card>
          <p className="safi-stat-label">Total Policies</p>
          <p className="safi-stat-value text-gray-900">{policies.length}</p>
        </Card>
        <Card>
          <p className="safi-stat-label">Total Coverage</p>
          <p className="safi-stat-value text-safi-accent">$0</p>
        </Card>
      </div>

      {/* Error State */}
      {error && (
        <div className="rounded-lg bg-red-50 p-4">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      {/* Policy List */}
      {policies.length === 0 ? (
        <Card className="text-center">
          <FileText className="mx-auto h-16 w-16 text-gray-300" />
          <h3 className="mt-4 text-lg font-semibold text-gray-900">
            No Policies Yet
          </h3>
          <p className="mt-2 text-gray-500">
            Purchase your first parametric insurance policy to get started.
          </p>
          <div className="mt-4">
            <Link to="/buy-policy">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Buy Your First Policy
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {policies.map((policy) => (
            <PolicyCard key={policy.id} policy={policy} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyPolicies;
