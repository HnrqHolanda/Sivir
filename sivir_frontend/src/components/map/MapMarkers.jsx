import L from 'leaflet';
import { Marker, Popup, useMap } from 'react-leaflet';
import { useEffect, useMemo } from 'react';
import { useInstitutions } from '../institutions/InstitutionsProvider'

// helper: cria L.Icon a partir de um caminho de imagem do /public
function makeIcon(path) {
  return new L.Icon({
    iconUrl: path,
    iconRetinaUrl: path,
    shadowUrl: '/icons/marker-shadow.png', // coloque esse arquivo no seu /public/icons ou remova esta linha
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });
}

// mapeia status -> ícone (ajuste para os nomes reais dos arquivos que você já tem)
const statusIconPath = {
  operante: '/icons/marker-green.png',
  degradado: '/icons/marker-yellow.png',
  inoperante: '/icons/marker-red.png',
};

const fallbackIcon = makeIcon('https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png');

export function MapMarkers() {
  const { institutions } = useInstitutions();
  const map = useMap();

  // Listener simples para "focar" no ponto solicitado pela sidebar
  useEffect(() => {
    const handler = (ev) => {
      const { lat, lng, zoom = 13 } = ev.detail || {};
      if (typeof lat === 'number' && typeof lng === 'number') {
        map.setView([lat, lng], zoom, { animate: true });
      }
    };
    window.addEventListener('sivir:focus', handler);
    return () => window.removeEventListener('sivir:focus', handler);
  }, [map]);

  // cria cache de ícones por status
  const icons = useMemo(() => {
    const out = {};
    for (const [status, path] of Object.entries(statusIconPath)) {
      out[status] = makeIcon(path);
    }
    return out;
  }, []);

  return (
    <>
      {institutions.map((i) => {
        const icon = icons[i.status] || fallbackIcon;
        return (
          <Marker key={i.id} position={[i.lat, i.lng]} icon={icon}>
            <Popup>
              <div className="min-w-[180px] text-sm">
                <div className="font-semibold">{i.name}</div>
                <div>Tipo: {i.type}</div>
                <div>Status: {i.status}</div>
                <div>Lat/Lng: {i.lat.toFixed(6)}, {i.lng.toFixed(6)}</div>
                {i.notes && <div className="mt-1">Obs.: {i.notes}</div>}
              </div>
            </Popup>
          </Marker>
        );
      })}
    </>
  );
}
