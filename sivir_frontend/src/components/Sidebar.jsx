import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Cable, Activity, Filter, ChevronLeft } from 'lucide-react';
import { useInstitutions } from './institutions/InstitutionsProvider';
import { useLinks } from './links/LinksProvider';
import ExportDataButton from '../components/ExportDataButton'

export default function Sidebar() {
  const navigate = useNavigate();
  const [currentView, setCurrentView] = useState('menu');

  const menuItems = [
    {
      id: 'institutions',
      icon: Building2,
      label: 'Instituições',
      description: 'Adicionar ou remover instituições',
    },
    {
      id: 'links',
      icon: Cable,
      label: 'Enlaces',
      description: 'Adicionar ou remover enlaces',
    },
    {
      id: 'monitoring',
      icon: Activity,
      label: 'Monitoramento',
      description: 'Resumo geral da situação',
    },
    {
      id: 'filters',
      icon: Filter,
      label: 'Filtros Rápidos',
      description: 'Visualizar enlaces específicos',
    },
  ];

  return (
    <aside className="w-[20%] min-w-[200px] h-screen bg-zinc-950 border-r border-zinc-800 flex flex-col">
      {/* Topo: Logo */}
      <div className="p-5 border-b border-zinc-800">
        <div className="text-2xl font-extrabold tracking-wide">SIVIR</div>
        <div className="text-xs text-zinc-400">Sistema de Monitoramento</div>
      </div>

      {/* Conteúdo: navegação por níveis */}
      <div className="flex-1 overflow-y-auto">
        {currentView === 'menu' && (
          <MenuLevel menuItems={menuItems} onSelect={setCurrentView} />
        )}
        {currentView === 'institutions' && (
          <InstitutionsLevel onBack={() => setCurrentView('menu')} />
        )}
        {currentView === 'links' && (
          <LinksLevel onBack={() => setCurrentView('menu')} />
        )}
        {currentView === 'monitoring' && (
          <MonitoringLevel onBack={() => setCurrentView('menu')} />
        )}
        {currentView === 'filters' && (
          <FiltersLevel onBack={() => setCurrentView('menu')} />
        )}
      </div>

      {/* Rodapé: Export e Logout */}
      <div className="p-4 border-t border-zinc-800 space-y-2">
        <ExportDataButton />
        <button
          onClick={() => navigate('/login')}
          className="w-full rounded-xl border border-zinc-700 px-4 py-2 text-sm hover:border-zinc-500 hover:bg-zinc-900 transition"
        >
          Sair
        </button>
      </div>
    </aside>
  );
}

