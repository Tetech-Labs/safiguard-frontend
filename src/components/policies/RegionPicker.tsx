import React from 'react';
import { MapPin } from 'lucide-react';
import clsx from 'clsx';
import { MONITORED_REGIONS, getCountries } from '../../config/regions';

interface RegionPickerProps {
  selectedRegionId: string;
  onSelect: (regionId: string) => void;
}

const RegionPicker: React.FC<RegionPickerProps> = ({
  selectedRegionId,
  onSelect,
}) => {
  const countries = getCountries();

  return (
    <div className="space-y-4">
      {countries.map((country) => {
        const regions = MONITORED_REGIONS.filter((r) => r.country === country);
        return (
          <div key={country}>
            <h4 className="mb-2 text-sm font-medium text-gray-700">
              {country}
            </h4>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {regions.map((region) => (
                <button
                  key={region.id}
                  onClick={() => onSelect(region.id)}
                  className={clsx(
                    'flex items-center gap-3 rounded-safi border p-3 text-left transition-all',
                    selectedRegionId === region.id
                      ? 'border-safi-primary bg-safi-primary-50 ring-1 ring-safi-primary'
                      : 'border-gray-200 hover:border-gray-300',
                  )}
                >
                  <MapPin
                    className={clsx(
                      'h-4 w-4',
                      selectedRegionId === region.id
                        ? 'text-safi-primary'
                        : 'text-gray-400',
                    )}
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {region.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {region.latitude.toFixed(2)}, {region.longitude.toFixed(2)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RegionPicker;
