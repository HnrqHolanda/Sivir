import L from 'leaflet';
import { Marker, Popup, useMap } from 'react-leaflet';
import { useEffect, useMemo } from 'react';
import { useInstitutions } from '../institutions/InstitutionsProvider';

// Cria ícone customizado com a foto da instituição
function makeCustomIcon(photoUrl, status) {
  // Se tem foto, usa a foto como ícone
  if (photoUrl) {
    return L.divIcon({
      className: 'custom-institution-icon',
      html: `
        <div class="institution-marker ${status}">
          <div class="marker-border">
            <img src="${photoUrl}" alt="Institution" />
          </div>
        </div>
      `,
      iconSize: [50, 50],
      iconAnchor: [25, 50],
      popupAnchor: [0, -50],
    });
  }
  
  // Se não tem foto, usa marcador colorido padrão
  return makeDefaultIcon(status);
}

// Ícone padrão colorido (fallback)
function makeDefaultIcon(status) {
  const colors = {
    operante: '#10b981',
    degradado: '#f59e0b',
    inoperante: '#ef4444',
  };
  
  const color = colors[status] || '#6b7280';
  
  return L.divIcon({
    className: 'custom-default-icon',
    html: `
      <div class="default-marker" style="background-color: ${color};">
        <div class="marker-pin"></div>
      </div>
    `,
    iconSize: [30, 40],
    iconAnchor: [15, 40],
    popupAnchor: [0, -40],
  });
}

export function MapMarkers() {
  const { institutions } = useInstitutions();
  const map = useMap();

  // Listener para focar no ponto solicitado pela sidebar
  useEffect(() => {
    const handler = (ev) => {
      const { lat, lng, zoom = 15 } = ev.detail || {};
      if (typeof lat === 'number' && typeof lng === 'number') {
        map.setView([lat, lng], zoom, { animate: true });
      }
    };
    window.addEventListener('sivir:focus', handler);
    return () => window.removeEventListener('sivir:focus', handler);
  }, [map]);

  // Injeta estilos CSS customizados
  useEffect(() => {
    const styleId = 'sivir-marker-styles';
    if (document.getElementById(styleId)) return;

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      /* Ícone com foto personalizado */
      .institution-marker {
        position: relative;
        width: 50px;
        height: 50px;
        cursor: pointer;
        transition: transform 0.2s;
      }
      
      .institution-marker:hover {
        transform: scale(1.1);
        z-index: 1000 !important;
      }
      
      .marker-border {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        overflow: hidden;
        border: 3px solid #fff;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        background: white;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      /* Borda colorida por status */
      .institution-marker.operante .marker-border {
        border-color: #10b981;
        box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
      }
      
      .institution-marker.degradado .marker-border {
        border-color: #f59e0b;
        box-shadow: 0 4px 12px rgba(245, 158, 11, 0.4);
      }
      
      .institution-marker.inoperante .marker-border {
        border-color: #ef4444;
        box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
      }
      
      .marker-border img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      
      /* Ícone padrão (sem foto) */
      .default-marker {
        width: 30px;
        height: 40px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        box-shadow: 0 4px 8px rgba(0,0,0,0.3);
        cursor: pointer;
        transition: transform 0.2s;
      }
      
      .default-marker:hover {
        transform: rotate(-45deg) scale(1.1);
      }
      
      .marker-pin {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: white;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) rotate(45deg);
      }
      
      /* Remove estilos padrão do Leaflet */
      .custom-institution-icon,
      .custom-default-icon {
        background: transparent !important;
        border: none !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      const el = document.getElementById(styleId);
      if (el) el.remove();
    };
  }, []);

  return (
    <>
      {institutions.map((i) => {
        const icon = makeCustomIcon(i.photoUrl, i.status);
        
        return (
          <Marker key={i.id} position={[i.lat, i.lng]} icon={icon}>
            <Popup maxWidth={300} className="custom-popup">
              <div className="institution-popup">
                <div className="popup-header">
                  <h3>{i.name}</h3>
                  <span className={`status-badge ${i.status}`}>
                    {i.status}
                  </span>
                </div>
                
                <div className="popup-content">
                  <div className="info-row">
                    <strong>Tipo:</strong>
                    <span>{i.type}</span>
                  </div>
                  
                  <div className="info-row">
                    <strong>Coordenadas:</strong>
                    <span>{i.lat.toFixed(6)}, {i.lng.toFixed(6)}</span>
                  </div>
                  
                  {i.notes && (
                    <div className="info-row notes">
                      <strong>Observações:</strong>
                      <span>{i.notes}</span>
                    </div>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
      <style>{`
        .custom-popup .leaflet-popup-content-wrapper {
          border-radius: 12px;
          padding: 0;
          overflow: hidden;
        }
        
        .custom-popup .leaflet-popup-content {
          margin: 0;
          width: 100% !important;
        }
        
        .institution-popup {
          min-width: 250px;
        }
        
        .popup-header {
          background: linear-gradient(135deg, #18181b 0%, #27272a 100%);
          padding: 16px;
          border-bottom: 2px solid #3f3f46;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }
        
        .popup-header h3 {
          margin: 0;
          font-size: 16px;
          font-weight: 600;
          color: white;
          flex: 1;
        }
        
        .status-badge {
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          white-space: nowrap;
        }
        
        .status-badge.operante {
          background: #10b981;
          color: white;
        }
        
        .status-badge.degradado {
          background: #f59e0b;
          color: white;
        }
        
        .status-badge.inoperante {
          background: #ef4444;
          color: white;
        }
        
        .popup-content {
          padding: 16px;
          background: white;
        }
        
        .info-row {
          display: flex;
          gap: 8px;
          margin-bottom: 8px;
          font-size: 13px;
        }
        
        .info-row:last-child {
          margin-bottom: 0;
        }
        
        .info-row strong {
          color: #52525b;
          min-width: 100px;
          flex-shrink: 0;
        }
        
        .info-row span {
          color: #18181b;
          flex: 1;
        }
        
        .info-row.notes {
          flex-direction: column;
          gap: 4px;
        }
        
        .info-row.notes span {
          font-style: italic;
          color: #52525b;
        }
      `}</style>
    </>
  );
}
