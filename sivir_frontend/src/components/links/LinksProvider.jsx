import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const LS_KEY = 'sivir.links.v1';

const LinksCtx = createContext(null);

export function LinksProvider({ children }) {
  const [links, setLinks] = useState(() => {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return [];
    try { return JSON.parse(raw); } catch { return []; }
  });

  // Carrega /data/links.json apenas se não houver nada no localStorage
  useEffect(() => {
    if (links.length === 0) {
      fetch('/data/links.json')
        .then((r) => (r.ok ? r.json() : []))
        .then((json) => {
          if (Array.isArray(json) && json.length > 0) {
            setLinks(json);
          }
        })
        .catch(() => {});
    }
  }, []); // uma vez

  // Persistir alterações
  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(links));
  }, [links]);

  const addLink = (payload) => {
    const { institutionA, institutionB, type, bandwidth, status, notes } = payload;
    
    if (!institutionA || !institutionB) {
      throw new Error('Informe ambas as instituições.');
    }
    
    if (institutionA === institutionB) {
      throw new Error('As instituições devem ser diferentes.');
    }

    const item = {
      id: crypto.randomUUID(),
      institutionA,
      institutionB,
      type: type || 'Fibra Óptica',
      bandwidth: bandwidth?.trim() || '',
      status: status || 'operante',
      notes: notes?.trim() || '',
      createdAt: new Date().toISOString(),
    };
    
    setLinks((prev) => [item, ...prev]);
    return item;
  };

  const removeLink = (id) => {
    setLinks((prev) => prev.filter((l) => l.id !== id));
  };

  const updateLinkStatus = (id, newStatus) => {
    setLinks((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: newStatus } : l))
    );
  };

  const value = useMemo(
    () => ({
      links,
      setLinks,
      addLink,
      removeLink,
      updateLinkStatus,
    }),
    [links]
  );

  return <LinksCtx.Provider value={value}>{children}</LinksCtx.Provider>;
}

export function useLinks() {
  const ctx = useContext(LinksCtx);
  if (!ctx) throw new Error('useLinks deve ser usado dentro de LinksProvider');
  return ctx;
}