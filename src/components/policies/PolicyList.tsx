import React from 'react';
import PolicyCard from './PolicyCard';
import type { Policy } from '../../types';

interface PolicyListProps {
  policies: Policy[];
  onPolicyClick?: (policy: Policy) => void;
  emptyMessage?: string;
}

const PolicyList: React.FC<PolicyListProps> = ({
  policies,
  onPolicyClick,
  emptyMessage = 'No policies found.',
}) => {
  if (policies.length === 0) {
    return (
      <div className="rounded-lg bg-gray-50 p-8 text-center">
        <p className="text-gray-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {policies.map((policy) => (
        <PolicyCard
          key={policy.id}
          policy={policy}
          onClick={onPolicyClick ? () => onPolicyClick(policy) : undefined}
        />
      ))}
    </div>
  );
};

export default PolicyList;
