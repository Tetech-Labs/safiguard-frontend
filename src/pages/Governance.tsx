import React, { useState } from 'react';
import { Vote, Plus, Clock, CheckCircle, XCircle } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import StatusBadge from '../components/common/StatusBadge';
import ProposalCard from '../components/governance/ProposalCard';
import { useWallet } from '../hooks/useWallet';
import type { Proposal } from '../types';

// Placeholder proposals for UI structure
const PLACEHOLDER_PROPOSALS: Proposal[] = [
  {
    id: 'PROP-001',
    title: 'Add Wind Coverage for East Africa',
    description:
      'Proposal to introduce wind speed coverage for the Nairobi and Mombasa regions. This would protect farmers from crop damage due to high winds during the dry season.',
    proposer: 'GABCDEF1234567890ABCDEF1234567890ABCDEF1234567890ABCDEF12',
    status: 'active',
    votesFor: 15000,
    votesAgainst: 3200,
    votesAbstain: 800,
    quorum: 20000,
    startDate: '2024-03-10T00:00:00Z',
    endDate: '2024-03-24T00:00:00Z',
    createdAt: '2024-03-10T00:00:00Z',
  },
  {
    id: 'PROP-002',
    title: 'Adjust Premium Rates for Drought Coverage',
    description:
      'Based on historical data analysis, this proposal suggests reducing drought premiums by 15% for regions with improved irrigation infrastructure.',
    proposer: 'GXYZ1234567890ABCDEF1234567890ABCDEF1234567890ABCDEF1234',
    status: 'passed',
    votesFor: 28000,
    votesAgainst: 5000,
    votesAbstain: 2000,
    quorum: 20000,
    startDate: '2024-02-15T00:00:00Z',
    endDate: '2024-03-01T00:00:00Z',
    createdAt: '2024-02-15T00:00:00Z',
  },
  {
    id: 'PROP-003',
    title: 'Increase Oracle Update Frequency',
    description:
      'Proposal to increase weather oracle update frequency from every 6 hours to every 2 hours for improved accuracy in trigger detection.',
    proposer: 'GABC9876543210FEDCBA9876543210FEDCBA9876543210FEDCBA9876',
    status: 'rejected',
    votesFor: 8000,
    votesAgainst: 18000,
    votesAbstain: 4000,
    quorum: 20000,
    startDate: '2024-02-01T00:00:00Z',
    endDate: '2024-02-15T00:00:00Z',
    createdAt: '2024-02-01T00:00:00Z',
  },
];

type FilterStatus = 'all' | 'active' | 'passed' | 'rejected';

const Governance: React.FC = () => {
  const { isConnected } = useWallet();
  const [filter, setFilter] = useState<FilterStatus>('all');

  const filteredProposals =
    filter === 'all'
      ? PLACEHOLDER_PROPOSALS
      : PLACEHOLDER_PROPOSALS.filter((p) => p.status === filter);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="safi-section-title">Governance</h1>
          <p className="safi-section-subtitle">
            Participate in protocol governance by voting on proposals
          </p>
        </div>
        {isConnected && (
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Proposal
          </Button>
        )}
      </div>

      {/* Governance Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-safi-primary-50 p-2">
              <Vote className="h-5 w-5 text-safi-primary" />
            </div>
            <div>
              <p className="safi-stat-label">Active Proposals</p>
              <p className="text-xl font-bold">1</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="safi-stat-label">Passed</p>
              <p className="text-xl font-bold">1</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-red-50 p-2">
              <XCircle className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <p className="safi-stat-label">Rejected</p>
              <p className="text-xl font-bold">1</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {(['all', 'active', 'passed', 'rejected'] as FilterStatus[]).map(
          (status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === status
                  ? 'bg-safi-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ),
        )}
      </div>

      {/* Proposal List */}
      <div className="space-y-4">
        {filteredProposals.map((proposal) => (
          <ProposalCard key={proposal.id} proposal={proposal} />
        ))}
        {filteredProposals.length === 0 && (
          <Card className="text-center">
            <Clock className="mx-auto h-12 w-12 text-gray-300" />
            <p className="mt-4 text-gray-500">No proposals match the selected filter</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Governance;
