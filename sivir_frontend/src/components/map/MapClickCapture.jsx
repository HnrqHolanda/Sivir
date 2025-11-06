import { useMapEvents } from 'react-leaflet';
import { useInstitutions } from '../institutions/InstitutionsProvider';

export function MapClickCapture() {
  const { setPendingLatLng } = useInstitutions();

  useMapEvents({
    click(e) {
      console.log('[MAP] click', e.latlng);
      setPendingLatLng([e.latlng.lat, e.latlng.lng]);
    },
  });

  return null;
}
