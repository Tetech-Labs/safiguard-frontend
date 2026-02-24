import React from 'react';
import { Vote, Clock, User } from 'lucide-react';
import Card from '../common/Card';
import StatusBadge from '../common/StatusBadge';
import VoteButton from './VoteButton';
import type { Proposal } from '../../types';
import { truncateAddress, formatDate, formatCompactNumber } from '../../utils';

interface ProposalCardProps {
  proposal: Proposal;
  onVote?: (proposalId: string, choice: 'for' | 'against' | 'abstain') => void;
}

const statusMap: Record<string, 'success' | 'warning' | 'error' | 'info' | 'neutral'> = {
  active: 'info',
  passed: 'success',
  rejected: 'error',
  executed: 'success',
  expired: 'neutral',
};

const ProposalCard: React.FC<ProposalCardProps> = ({ proposal, onVote }) => {
  const totalVotes = proposal.votesFor + proposal.votesAgainst + proposal.votesAbstain;
  const forPct = totalVotes > 0 ? (proposal.votesFor / totalVotes) * 100 : 0;
  const againstPct = totalVotes > 0 ? (proposal.votesAgainst / totalVotes) * 100 : 0;
  const quorumPct = totalVotes > 0 ? (totalVotes / proposal.quorum) * 100 : 0;

  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <StatusBadge status={statusMap[proposal.status] || 'neutral'}>
              {proposal.status}
            </StatusBadge>
            <span className="text-xs text-gray-400">{proposal.id}</span>
          </div>
          <h3 className="mt-2 text-lg font-semibold text-gray-900">
            {proposal.title}
          </h3>
          <p className="mt-1 text-sm text-gray-500 line-clamp-2">
            {proposal.description}
          </p>

          {/* Proposer & Dates */}
          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <User className="h-3.5 w-3.5" />
              {truncateAddress(proposal.proposer, 4, 4)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {formatDate(proposal.startDate)} - {formatDate(proposal.endDate)}
            </span>
          </div>
        </div>
      </div>

      {/* Vote Results */}
      <div className="mt-4">
        <div className="flex justify-between text-sm">
          <span className="text-green-600">
            For: {formatCompactNumber(proposal.votesFor)} ({forPct.toFixed(1)}%)
          </span>
          <span className="text-red-600">
            Against: {formatCompactNumber(proposal.votesAgainst)} ({againstPct.toFixed(1)}%)
          </span>
        </div>

        {/* Vote Bar */}
        <div className="mt-2 flex h-3 w-full overflow-hidden rounded-full bg-gray-100">
          <div
            className="bg-green-500 transition-all"
            style={{ width: `${forPct}%` }}
          />
          <div
            className="bg-red-500 transition-all"
            style={{ width: `${againstPct}%` }}
          />
        </div>

        {/* Quorum */}
        <div className="mt-2 flex justify-between text-xs text-gray-500">
          <span>
            Quorum: {formatCompactNumber(totalVotes)} /{' '}
            {formatCompactNumber(proposal.quorum)}
          </span>
          <span>{Math.min(quorumPct, 100).toFixed(0)}% reached</span>
        </div>
      </div>

      {/* Vote Actions */}
      {proposal.status === 'active' && onVote && (
        <div className="mt-4 flex gap-2">
          <VoteButton
            choice="for"
            onClick={() => onVote(proposal.id, 'for')}
          />
          <VoteButton
            choice="against"
            onClick={() => onVote(proposal.id, 'against')}
          />
          <VoteButton
            choice="abstain"
            onClick={() => onVote(proposal.id, 'abstain')}
          />
        </div>
      )}
    </Card>
  );
};

export default ProposalCard;
