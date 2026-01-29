'use client';

import { useState, useEffect } from 'react';

/**
 * Panel de configuración de reglas de negocio
 */
export default function BusinessRulesPanel({ rules, onUpdateRules }) {
  const [localRules, setLocalRules] = useState(rules || { daysWithoutResponse: 3 });
  const [isSaving, setIsSaving] = useState(false);
  
  const handleSave = async () => {
    setIsSaving(true);
    if (onUpdateRules) {
      await onUpdateRules(localRules);
    }
    setTimeout(() => setIsSaving(false), 500);
  };
  
  return (
    <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 rounded-xl border border-cyan-500/20 backdrop-blur-xl shadow-2xl overflow-hidden">
      <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 px-4 lg:px-6 py-3 lg:py-4 border-b border-cyan-500/20">
        <div className="flex items-center gap-2 lg:gap-3">
          <div className="text-xl lg:text-2xl">⚙️</div>
          <div>
            <h3 className="text-base lg:text-lg font-bold text-white">Reglas de Negocio</h3>
            <p className="text-xs text-cyan-300">Configuración automática de seguimiento</p>
          </div>
        </div>
      </div>
      
      <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
        {/* Regla de días sin respuesta */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Días sin respuesta antes de recordatorio
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="1"
              max="14"
              value={localRules.daysWithoutResponse}
              onChange={(e) => setLocalRules({
                ...localRules,
                daysWithoutResponse: parseInt(e.target.value)
              })}
              className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
            <div className="w-14 lg:w-16 text-center flex-shrink-0">
              <span className="text-xl lg:text-2xl font-bold text-cyan-400">
                {localRules.daysWithoutResponse}
              </span>
              <span className="text-xs text-gray-400 block">días</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Los leads sin respuesta por {localRules.daysWithoutResponse} o más días aparecerán en recordatorios
          </p>
        </div>
        
        {/* Información adicional */}
        <div className="pt-4 border-t border-cyan-500/10">
          <div className="space-y-2 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <span>✅</span>
              <span>Los recordatorios se generan automáticamente</span>
            </div>
            <div className="flex items-center gap-2">
              <span>✅</span>
              <span>Se ordenan por prioridad y score</span>
            </div>
            <div className="flex items-center gap-2">
              <span>✅</span>
              <span>Incluyen mensajes sugeridos para seguimiento</span>
            </div>
          </div>
        </div>
        
        {/* Botón de guardar */}
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="w-full px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 shadow-lg shadow-cyan-500/30 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 text-sm lg:text-base"
        >
          {isSaving ? 'Guardando...' : '💾 Guardar Reglas'}
        </button>
      </div>
    </div>
  );
}
