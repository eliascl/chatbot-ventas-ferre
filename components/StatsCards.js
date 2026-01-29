'use client';

import { calculateScoreWithFogOfWar } from '@/lib/score';
import { generateAgentReminders } from '@/lib/businessRules';

/**
 * Tarjetas de estadísticas mejoradas con estilo futurista
 */
export default function StatsCards({ leads }) {
  const totalLeads = leads.length;
  const highScoreLeads = leads.filter(l => l.score >= 70).length;
  const mediumScoreLeads = leads.filter(l => l.score >= 40 && l.score < 70).length;
  const lowScoreLeads = leads.filter(l => l.score < 40).length;
  
  const reminders = generateAgentReminders(leads);
  const needsAttention = reminders.length;
  
  const fogOfWarLeads = leads.filter(l => {
    const fog = calculateScoreWithFogOfWar(l);
    return fog.hasFogOfWar;
  }).length;
  
  const avgScore = leads.length > 0
    ? Math.round(leads.reduce((sum, l) => sum + l.score, 0) / leads.length)
    : 0;
  
  const stats = [
    {
      label: 'Total Leads',
      value: totalLeads,
      icon: '👥',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30'
    },
    {
      label: 'Score Promedio',
      value: `${avgScore}%`,
      icon: '📊',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/30'
    },
    {
      label: 'Scoring Holístico',
      value: fogOfWarLeads,
      icon: '🔮',
      color: 'from-cyan-500 to-blue-500',
      bgColor: 'bg-cyan-500/10',
      borderColor: 'border-cyan-500/30',
      subtitle: 'Leads con potencial'
    },
    {
      label: 'Necesitan Atención',
      value: needsAttention,
      icon: '⚠️',
      color: 'from-red-500 to-orange-500',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/30'
    }
  ];
  
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`relative bg-gradient-to-br from-gray-900/90 to-gray-800/90 rounded-xl border ${stat.borderColor} p-6 backdrop-blur-xl shadow-xl overflow-hidden group hover:scale-105 transition-all duration-300`}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          {/* Efecto de brillo animado */}
          <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
          
          {/* Contenido */}
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
              <div className="text-3xl">{stat.icon}</div>
              <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                <div className={`w-8 h-8 bg-gradient-to-br ${stat.color} rounded-lg opacity-20`} />
              </div>
            </div>
            
            <div className="text-2xl lg:text-3xl font-bold text-white mb-1">
              {stat.value}
            </div>
            
            <div className="text-xs lg:text-sm text-gray-400">
              {stat.label}
            </div>
            
            {stat.subtitle && (
              <div className="text-xs text-cyan-400 mt-1">
                {stat.subtitle}
              </div>
            )}
          </div>
          
          {/* Barra decorativa inferior */}
          <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.color} opacity-50`} />
        </div>
      ))}
    </div>
  );
}
