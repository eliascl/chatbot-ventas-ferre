'use client';

import { calculateScoreWithFogOfWar } from '@/lib/score';

/**
 * Componente mejorado que muestra el score con scoring holístico (potencial)
 */
export default function ScoreBadge({ score, messages = [], showFogOfWar = true }) {
  const fogOfWar = calculateScoreWithFogOfWar({ messages });
  const displayScore = showFogOfWar && fogOfWar.hasFogOfWar 
    ? fogOfWar.potentialScore 
    : score;
  
  const getScoreColor = (score) => {
    if (score >= 70) return 'from-green-400 to-emerald-600';
    if (score >= 40) return 'from-yellow-400 to-amber-600';
    return 'from-red-400 to-rose-600';
  };
  
  const getStatusColor = (score) => {
    if (score >= 70) return 'text-emerald-300 bg-emerald-500/20 border-emerald-500/30';
    if (score >= 40) return 'text-amber-300 bg-amber-500/20 border-amber-500/30';
    return 'text-rose-300 bg-rose-500/20 border-rose-500/30';
  };
  
  const getStatus = (score) => {
    if (score >= 70) return 'A';
    if (score >= 40) return 'B';
    return 'C';
  };
  
  const getGlowColor = (score) => {
    if (score >= 70) return 'shadow-emerald-500/50';
    if (score >= 40) return 'shadow-amber-500/50';
    return 'shadow-rose-500/50';
  };
  
  return (
    <div className="flex items-center gap-3">
      {/* Barra de progreso futurista */}
      <div className="relative w-32 h-3 bg-gray-800/50 rounded-full overflow-hidden border border-gray-700/50">
        {/* Barra base */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-700/30 to-gray-800/30" />
        
        {/* Barra de score con gradiente y glow */}
        <div
          className={`absolute left-0 top-0 h-full bg-gradient-to-r ${getScoreColor(displayScore)} transition-all duration-500 ease-out shadow-lg ${getGlowColor(displayScore)}`}
          style={{ width: `${displayScore}%` }}
        >
          {/* Efecto de brillo animado */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        </div>
        
        {/* Indicador de scoring holístico (zona de potencial) */}
        {showFogOfWar && fogOfWar.hasFogOfWar && (
          <div
            className="absolute top-0 h-full border-r-2 border-dashed border-cyan-400/60 animate-pulse"
            style={{ left: `${score}%`, width: `${fogOfWar.potentialScore - score}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-transparent" />
          </div>
        )}
      </div>
      
      {/* Score numérico con estilo futurista */}
      <div className="flex flex-col items-end">
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {displayScore}
          </span>
          <span className="text-xs text-gray-400">%</span>
        </div>
        
        {/* Indicador de scoring holístico */}
        {showFogOfWar && fogOfWar.hasFogOfWar && (
          <div className="flex items-center gap-1 mt-0.5">
            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
            <span className="text-[10px] text-cyan-400 font-medium">
              +{fogOfWar.potentialBoost} potencial
            </span>
          </div>
        )}
      </div>
      
      {/* Badge de estado mejorado */}
      <span
        className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(displayScore)} backdrop-blur-sm`}
      >
        {getStatus(displayScore)}
      </span>
    </div>
  );
}
