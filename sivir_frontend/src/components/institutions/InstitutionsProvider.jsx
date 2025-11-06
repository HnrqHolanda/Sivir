import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

const LS_KEY = 'sivir.institutions.v1';

const STATUS_OPTIONS = ['operante', 'degradado', 'inoperante'];
const TYPE_OPTIONS = ['OM', 'Ponto de Enlace', 'Nó de Backbone', 'Outro'];

const InstitutionsCtx = createContext(null);

export function InstitutionsProvider({ children }) {
  const mapRef = useRef(null);        // opcional: caso futuramente precise manipular o mapa aqui
  const [pendingLatLng, setPendingLatLng] = useState(null); // preenchida por clique no mapa

  const [institutions, setInstitutions] = useState(() => {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return [];
    try { return JSON.parse(raw); } catch { return []; }
  });

  // Carrega /data/institutions.json apenas se não houver nada no localStorage
  useEffect(() => {
    if (institutions.length === 0) {
      fetch('/data/institutions.json')
        .then((r) => (r.ok ? r.json() : []))
        .then((json) => {
          if (Array.isArray(json) && json.length > 0) {
            setInstitutions(json);
          }
        })
        .catch(() => {});
    }
  }, []); // uma vez

  // Persistir alterações
  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(institutions));
  }, [institutions]);

  const addInstitution = (payload) => {
    const { name, type, status, lat, lng, notes, photoUrl } = payload;
    const latNum = Number(lat);
    const lngNum = Number(lng);
    if (!name?.trim()) throw new Error('Informe um nome.');
    if (Number.isNaN(latNum) || Number.isNaN(lngNum)) throw new Error('Lat/Lng inválidos.');

    const item = {
      id: crypto.randomUUID(),
      name: name.trim(),
      type: type || TYPE_OPTIONS[0],
      status: status || STATUS_OPTIONS[0],
      lat: latNum,
      lng: lngNum,
      notes: notes?.trim() || '',
      photoUrl: photoUrl?.trim() || '',
      createdAt: new Date().toISOString(),
    };
    setInstitutions((prev) => [item, ...prev]);
    return item;
  };

  const removeInstitution = (id) => {
    setInstitutions((prev) => prev.filter((i) => i.id !== id));
  };

  const value = useMemo(
    () => ({
      institutions,
      setInstitutions,
      addInstitution,
      removeInstitution,
      pendingLatLng,
      setPendingLatLng,
      STATUS_OPTIONS,
      TYPE_OPTIONS,
      mapRef,
    }),
    [institutions, pendingLatLng]
  );

  return <InstitutionsCtx.Provider value={value}>{children}</InstitutionsCtx.Provider>;
}

export function useInstitutions() {
  const ctx = useContext(InstitutionsCtx);
  if (!ctx) throw new Error('useInstitutions deve ser usado dentro de InstitutionsProvider');
  return ctx;
}
