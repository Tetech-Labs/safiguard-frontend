import React from 'react';
import { CloudRain, Droplets, Thermometer, Wind, CloudDrizzle } from 'lucide-react';
import clsx from 'clsx';
import type { CoverageType } from '../../types';
import { coverageTypeLabel } from '../../utils';

interface CoverageSelectorProps {
  selected: CoverageType | '';
  onSelect: (type: CoverageType) => void;
}

const coverageIcons: Record<CoverageType, React.ReactNode> = {
  drought: <Droplets className="h-6 w-6" />,
  flood: <CloudRain className="h-6 w-6" />,
  excess_rain: <CloudDrizzle className="h-6 w-6" />,
  temperature: <Thermometer className="h-6 w-6" />,
  wind: <Wind className="h-6 w-6" />,
};

const coverageDescriptions: Record<CoverageType, string> = {
  drought: 'Protection against extended periods of low rainfall',
  flood: 'Coverage for excessive water accumulation events',
  excess_rain: 'Protection when rainfall exceeds normal levels',
  temperature: 'Coverage for extreme heat or cold events',
  wind: 'Protection against damaging high-speed winds',
};

const CoverageSelector: React.FC<CoverageSelectorProps> = ({
  selected,
  onSelect,
}) => {
  const types: CoverageType[] = [
    'drought',
    'flood',
    'excess_rain',
    'temperature',
    'wind',
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {types.map((type) => (
        <button
          key={type}
          onClick={() => onSelect(type)}
          className={clsx(
            'rounded-safi border p-4 text-left transition-all',
            selected === type
              ? 'border-safi-primary bg-safi-primary-50 ring-1 ring-safi-primary'
              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50',
          )}
        >
          <div
            className={clsx(
              'mb-2',
              selected === type ? 'text-safi-primary' : 'text-gray-400',
            )}
          >
            {coverageIcons[type]}
          </div>
          <h4 className="font-medium text-gray-900">
            {coverageTypeLabel(type)}
          </h4>
          <p className="mt-1 text-xs text-gray-500">
            {coverageDescriptions[type]}
          </p>
        </button>
      ))}
    </div>
  );
};

export default CoverageSelector;
