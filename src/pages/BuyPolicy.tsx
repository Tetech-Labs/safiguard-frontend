import React, { useState } from 'react';
import { Shield, ChevronRight, AlertCircle } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { useWallet } from '../hooks/useWallet';
import type { CoverageType } from '../types';
import { MONITORED_REGIONS } from '../config/regions';
import { coverageTypeLabel, formatCurrency } from '../utils';

const COVERAGE_TYPES: CoverageType[] = [
  'drought',
  'flood',
  'excess_rain',
  'temperature',
  'wind',
];

const DURATION_OPTIONS = [
  { label: '30 Days', value: 30 },
  { label: '60 Days', value: 60 },
  { label: '90 Days', value: 90 },
  { label: '180 Days', value: 180 },
];

const BuyPolicy: React.FC = () => {
  const { isConnected } = useWallet();
  const [step, setStep] = useState(1);
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedCoverage, setSelectedCoverage] = useState<CoverageType | ''>('');
  const [selectedDuration, setSelectedDuration] = useState(30);
  const [coverageAmount, setCoverageAmount] = useState('');

  const estimatedPremium = coverageAmount
    ? parseFloat(coverageAmount) * 0.035
    : 0;

  if (!isConnected) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center animate-fade-in">
        <Card className="max-w-md text-center">
          <Shield className="mx-auto h-16 w-16 text-safi-primary" />
          <h2 className="mt-4 text-xl font-bold text-gray-900">
            Connect Your Wallet
          </h2>
          <p className="mt-2 text-gray-500">
            Connect your Freighter wallet to purchase a policy
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="safi-section-title">Buy Insurance Policy</h1>
        <p className="safi-section-subtitle">
          Protect your crops and assets with parametric coverage
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4].map((s) => (
          <React.Fragment key={s}>
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                step >= s
                  ? 'bg-safi-primary text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}
            >
              {s}
            </div>
            {s < 4 && (
              <div
                className={`h-0.5 flex-1 ${
                  step > s ? 'bg-safi-primary' : 'bg-gray-200'
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Step 1: Select Region */}
      {step === 1 && (
        <Card>
          <h2 className="text-lg font-semibold">Step 1: Select Region</h2>
          <p className="mt-1 text-sm text-gray-500">
            Choose the region you want to insure
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {MONITORED_REGIONS.map((region) => (
              <button
                key={region.id}
                onClick={() => setSelectedRegion(region.id)}
                className={`rounded-safi border p-4 text-left transition-colors ${
                  selectedRegion === region.id
                    ? 'border-safi-primary bg-safi-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <p className="font-medium text-gray-900">{region.name}</p>
                <p className="text-sm text-gray-500">{region.country}</p>
              </button>
            ))}
          </div>
          <div className="mt-6 flex justify-end">
            <Button
              onClick={() => setStep(2)}
              disabled={!selectedRegion}
            >
              Next <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </Card>
      )}

      {/* Step 2: Coverage Type */}
      {step === 2 && (
        <Card>
          <h2 className="text-lg font-semibold">Step 2: Coverage Type</h2>
          <p className="mt-1 text-sm text-gray-500">
            Select the type of weather event to insure against
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {COVERAGE_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedCoverage(type)}
                className={`rounded-safi border p-4 text-left transition-colors ${
                  selectedCoverage === type
                    ? 'border-safi-primary bg-safi-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <p className="font-medium text-gray-900">
                  {coverageTypeLabel(type)}
                </p>
              </button>
            ))}
          </div>
          <div className="mt-6 flex justify-between">
            <Button variant="outline" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button
              onClick={() => setStep(3)}
              disabled={!selectedCoverage}
            >
              Next <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </Card>
      )}

      {/* Step 3: Coverage Details */}
      {step === 3 && (
        <Card>
          <h2 className="text-lg font-semibold">Step 3: Coverage Details</h2>
          <p className="mt-1 text-sm text-gray-500">
            Set your coverage amount and duration
          </p>
          <div className="mt-4 space-y-4">
            <div>
              <label className="safi-label">Coverage Amount (USD)</label>
              <input
                type="number"
                className="safi-input"
                placeholder="Enter coverage amount"
                value={coverageAmount}
                onChange={(e) => setCoverageAmount(e.target.value)}
                min="100"
                max="50000"
              />
            </div>
            <div>
              <label className="safi-label">Duration</label>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {DURATION_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSelectedDuration(opt.value)}
                    className={`rounded-safi border p-3 text-center text-sm font-medium transition-colors ${
                      selectedDuration === opt.value
                        ? 'border-safi-primary bg-safi-primary-50 text-safi-primary'
                        : 'border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            {estimatedPremium > 0 && (
              <div className="rounded-lg bg-safi-primary-50 p-4">
                <p className="text-sm font-medium text-safi-primary-900">
                  Estimated Premium
                </p>
                <p className="mt-1 text-2xl font-bold text-safi-primary">
                  {formatCurrency(estimatedPremium)}
                </p>
                <p className="mt-1 text-xs text-safi-primary-700">
                  ~3.5% of coverage amount
                </p>
              </div>
            )}
          </div>
          <div className="mt-6 flex justify-between">
            <Button variant="outline" onClick={() => setStep(2)}>
              Back
            </Button>
            <Button
              onClick={() => setStep(4)}
              disabled={!coverageAmount || parseFloat(coverageAmount) <= 0}
            >
              Next <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </Card>
      )}

      {/* Step 4: Review & Confirm */}
      {step === 4 && (
        <Card>
          <h2 className="text-lg font-semibold">Step 4: Review & Confirm</h2>
          <p className="mt-1 text-sm text-gray-500">
            Review your policy details before purchasing
          </p>
          <div className="mt-4 space-y-3 rounded-lg bg-gray-50 p-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Region</span>
              <span className="font-medium">
                {MONITORED_REGIONS.find((r) => r.id === selectedRegion)?.name || '-'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Coverage Type</span>
              <span className="font-medium">
                {selectedCoverage ? coverageTypeLabel(selectedCoverage) : '-'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Coverage Amount</span>
              <span className="font-medium">
                {coverageAmount ? formatCurrency(parseFloat(coverageAmount)) : '-'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Duration</span>
              <span className="font-medium">{selectedDuration} days</span>
            </div>
            <hr />
            <div className="flex justify-between text-lg font-bold">
              <span>Premium</span>
              <span className="text-safi-primary">
                {formatCurrency(estimatedPremium)}
              </span>
            </div>
          </div>
          <div className="mt-4 flex items-start gap-2 rounded-lg bg-yellow-50 p-3">
            <AlertCircle className="mt-0.5 h-5 w-5 text-yellow-600" />
            <p className="text-sm text-yellow-800">
              By purchasing this policy, you agree that payouts are automatically
              triggered based on oracle weather data. No manual claims needed.
            </p>
          </div>
          <div className="mt-6 flex justify-between">
            <Button variant="outline" onClick={() => setStep(3)}>
              Back
            </Button>
            <Button onClick={() => alert('Policy purchase coming soon!')}>
              Purchase Policy
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default BuyPolicy;
