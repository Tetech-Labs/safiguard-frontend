import React, { useState } from 'react';
import { FileEdit, AlertCircle } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';

interface ProposalFormProps {
  onSubmit: (title: string, description: string) => Promise<void>;
  onCancel: () => void;
}

const ProposalForm: React.FC<ProposalFormProps> = ({ onSubmit, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      setError('Title and description are required');
      return;
    }

    if (title.length > 100) {
      setError('Title must be 100 characters or less');
      return;
    }

    if (description.length > 2000) {
      setError('Description must be 2000 characters or less');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await onSubmit(title.trim(), description.trim());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create proposal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <div className="flex items-center gap-2">
        <FileEdit className="h-5 w-5 text-safi-primary" />
        <h3 className="font-semibold text-gray-900">Create New Proposal</h3>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label className="safi-label">Title</label>
          <input
            type="text"
            className="safi-input"
            placeholder="Enter proposal title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={100}
          />
          <p className="mt-1 text-xs text-gray-400">
            {title.length}/100 characters
          </p>
        </div>

        <div>
          <label className="safi-label">Description</label>
          <textarea
            className="safi-input min-h-[150px] resize-y"
            placeholder="Describe your proposal in detail..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={2000}
          />
          <p className="mt-1 text-xs text-gray-400">
            {description.length}/2000 characters
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <div className="flex gap-3">
          <Button type="submit" loading={loading} disabled={!title || !description}>
            Submit Proposal
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default ProposalForm;
