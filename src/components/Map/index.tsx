import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import React from 'react';

import type { MapProps } from './Map';

const NonMemoMap: React.FC<MapProps> = ({ center, zoom, containerStyle }) => {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return (
      <div
        style={containerStyle}
        className='flex items-center justify-center bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-300'
      >
        地図は現在表示できません
      </div>
    );
  }
  return (
    <LoadScript googleMapsApiKey={apiKey}>
      <GoogleMap center={center} zoom={zoom} mapContainerStyle={containerStyle}>
        <Marker position={center} />
      </GoogleMap>
    </LoadScript>
  );
};

export const Map = React.memo<MapProps>(NonMemoMap);
