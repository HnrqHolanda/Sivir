import '../styles/globals.css';
import 'leaflet/dist/leaflet.css';

import { MapContainer, TileLayer } from 'react-leaflet';
import Sidebar from '../components/Sidebar.jsx';
import { InstitutionsProvider } from '../components/institutions/InstitutionsProvider.jsx';
import { LinksProvider } from '../components/links/LinksProvider.jsx';
import { MapClickCapture } from '../components/map/MapClickCapture.jsx';
import { MapMarkers } from '../components/map/MapMarkers.jsx';
import { MapLinks } from '../components/map/MapLinks.jsx';

export default function MenuPage() {
  // Santa Maria - RS
  const center = [-29.6868, -53.8149];
  const zoom = 12;

  return (
    <InstitutionsProvider>
      <LinksProvider>
        <div className="min-h-screen w-screen bg-black text-white flex">
          {/* Sidebar 20% */}
          <Sidebar />

          {/* Área do mapa 80% */}
          <main className="w-[80%] h-screen">
            <div className="h-full w-full">
              <MapContainer
                center={center}
                zoom={zoom}
                className="h-full w-full"
                scrollWheelZoom
              >
                <TileLayer
                  attribution="&copy; OpenStreetMap contributors"
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {/* Captura cliques para preencher lat/lng do formulário */}
                <MapClickCapture />
                {/* Renderiza as linhas dos enlaces ANTES dos marcadores */}
                <MapLinks />
                {/* Marcadores provenientes do estado global de instituições */}
                <MapMarkers />
              </MapContainer>
            </div>
          </main>
        </div>
      </LinksProvider>
    </InstitutionsProvider>
  );
}



