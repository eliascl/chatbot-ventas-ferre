'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import ScoreBadge from './ScoreBadge';
import LeadsTableMobile from './LeadsTableMobile';
import { calculateScoreWithFogOfWar } from '@/lib/score';
import { getDaysSinceLastMessage } from '@/lib/businessRules';

/**
 * Componente de tabla mejorado con filtros, ordenamiento y descarga Excel
 */
export default function LeadsTable({ leads }) {
  const [filters, setFilters] = useState({
    status: 'all',
    assignedTo: 'all',
    scoreRange: 'all',
    search: ''
  });
  
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: 'asc'
  });
  
  // Función de ordenamiento
  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };
  
  // Filtrar y ordenar leads
  const filteredAndSortedLeads = useMemo(() => {
    let filtered = [...leads];
    
    // Aplicar filtros
    if (filters.status !== 'all') {
      filtered = filtered.filter(lead => lead.status === filters.status);
    }
    
    if (filters.assignedTo !== 'all') {
      filtered = filtered.filter(lead => lead.assignedTo === filters.assignedTo);
    }
    
    if (filters.scoreRange !== 'all') {
      const [min, max] = filters.scoreRange.split('-').map(Number);
      filtered = filtered.filter(lead => {
        if (max) {
          return lead.score >= min && lead.score <= max;
        }
        return lead.score >= min;
      });
    }
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(lead =>
        lead.name.toLowerCase().includes(searchLower) ||
        lead.lastMessage?.toLowerCase().includes(searchLower)
      );
    }
    
    // Aplicar ordenamiento
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let aValue, bValue;
        
        switch (sortConfig.key) {
          case 'name':
            aValue = a.name.toLowerCase();
            bValue = b.name.toLowerCase();
            break;
          case 'score':
            aValue = a.score;
            bValue = b.score;
            break;
          case 'status':
            aValue = a.status;
            bValue = b.status;
            break;
          case 'lastMessage':
            aValue = a.lastMessage || '';
            bValue = b.lastMessage || '';
            break;
          default:
            return 0;
        }
        
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    
    return filtered;
  }, [leads, filters, sortConfig]);
  
  // Función para descargar Excel
  const downloadExcel = () => {
    const headers = ['Nombre', 'Score', 'Estado', 'Asignado a', 'Último Mensaje', 'Mensajes'];
    const rows = filteredAndSortedLeads.map(lead => [
      lead.name,
      lead.score,
      lead.status,
      lead.assignedTo === 'human' ? 'Humano' : 'Chatbot',
      lead.lastMessage || 'Sin mensajes',
      lead.messages?.length || 0
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');
    
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `leads_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const SortIcon = ({ columnKey }) => {
    if (sortConfig.key !== columnKey) {
      return <span className="text-gray-500 text-xs">⇅</span>;
    }
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };
  
  if (!leads || leads.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <div className="text-4xl mb-4">🤖</div>
        <p>No hay leads disponibles</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      {/* Versión móvil */}
      <div className="lg:hidden">
        <LeadsTableMobile
          leads={filteredAndSortedLeads}
          filters={filters}
          onFilterChange={setFilters}
          onDownloadExcel={downloadExcel}
          filteredCount={filteredAndSortedLeads.length}
          totalCount={leads.length}
        />
      </div>
      
      {/* Versión desktop */}
      <div className="hidden lg:block space-y-4">
      {/* Barra de filtros y acciones */}
      <div className="flex flex-wrap items-center gap-4 p-4 bg-gray-800/50 rounded-lg border border-cyan-500/20">
        {/* Búsqueda */}
        <div className="flex-1 min-w-[200px]">
          <input
            type="text"
            placeholder="Buscar por nombre o mensaje..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="w-full px-4 py-2 bg-gray-900/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
          />
        </div>
        
        {/* Filtro por estado */}
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="px-4 py-2 bg-gray-900/50 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
        >
          <option value="all">Todos los estados</option>
          <option value="A">Estado A</option>
          <option value="B">Estado B</option>
          <option value="C">Estado C</option>
        </select>
        
        {/* Filtro por asignación */}
        <select
          value={filters.assignedTo}
          onChange={(e) => setFilters({ ...filters, assignedTo: e.target.value })}
          className="px-4 py-2 bg-gray-900/50 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
        >
          <option value="all">Todos</option>
          <option value="human">Humano</option>
          <option value="chatbot">Chatbot</option>
        </select>
        
        {/* Filtro por score */}
        <select
          value={filters.scoreRange}
          onChange={(e) => setFilters({ ...filters, scoreRange: e.target.value })}
          className="px-4 py-2 bg-gray-900/50 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
        >
          <option value="all">Todos los scores</option>
          <option value="70-100">Alto (70-100)</option>
          <option value="40-69">Medio (40-69)</option>
          <option value="0-39">Bajo (0-39)</option>
        </select>
        
        {/* Botón descargar */}
        <button
          onClick={downloadExcel}
          className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-400 hover:to-emerald-400 transition-all shadow-lg shadow-green-500/30"
        >
          📥 Excel
        </button>
        
        {/* Contador de resultados */}
        <div className="text-sm text-gray-400">
          {filteredAndSortedLeads.length} de {leads.length} leads
        </div>
      </div>
      
      {/* Tabla */}
      <div className="overflow-x-auto">
        <div className="inline-block min-w-full align-middle">
          <div className="overflow-hidden rounded-xl border border-cyan-500/20 bg-gradient-to-br from-gray-900/90 via-gray-800/90 to-gray-900/90 backdrop-blur-xl shadow-2xl">
            <table className="min-w-full divide-y divide-cyan-500/10">
              <thead className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30">
                <tr>
                  <th
                    className="px-6 py-4 text-left text-xs font-semibold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20 cursor-pointer hover:bg-cyan-900/40 transition-colors"
                    onClick={() => handleSort('name')}
                  >
                    <div className="flex items-center gap-2">
                      Lead
                      <SortIcon columnKey="name" />
                    </div>
                  </th>
                  <th
                    className="px-6 py-4 text-left text-xs font-semibold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20 cursor-pointer hover:bg-cyan-900/40 transition-colors"
                    onClick={() => handleSort('score')}
                  >
                    <div className="flex items-center gap-2">
                      Score AI
                      <SortIcon columnKey="score" />
                    </div>
                  </th>
                  <th
                    className="px-6 py-4 text-left text-xs font-semibold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20 cursor-pointer hover:bg-cyan-900/40 transition-colors"
                    onClick={() => handleSort('status')}
                  >
                    <div className="flex items-center gap-2">
                      Estado
                      <SortIcon columnKey="status" />
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20">
                    Último Mensaje
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20">
                    Asignado
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-gray-900/50 divide-y divide-cyan-500/10">
                {filteredAndSortedLeads.map((lead, index) => {
                  const fogOfWar = calculateScoreWithFogOfWar(lead);
                  const daysSince = getDaysSinceLastMessage(lead);
                  const needsAttention = daysSince !== null && daysSince >= 3;
                  
                  return (
                    <tr
                      key={lead.id}
                      className="hover:bg-gradient-to-r hover:from-cyan-900/20 hover:to-blue-900/20 transition-all duration-300 group"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-cyan-500/50">
                              {lead.name.charAt(0).toUpperCase()}
                            </div>
                            {needsAttention && (
                              <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-gray-900 animate-pulse" />
                            )}
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                              {lead.name}
                            </div>
                            {fogOfWar.hasFogOfWar && (
                              <div className="text-xs text-cyan-400/70 flex items-center gap-1 mt-0.5">
                                <span>🔮</span>
                                <span>Scoring holístico activo</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <ScoreBadge score={lead.score} messages={lead.messages} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          lead.status === 'A' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                          lead.status === 'B' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                          'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        }`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-300 max-w-md">
                          {lead.lastMessage ? (
                            <div className="truncate">{lead.lastMessage}</div>
                          ) : (
                            <span className="text-gray-500 italic">Sin mensajes</span>
                          )}
                          {daysSince !== null && (
                            <div className="text-xs text-gray-500 mt-1">
                              {daysSince === 0 ? 'Hoy' : `Hace ${daysSince} día${daysSince > 1 ? 's' : ''}`}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          lead.assignedTo === 'human'
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                            : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                        }`}>
                          {lead.assignedTo === 'human' ? '👤 Humano' : '🤖 Chatbot'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <Link
                          href={`/lead/${lead.id}`}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-105"
                        >
                          <span>💬</span>
                          <span>Ver Chat</span>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
