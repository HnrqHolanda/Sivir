import { Polyline, Popup } from 'react-leaflet';
import { useLinks } from '../links/LinksProvider';
import { useInstitutions } from '../institutions/InstitutionsProvider';

export function MapLinks() {
  const { links } = useLinks();
  const { institutions } = useInstitutions();

  return (
    <>
      {links.map((link) => {
        const instA = institutions.find((i) => i.id === link.institutionA);
        const instB = institutions.find((i) => i.id === link.institutionB);

        // Se alguma instituição não foi encontrada, não renderiza
        if (!instA || !instB) return null;

        const positions = [
          [instA.lat, instA.lng],
          [instB.lat, instB.lng],
        ];

        // Define a cor e estilo da linha baseado no status
        const color = getColorByStatus(link.status);
        const weight = link.status === 'inoperante' ? 4 : 3;
        const opacity = link.status === 'inoperante' ? 0.8 : 0.6;
        const dashArray = link.status === 'degradado' ? '10, 10' : null;

        return (
          <Polyline
            key={link.id}
            positions={positions}
            color={color}
            weight={weight}
            opacity={opacity}
            dashArray={dashArray}
          >
            <Popup>
              <div className="min-w-[180px] text-sm">
                <div className="font-semibold">
                  {instA.name} ↔ {instB.name}
                </div>
                <div className="mt-1 space-y-1 text-xs">
                  <div>Tipo: {link.type}</div>
                  <div>Status: <span className={getStatusClass(link.status)}>{link.status}</span></div>
                  {link.bandwidth && <div>Banda: {link.bandwidth}</div>}
                  {link.notes && <div className="mt-1">Obs.: {link.notes}</div>}
                </div>
              </div>
            </Popup>
          </Polyline>
        );
      })}
    </>
  );
}

function getColorByStatus(status) {
  switch (status) {
    case 'operante':
      return '#10b981'; // emerald-500
    case 'degradado':
      return '#f59e0b'; // amber-500
    case 'inoperante':
      return '#ef4444'; // red-500
    default:
      return '#6b7280'; // gray-500
  }
}

function getStatusClass(status) {
  switch (status) {
    case 'operante':
      return 'font-semibold text-emerald-600';
    case 'degradado':
      return 'font-semibold text-amber-600';
    case 'inoperante':
      return 'font-semibold text-red-600';
    default:
      return 'font-semibold text-gray-600';
  }
}