// Nível 1: Menu Principal
function MenuLevel({ menuItems, onSelect }) {
  return (
    <div className="p-4 space-y-3">
      <h2 className="text-sm font-semibold text-zinc-300">Menu Principal</h2>
      <div className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className="w-full text-left rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 hover:border-zinc-600 hover:bg-zinc-900 transition group"
            >
              <div className="flex items-start gap-3">
                <Icon className="w-5 h-5 text-zinc-400 group-hover:text-zinc-200 mt-0.5" />
                <div className="flex-1">
                  <div className="text-sm font-medium text-zinc-200">{item.label}</div>
                  <div className="text-xs text-zinc-500 mt-0.5">{item.description}</div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Nível 2: Instituições
function InstitutionsLevel({ onBack }) {
  const {
    institutions,
    addInstitution,
    removeInstitution,
    pendingLatLng,
    setPendingLatLng,
    STATUS_OPTIONS,
    TYPE_OPTIONS,
  } = useInstitutions();

  const [form, setForm] = useState({
    name: '',
    type: TYPE_OPTIONS[0],
    status: STATUS_OPTIONS[0],
    lat: '',
    lng: '',
    notes: '',
    photoUrl: '',
  });

  // Atualiza form quando clicar no mapa
  useEffect(() => {
    if (pendingLatLng) {
      const [lat, lng] = pendingLatLng;
      setForm((f) => ({ ...f, lat: lat.toFixed(6), lng: lng.toFixed(6) }));
    }
  }, [pendingLatLng]);

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      addInstitution(form);
      setForm((f) => ({ ...f, name: '', notes: '', photoUrl: '' }));
      setPendingLatLng(null);
      alert('Instituição adicionada com sucesso!');
    } catch (err) {
      alert(err?.message || 'Erro ao adicionar.');
    }
  };

  const onFocus = (lat, lng) => {
    window.dispatchEvent(new CustomEvent('sivir:focus', { detail: { lat, lng, zoom: 15 } }));
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-2">
        <button
          onClick={onBack}
          className="p-1 rounded hover:bg-zinc-800 transition"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-sm font-semibold text-zinc-300">Instituições</h2>
      </div>

      {/* Formulário */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="space-y-1">
          <label className="text-xs text-zinc-400">Nome *</label>
          <input
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-zinc-500"
            placeholder="Ex.: 3º GAC AP"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="text-xs text-zinc-400">Tipo</label>
            <select
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
              value={form.type}
              onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
            >
              {TYPE_OPTIONS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-zinc-400">Status</label>
            <select
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
              value={form.status}
              onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="text-xs text-zinc-400">Lat *</label>
            <input
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-zinc-500"
              placeholder="-29.6868"
              value={form.lat}
              onChange={(e) => setForm((f) => ({ ...f, lat: e.target.value }))}
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-zinc-400">Lng *</label>
            <input
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-zinc-500"
              placeholder="-53.8149"
              value={form.lng}
              onChange={(e) => setForm((f) => ({ ...f, lng: e.target.value }))}
              required
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-zinc-400">Observações</label>
          <textarea
            rows={2}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm outline-none resize-y focus:border-zinc-500"
            placeholder="Ex.: contato, IP, observações..."
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-zinc-400">Foto (URL)</label>
          <input
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-zinc-500"
            placeholder="Ex.: /photos/3gacap.jpg"
            value={form.photoUrl}
            onChange={(e) => setForm((f) => ({ ...f, photoUrl: e.target.value }))}
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl border border-zinc-700 px-4 py-2 text-sm font-medium hover:border-zinc-500 hover:bg-zinc-900 transition"
        >
          Adicionar Instituição
        </button>

        <p className="text-[11px] text-zinc-500">
          💡 Dica: clique no mapa para preencher Lat/Lng automaticamente.
        </p>
      </form>

      {/* Lista */}
      <div className="space-y-2">
        <h3 className="text-xs font-semibold text-zinc-400">
          Cadastradas ({institutions.length})
        </h3>
        {institutions.length === 0 ? (
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-3 text-xs text-zinc-400">
            Nenhuma instituição cadastrada ainda.
          </div>
        ) : (
          institutions.map((i) => (
            <div
              key={i.id}
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3"
            >
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">{i.name}</div>
                <span className={pillClass(i.status)}>{i.status}</span>
              </div>
              {i.photoUrl && (
                <div className="mt-2 mb-2">
                  <img 
                    src={i.photoUrl} 
                    alt={i.name}
                    className="w-full h-24 object-cover rounded border border-zinc-700"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      console.error('Erro ao carregar imagem:', i.photoUrl);
                    }}
                  />
                </div>
              )}
              <div className="mt-1 text-xs text-zinc-400">
                <div>{i.type}</div>
                <div>({i.lat.toFixed(6)}, {i.lng.toFixed(6)})</div>
                {i.notes && <div className="mt-1 italic">{i.notes}</div>}
              </div>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => onFocus(i.lat, i.lng)}
                  className="rounded-lg border border-zinc-700 px-3 py-1 text-xs hover:bg-zinc-800 transition"
                >
                  Focar
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('Remover esta instituição?')) {
                      removeInstitution(i.id);
                    }
                  }}
                  className="rounded-lg border border-red-800/60 text-red-300 px-3 py-1 text-xs hover:bg-red-950/30 transition"
                >
                  Remover
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// Nível 2: Enlaces
function LinksLevel({ onBack }) {
  const { institutions } = useInstitutions();
  const { links, addLink, removeLink } = useLinks();

  const [form, setForm] = useState({
    institutionA: '',
    institutionB: '',
    type: 'Fibra Óptica',
    bandwidth: '',
    status: 'operante',
    notes: '',
  });

  const linkTypes = ['Fibra Óptica', 'Rádio', 'Satélite', 'Outro'];

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      addLink(form);
      setForm((f) => ({ ...f, bandwidth: '', notes: '' }));
      alert('Enlace adicionado com sucesso!');
    } catch (err) {
      alert(err?.message || 'Erro ao adicionar enlace.');
    }
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-2">
        <button
          onClick={onBack}
          className="p-1 rounded hover:bg-zinc-800 transition"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-sm font-semibold text-zinc-300">Enlaces</h2>
      </div>

      {institutions.length < 2 ? (
        <div className="rounded-lg border border-amber-800/60 bg-amber-950/20 px-3 py-3 text-xs text-amber-300">
          ⚠️ Cadastre pelo menos 2 instituições para criar enlaces.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1">
            <label className="text-xs text-zinc-400">Instituição A *</label>
            <select
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
              value={form.institutionA}
              onChange={(e) => setForm((f) => ({ ...f, institutionA: e.target.value }))}
              required
            >
              <option value="">Selecione...</option>
              {institutions.map((i) => (
                <option key={i.id} value={i.id}>{i.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-zinc-400">Instituição B *</label>
            <select
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
              value={form.institutionB}
              onChange={(e) => setForm((f) => ({ ...f, institutionB: e.target.value }))}
              required
            >
              <option value="">Selecione...</option>
              {institutions.map((i) => (
                <option key={i.id} value={i.id}>{i.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-xs text-zinc-400">Tipo</label>
              <select
                className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
                value={form.type}
                onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
              >
                {linkTypes.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-zinc-400">Status</label>
              <select
                className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
                value={form.status}
                onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
              >
                <option value="operante">Operante</option>
                <option value="degradado">Degradado</option>
                <option value="inoperante">Inoperante</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-zinc-400">Largura de Banda</label>
            <input
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-zinc-500"
              placeholder="Ex.: 100 Mbps"
              value={form.bandwidth}
              onChange={(e) => setForm((f) => ({ ...f, bandwidth: e.target.value }))}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-zinc-400">Observações</label>
            <textarea
              rows={2}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm outline-none resize-y focus:border-zinc-500"
              placeholder="Ex.: informações técnicas..."
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl border border-zinc-700 px-4 py-2 text-sm font-medium hover:border-zinc-500 hover:bg-zinc-900 transition"
          >
            Adicionar Enlace
          </button>
        </form>
      )}

      {/* Lista de Enlaces */}
      <div className="space-y-2">
        <h3 className="text-xs font-semibold text-zinc-400">
          Cadastrados ({links.length})
        </h3>
        {links.length === 0 ? (
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-3 text-xs text-zinc-400">
            Nenhum enlace cadastrado ainda.
          </div>
        ) : (
          links.map((link) => {
            const instA = institutions.find((i) => i.id === link.institutionA);
            const instB = institutions.find((i) => i.id === link.institutionB);
            
            return (
              <div
                key={link.id}
                className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">
                    {instA?.name || '?'} ↔ {instB?.name || '?'}
                  </div>
                  <span className={pillClass(link.status)}>{link.status}</span>
                </div>
                <div className="mt-1 text-xs text-zinc-400">
                  <div>Tipo: {link.type}</div>
                  {link.bandwidth && <div>Banda: {link.bandwidth}</div>}
                  {link.notes && <div className="mt-1 italic">{link.notes}</div>}
                </div>
                <div className="mt-2">
                  <button
                    onClick={() => {
                      if (window.confirm('Remover este enlace?')) {
                        removeLink(link.id);
                      }
                    }}
                    className="rounded-lg border border-red-800/60 text-red-300 px-3 py-1 text-xs hover:bg-red-950/30 transition"
                  >
                    Remover
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

// Nível 2: Monitoramento
function MonitoringLevel({ onBack }) {
  const { links } = useLinks();
  const { institutions } = useInstitutions();

  const operatingLinks = links.filter((l) => l.status === 'operante');
  const degradedLinks = links.filter((l) => l.status === 'degradado');
  const failedLinks = links.filter((l) => l.status === 'inoperante');

  const totalLinks = links.length;
  const operatingPercentage = totalLinks > 0 ? ((operatingLinks.length / totalLinks) * 100).toFixed(1) : 0;

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-2">
        <button
          onClick={onBack}
          className="p-1 rounded hover:bg-zinc-800 transition"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-sm font-semibold text-zinc-300">Monitoramento</h2>
      </div>

      {totalLinks === 0 ? (
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-3 text-xs text-zinc-400">
          Nenhum enlace cadastrado para monitorar.
        </div>
      ) : (
        <>
          {/* Resumo Geral */}
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
            <h3 className="text-xs font-semibold text-zinc-400 mb-3">Resumo Geral</h3>
            
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-zinc-400">Enlaces Operantes</span>
                  <span className="text-sm font-semibold text-emerald-400">{operatingPercentage}%</span>
                </div>
                <div className="w-full bg-zinc-800 rounded-full h-2">
                  <div
                    className="bg-emerald-600 h-2 rounded-full transition-all"
                    style={{ width: `${operatingPercentage}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2">
                <div className="rounded-lg bg-emerald-950/30 border border-emerald-800/40 p-2">
                  <div className="text-xs text-emerald-400">Operante</div>
                  <div className="text-lg font-bold text-emerald-300">{operatingLinks.length}</div>
                </div>
                <div className="rounded-lg bg-amber-950/30 border border-amber-800/40 p-2">
                  <div className="text-xs text-amber-400">Degradado</div>
                  <div className="text-lg font-bold text-amber-300">{degradedLinks.length}</div>
                </div>
                <div className="rounded-lg bg-red-950/30 border border-red-800/40 p-2">
                  <div className="text-xs text-red-400">Inoperante</div>
                  <div className="text-lg font-bold text-red-300">{failedLinks.length}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Enlaces com Problema */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-zinc-400">
              Enlaces com Problema ({degradedLinks.length + failedLinks.length})
            </h3>
            
            {[...degradedLinks, ...failedLinks].length === 0 ? (
              <div className="rounded-lg border border-emerald-800/60 bg-emerald-950/20 px-3 py-3 text-xs text-emerald-300">
                ✅ Todos os enlaces estão operantes!
              </div>
            ) : (
              [...degradedLinks, ...failedLinks].map((link) => {
                const instA = institutions.find((i) => i.id === link.institutionA);
                const instB = institutions.find((i) => i.id === link.institutionB);
                
                return (
                  <div
                    key={link.id}
                    className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium">
                        {instA?.name || '?'} ↔ {instB?.name || '?'}
                      </div>
                      <span className={pillClass(link.status)}>{link.status}</span>
                    </div>
                    <div className="mt-1 text-xs text-zinc-400">
                      <div>Tipo: {link.type}</div>
                      {link.bandwidth && <div>Banda: {link.bandwidth}</div>}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </>
      )}
    </div>
  );
}

// Nível 2: Filtros Rápidos
function FiltersLevel({ onBack }) {
  const { links } = useLinks();
  const { institutions } = useInstitutions();
  
  const [filterType, setFilterType] = useState('status');
  const [selectedInst1, setSelectedInst1] = useState('');
  const [selectedInst2, setSelectedInst2] = useState('');

  const failedLinks = links.filter((l) => l.status === 'inoperante');

  const filteredByInstitutions = links.filter((link) => {
    if (!selectedInst1 && !selectedInst2) return false;
    if (selectedInst1 && selectedInst2) {
      return (
        (link.institutionA === selectedInst1 || link.institutionB === selectedInst1) &&
        (link.institutionA === selectedInst2 || link.institutionB === selectedInst2)
      );
    }
    if (selectedInst1) {
      return link.institutionA === selectedInst1 || link.institutionB === selectedInst1;
    }
    if (selectedInst2) {
      return link.institutionA === selectedInst2 || link.institutionB === selectedInst2;
    }
    return false;
  });

  const displayLinks = filterType === 'status' ? failedLinks : filteredByInstitutions;

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-2">
        <button
          onClick={onBack}
          className="p-1 rounded hover:bg-zinc-800 transition"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-sm font-semibold text-zinc-300">Filtros Rápidos</h2>
      </div>

      {/* Seletor de Tipo de Filtro */}
      <div className="flex gap-2">
        <button
          onClick={() => setFilterType('status')}
          className={`flex-1 rounded-lg px-3 py-2 text-xs font-medium transition ${
            filterType === 'status'
              ? 'bg-zinc-800 border-zinc-600 text-zinc-100 border'
              : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 border hover:bg-zinc-900'
          }`}
        >
          Por Status
        </button>
        <button
          onClick={() => setFilterType('institutions')}
          className={`flex-1 rounded-lg px-3 py-2 text-xs font-medium transition ${
            filterType === 'institutions'
              ? 'bg-zinc-800 border-zinc-600 text-zinc-100 border'
              : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 border hover:bg-zinc-900'
          }`}
        >
          Por Instituições
        </button>
      </div>

      {/* Filtro por Status */}
      {filterType === 'status' && (
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
          <h3 className="text-xs font-semibold text-zinc-400 mb-2">
            Enlaces Inoperantes ({failedLinks.length})
          </h3>
          <p className="text-[11px] text-zinc-500">
            Exibindo apenas enlaces que não estão funcionando.
          </p>
        </div>
      )}

      {/* Filtro por Instituições */}
      {filterType === 'institutions' && (
        <div className="space-y-3">
          <div className="space-y-1">
            <label className="text-xs text-zinc-400">Instituição 1</label>
            <select
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
              value={selectedInst1}
              onChange={(e) => setSelectedInst1(e.target.value)}
            >
              <option value="">Todas</option>
              {institutions.map((i) => (
                <option key={i.id} value={i.id}>{i.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-zinc-400">Instituição 2 (opcional)</label>
            <select
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
              value={selectedInst2}
              onChange={(e) => setSelectedInst2(e.target.value)}
            >
              <option value="">Todas</option>
              {institutions.map((i) => (
                <option key={i.id} value={i.id}>{i.name}</option>
              ))}
            </select>
          </div>

          <p className="text-[11px] text-zinc-500">
            Selecione uma ou duas instituições para filtrar os enlaces conectados a elas.
          </p>
        </div>
      )}

      {/* Lista de Enlaces Filtrados */}
      <div className="space-y-2">
        <h3 className="text-xs font-semibold text-zinc-400">
          Resultados ({displayLinks.length})
        </h3>
        
        {displayLinks.length === 0 ? (
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-3 text-xs text-zinc-400">
            Nenhum enlace encontrado com os filtros selecionados.
          </div>
        ) : (
          displayLinks.map((link) => {
            const instA = institutions.find((i) => i.id === link.institutionA);
            const instB = institutions.find((i) => i.id === link.institutionB);
            
            return (
              <div
                key={link.id}
                className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">
                    {instA?.name || '?'} ↔ {instB?.name || '?'}
                  </div>
                  <span className={pillClass(link.status)}>{link.status}</span>
                </div>
                <div className="mt-1 text-xs text-zinc-400">
                  <div>Tipo: {link.type}</div>
                  {link.bandwidth && <div>Banda: {link.bandwidth}</div>}
                  {link.notes && <div className="mt-1 italic">{link.notes}</div>}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

// Função auxiliar para estilizar os pills de status
function pillClass(status) {
  const base = 'rounded-full px-2 py-0.5 text-[11px] font-semibold';
  switch (status) {
    case 'operante':
      return `${base} bg-emerald-700 text-white`;
    case 'degradado':
      return `${base} bg-amber-700 text-white`;
    case 'inoperante':
      return `${base} bg-red-800 text-white`;
    default:
      return `${base} bg-zinc-700 text-white`;
  }
}

