'use client';

import { useState } from 'react';
import Link from 'next/link';
import ScoreBadge from './ScoreBadge';
import { calculateScoreWithFogOfWar } from '@/lib/score';
import { getDaysSinceLastMessage } from '@/lib/businessRules';

/**
 * Versión móvil optimizada de la tabla de leads (cards)
 */
export default function LeadsTableMobile({ leads, filters, onFilterChange, onDownloadExcel, filteredCount, totalCount }) {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filtrar por búsqueda localmente
  const filteredLeads = searchQuery
    ? leads.filter(lead =>
        lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.lastMessage?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : leads;
  
  if (!leads || leads.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <div className="text-4xl mb-4">🤖</div>
        <p>No hay leads disponibles</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-4 pb-4">
      {/* Barra de acciones móvil sticky */}
      <div className="sticky top-0 z-10 bg-gray-900/95 backdrop-blur-lg border-b border-cyan-500/20 p-4 -mx-4 mb-4">
        {/* Búsqueda móvil */}
        <div className="mb-3">
          <input
            type="text"
            placeholder="🔍 Buscar..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-sm"
          />
        </div>
        
        <div className="flex items-center justify-between gap-2">
          <div className="text-sm text-gray-400">
            {filteredLeads.length} de {totalCount}
          </div>
          <button
            onClick={onDownloadExcel}
            className="px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg text-xs font-medium shadow-lg active:scale-95 transition-transform"
          >
            📥 Excel
          </button>
        </div>
        
        {/* Filtros compactos móvil */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-2 px-2 mt-3 scrollbar-hide">
          <select
            value={filters.status}
            onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
            className="px-3 py-1.5 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500/50 min-w-[100px] flex-shrink-0"
          >
            <option value="all">Todos</option>
            <option value="A">Estado A</option>
            <option value="B">Estado B</option>
            <option value="C">Estado C</option>
          </select>
          
          <select
            value={filters.assignedTo}
            onChange={(e) => onFilterChange({ ...filters, assignedTo: e.target.value })}
            className="px-3 py-1.5 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500/50 min-w-[100px] flex-shrink-0"
          >
            <option value="all">Todos</option>
            <option value="human">👤 Humano</option>
            <option value="chatbot">🤖 Bot</option>
          </select>
          
          <select
            value={filters.scoreRange}
            onChange={(e) => onFilterChange({ ...filters, scoreRange: e.target.value })}
            className="px-3 py-1.5 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500/50 min-w-[100px] flex-shrink-0"
          >
            <option value="all">Todos</option>
            <option value="70-100">Alto (70+)</option>
            <option value="40-69">Medio (40-69)</option>
            <option value="0-39">Bajo (0-39)</option>
          </select>
        </div>
      </div>
      
      {/* Cards de leads */}
      <div className="space-y-3">
        {filteredLeads.map((lead) => {
          const fogOfWar = calculateScoreWithFogOfWar(lead);
          const daysSince = getDaysSinceLastMessage(lead);
          const needsAttention = daysSince !== null && daysSince >= 3;
          
          return (
            <Link
              key={lead.id}
              href={`/lead/${lead.id}`}
              className="block bg-gradient-to-br from-gray-900/90 to-gray-800/90 rounded-xl border border-cyan-500/20 p-4 backdrop-blur-xl shadow-lg active:scale-[0.98] transition-all"
            >
              {/* Header del card */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-cyan-500/50">
                      {lead.name.charAt(0).toUpperCase()}
                    </div>
                    {needsAttention && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-gray-900 animate-pulse" />
                    )}
                  </div>
                  
                  {/* Nombre y estado */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-white truncate">{lead.name}</h3>
                      {fogOfWar.hasFogOfWar && (
                        <span className="text-xs text-cyan-400" title="Scoring holístico activo">🔮</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        lead.status === 'A' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                        lead.status === 'B' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                        'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      }`}>
                        {lead.status}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        lead.assignedTo === 'human'
                          ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                          : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                      }`}>
                        {lead.assignedTo === 'human' ? '👤' : '🤖'}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Flecha */}
                <div className="text-cyan-400 ml-2 flex-shrink-0">→</div>
              </div>
              
              {/* Score */}
              <div className="mb-3">
                <ScoreBadge score={lead.score} messages={lead.messages} />
              </div>
              
              {/* Último mensaje */}
              <div className="text-sm text-gray-300 mb-2 line-clamp-2">
                {lead.lastMessage || 'Sin mensajes'}
              </div>
              
              {/* Footer del card */}
              <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-cyan-500/10">
                <span>
                  {daysSince === null ? 'Sin actividad' : daysSince === 0 ? 'Hoy' : `Hace ${daysSince} día${daysSince > 1 ? 's' : ''}`}
                </span>
                <span className="text-cyan-400">Ver chat →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
