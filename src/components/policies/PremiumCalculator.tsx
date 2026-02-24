import React, { useMemo } from 'react';
import { Calculator } from 'lucide-react';
import Card from '../common/Card';
import type { CoverageType } from '../../types';
import { formatCurrency } from '../../utils';

interface PremiumCalculatorProps {
  coverageAmount: number;
  coverageType: CoverageType;
  duration: number;
  region: string;
}

// Base premium rates per coverage type (as percentage of coverage amount per 30 days)
const BASE_RATES: Record<CoverageType, number> = {
  drought: 0.035,
  flood: 0.04,
  excess_rain: 0.038,
  temperature: 0.03,
  wind: 0.025,
};

const PremiumCalculator: React.FC<PremiumCalculatorProps> = ({
  coverageAmount,
  coverageType,
  duration,
  region,
}) => {
  const calculation = useMemo(() => {
    const baseRate = BASE_RATES[coverageType] || 0.035;
    const durationMultiplier = duration / 30;
    const basePremium = coverageAmount * baseRate * durationMultiplier;

    // Regional risk adjustment (simplified placeholder)
    const regionAdjustment = 1.0;
    const premium = basePremium * regionAdjustment;

    return {
      basePremium,
      regionAdjustment,
      totalPremium: premium,
      dailyRate: premium / duration,
      effectiveRate: (premium / coverageAmount) * 100,
    };
  }, [coverageAmount, coverageType, duration, region]);

  return (
    <Card>
      <div className="flex items-center gap-2">
        <Calculator className="h-5 w-5 text-safi-primary" />
        <h3 className="font-semibold text-gray-900">Premium Breakdown</h3>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Coverage Amount</span>
          <span className="font-medium">{formatCurrency(coverageAmount)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Base Rate</span>
          <span className="font-medium">
            {(BASE_RATES[coverageType] * 100).toFixed(1)}% / 30 days
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Duration</span>
          <span className="font-medium">{duration} days</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Daily Cost</span>
          <span className="font-medium">
            {formatCurrency(calculation.dailyRate)}
          </span>
        </div>
        <hr />
        <div className="flex justify-between text-lg font-bold">
          <span>Total Premium</span>
          <span className="text-safi-primary">
            {formatCurrency(calculation.totalPremium)}
          </span>
        </div>
        <p className="text-xs text-gray-400">
          Effective rate: {calculation.effectiveRate.toFixed(2)}% of coverage
        </p>
      </div>
    </Card>
  );
};

export default PremiumCalculator;
