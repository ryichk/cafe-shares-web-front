import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import Link from 'next/link';
import { useRouter } from 'next/router';

import type { Cafe } from '../lib/cafes/types';

/** 一覧の地図表示。Mapsキーが無い場合は店舗リストへのリンク一覧にフォールバックする。 */
export const CafeMap: React.FC<{ cafes: Array<Cafe> }> = ({ cafes }) => {
  const router = useRouter();
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!apiKey || cafes.length === 0) {
    return (
      <div className='rounded-card border border-line bg-surface-muted p-4'>
        <p className='text-sm text-muted'>地図は現在表示できません。店舗一覧からお選びください。</p>
        <ul className='mt-3 space-y-2'>
          {cafes.map((cafe) => (
            <li key={cafe.id}>
              <Link href={`/cafe/${cafe.id}`} className='link text-brand-strong'>
                {cafe.name}
              </Link>
              <span className='ml-2 text-xs text-muted'>{cafe.areaLabel}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  const center = { lat: cafes[0].latitude, lng: cafes[0].longitude };
  return (
    <LoadScript googleMapsApiKey={apiKey}>
      <GoogleMap
        center={center}
        zoom={13}
        mapContainerStyle={{ width: '100%', height: '480px', borderRadius: '1rem' }}
      >
        {cafes.map((cafe) => (
          <Marker
            key={cafe.id}
            position={{ lat: cafe.latitude, lng: cafe.longitude }}
            title={cafe.name}
            onClick={() => void router.push(`/cafe/${cafe.id}`)}
          />
        ))}
      </GoogleMap>
    </LoadScript>
  );
};
