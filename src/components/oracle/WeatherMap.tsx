import React from 'react';
import { Map } from 'lucide-react';
import Card from '../common/Card';
import type { Region } from '../../types';

interface WeatherMapProps {
  regions: Region[];
  selectedRegionId?: string;
  onRegionSelect?: (regionId: string) => void;
}

/**
 * Weather map component. Uses React-Leaflet for interactive map display.
 * The actual Leaflet map integration requires the CSS import and is
 * designed to be progressively enhanced.
 */
const WeatherMap: React.FC<WeatherMapProps> = ({
  regions,
  selectedRegionId,
  onRegionSelect,
}) => {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Weather Map</h3>
        <Map className="h-5 w-5 text-gray-400" />
      </div>

      {/* Map Container - React-Leaflet integration point */}
      <div className="mt-4 h-96 rounded-lg bg-gray-100">
        {/*
          To enable the interactive map, import and use:
          import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

          <MapContainer center={DEFAULT_MAP_CENTER} zoom={DEFAULT_MAP_ZOOM}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {regions.map(region => (
              <Marker key={region.id} position={[region.latitude, region.longitude]}>
                <Popup>{region.name}, {region.country}</Popup>
              </Marker>
            ))}
          </MapContainer>
        */}
        <div className="flex h-full flex-col items-center justify-center">
          <Map className="h-16 w-16 text-gray-300" />
          <p className="mt-3 text-sm font-medium text-gray-500">
            Interactive Weather Map
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Showing {regions.length} monitored regions
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {regions.map((region) => (
              <button
                key={region.id}
                onClick={() => onRegionSelect?.(region.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  selectedRegionId === region.id
                    ? 'bg-safi-primary text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {region.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default WeatherMap;
