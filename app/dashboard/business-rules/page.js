'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import BusinessRulesPanel from '@/components/BusinessRulesPanel';

/**
 * Página de reglas de negocio con transferencias automáticas
 */
export default function BusinessRulesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [rules, setRules] = useState({
    daysWithoutResponse: 3,
    autoTransferToHuman: false,
    autoTransferScore: 80,
    autoTransferKeywords: ['urgente', 'comprar ahora', 'presupuesto inmediato']
  });
  
  const handleUpdateRules = async (newRules) => {
    setRules({ ...rules, ...newRules });
    // Aquí se guardaría en la base de datos
    alert('✅ Reglas guardadas correctamente');
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col lg:ml-64">
        <div className="p-4 lg:p-8 space-y-4 lg:space-y-6 max-w-5xl mx-auto w-full">
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl border border-cyan-500/20 p-4 lg:p-6 backdrop-blur-xl">
          <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2 flex items-center gap-2 lg:gap-3">
            <span>⚙️</span>
            <span className="text-lg lg:text-3xl">Reglas de Negocio</span>
          </h1>
          <p className="text-sm lg:text-base text-cyan-200">
            Configura automatizaciones y transferencias inteligentes
          </p>
        </div>
        
        {/* Panel de reglas básicas */}
        <BusinessRulesPanel rules={rules} onUpdateRules={handleUpdateRules} />
        
        {/* Reglas de transferencia automática */}
        <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 rounded-xl border border-purple-500/20 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 px-6 py-4 border-b border-purple-500/20">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span>🔄</span>
              <span>Transferencias Automáticas</span>
            </h3>
            <p className="text-sm text-purple-200 mt-1">
              Configura cuándo transferir automáticamente de chatbot a humano
            </p>
          </div>
          
          <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
            {/* Activar transferencias automáticas */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
              <div className="flex-1">
                <div className="text-sm lg:text-base font-medium text-white mb-1">Activar Transferencias Automáticas</div>
                <div className="text-xs lg:text-sm text-gray-400">
                  Transfiere automáticamente conversaciones que cumplan ciertos criterios
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={rules.autoTransferToHuman}
                  onChange={(e) => setRules({ ...rules, autoTransferToHuman: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-500/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
              </label>
            </div>
            
            {rules.autoTransferToHuman && (
              <>
                {/* Score mínimo para transferir */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Score mínimo para transferir a humano
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="50"
                      max="95"
                      value={rules.autoTransferScore}
                      onChange={(e) => setRules({ ...rules, autoTransferScore: parseInt(e.target.value) })}
                      className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                    />
                    <div className="w-16 text-center">
                      <span className="text-2xl font-bold text-purple-400">
                        {rules.autoTransferScore}
                      </span>
                      <span className="text-xs text-gray-400 block">%</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Los leads con score &gt;= {rules.autoTransferScore}% se transferirán automáticamente a un agente humano
                  </p>
                </div>
                
                {/* Palabras clave para transferir */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Palabras clave que activan transferencia inmediata
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {rules.autoTransferKeywords.map((keyword, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30 flex items-center gap-2"
                      >
                        {keyword}
                        <button
                          onClick={() => {
                            const newKeywords = rules.autoTransferKeywords.filter((_, i) => i !== idx);
                            setRules({ ...rules, autoTransferKeywords: newKeywords });
                          }}
                          className="hover:text-red-400"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Agregar palabra clave..."
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && e.target.value.trim()) {
                          setRules({
                            ...rules,
                            autoTransferKeywords: [...rules.autoTransferKeywords, e.target.value.trim()]
                          });
                          e.target.value = '';
                        }
                      }}
                      className="flex-1 px-4 py-2 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Si un lead usa alguna de estas palabras, se transferirá inmediatamente a humano
                  </p>
                </div>
              </>
            )}
            
            {/* Guardar */}
            <button
              onClick={() => handleUpdateRules(rules)}
              className="w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-400 hover:to-pink-400 transition-all duration-300 shadow-lg shadow-purple-500/30 active:scale-95 text-sm lg:text-base"
            >
              💾 Guardar Reglas de Transferencia
            </button>
          </div>
        </div>
        
        {/* Información sobre reglas */}
        <div className="bg-blue-900/30 rounded-xl border border-blue-500/20 p-4 lg:p-6 backdrop-blur-xl">
          <h3 className="text-base lg:text-lg font-bold text-white mb-2 lg:mb-3">ℹ️ Información</h3>
          <ul className="space-y-2 text-xs lg:text-sm text-gray-300">
            <li>• Las transferencias automáticas solo funcionan cuando están activadas</li>
            <li>• Los leads se transfieren cuando cumplen cualquiera de los criterios configurados</li>
            <li>• Las transferencias se registran en el historial del lead</li>
            <li>• Los agentes recibirán notificaciones de nuevas transferencias</li>
          </ul>
        </div>
        </div>
      </div>
    </div>
  );
}
