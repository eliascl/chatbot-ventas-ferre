'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import LeadsTable from '@/components/LeadsTable';
import StatsCards from '@/components/StatsCards';
import RemindersPanel from '@/components/RemindersPanel';
import BusinessRulesPanel from '@/components/BusinessRulesPanel';

/**
 * Dashboard mejorado con estilo futurista y funcionalidades avanzadas
 */
export default function DashboardPage() {
  const [leads, setLeads] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [businessRules, setBusinessRules] = useState({ daysWithoutResponse: 3 });
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Cargar datos iniciales
  useEffect(() => {
    loadDashboardData();
    // Refrescar cada 30 segundos
    const interval = setInterval(loadDashboardData, 30000);
    return () => clearInterval(interval);
  }, [businessRules]);
  
  const loadDashboardData = async () => {
    try {
      // Cargar leads desde API
      const leadsResponse = await fetch('/api/leads');
      if (leadsResponse.ok) {
        const leadsData = await leadsResponse.json();
        setLeads(leadsData);
      }
      
      // Cargar recordatorios
      const remindersResponse = await fetch(`/api/business-rules?daysWithoutResponse=${businessRules.daysWithoutResponse}`);
      if (remindersResponse.ok) {
        const remindersData = await remindersResponse.json();
        setReminders(remindersData.reminders || []);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleUpdateRules = async (newRules) => {
    setBusinessRules(newRules);
    await loadDashboardData();
  };
  
  const handleSendMessage = async (leadId, message) => {
    // Aquí se podría implementar el envío automático del mensaje
    console.log('Sending message to lead:', leadId, message);
    // Por ahora solo redirigimos al chat
    window.location.href = `/lead/${leadId}`;
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-spin">🤖</div>
          <p className="text-cyan-400 text-lg">Cargando dashboard...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Contenido principal */}
      <div className="flex-1 flex flex-col lg:ml-64">
        {/* Header futurista */}
        <header className="bg-gradient-to-r from-cyan-900/50 via-blue-900/50 to-purple-900/50 border-b border-cyan-500/20 backdrop-blur-xl shadow-2xl sticky top-0 z-40">
          <div className="px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 lg:gap-4 flex-1 min-w-0">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden text-white hover:text-cyan-300 transition-colors p-2 -ml-2 active:scale-95"
                  aria-label="Abrir menú"
                >
                  ☰
                </button>
                <div className="min-w-0 flex-1">
                  <h1 className="text-xl lg:text-3xl xl:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-1 lg:mb-2 truncate">
                    🤖 Chatbot Calificador Leads Ferreteria
                  </h1>
                  <p className="text-cyan-300 text-xs lg:text-sm truncate">
                    Sistema de AI para ventas con scoring holístico
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 lg:gap-3 flex-shrink-0">
                <div className="px-2 lg:px-4 py-1.5 lg:py-2 bg-green-500/20 rounded-lg border border-green-500/30">
                  <div className="flex items-center gap-1.5 lg:gap-2">
                    <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-300 text-xs lg:text-sm font-medium hidden sm:inline">Sistema Activo</span>
                    <span className="text-green-300 text-xs font-medium sm:hidden">✓</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
        
        {/* Contenido principal */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-4 lg:py-8 space-y-6 lg:space-y-8 overflow-y-auto">
        {/* Tarjetas de estadísticas */}
        <StatsCards leads={leads} />
        
        {/* Grid principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
          {/* Tabla de leads - 2 columnas */}
          <div className="lg:col-span-2 space-y-4 lg:space-y-6">
            {/* Tabla de leads */}
            <div>
              <div className="mb-3 lg:mb-4 flex items-center justify-between">
                <h2 className="text-xl lg:text-2xl font-bold text-white flex items-center gap-2">
                  <span>📋</span>
                  <span>Leads</span>
                </h2>
                <button
                  onClick={loadDashboardData}
                  className="px-3 lg:px-4 py-1.5 lg:py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:from-cyan-400 hover:to-blue-400 transition-all shadow-lg shadow-cyan-500/30 text-xs lg:text-sm active:scale-95"
                >
                  🔄 Actualizar
                </button>
              </div>
              <LeadsTable leads={leads} />
            </div>
            
            {/* Información sobre Fog of War */}
            <div className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 rounded-xl border border-cyan-500/20 p-4 lg:p-6 backdrop-blur-xl">
              <div className="flex items-start gap-3 lg:gap-4">
                <div className="text-3xl lg:text-4xl flex-shrink-0">🔮</div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base lg:text-lg font-bold text-white mb-2">Scoring Holístico - Sistema de Potencial</h3>
                  <p className="text-xs lg:text-sm text-cyan-200 mb-3">
                    Cuando hay poca conversación, el sistema muestra un <strong>score potencial</strong> más alto 
                    porque falta contexto para calificar completamente. Esto ayuda a identificar leads con potencial 
                    que aún no han expresado completamente su interés.
                  </p>
                  <div className="space-y-2 text-xs text-gray-300">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                      <span>0-2 mensajes: +25 puntos de potencial</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-400 rounded-full" />
                      <span>3-5 mensajes: +8 puntos de potencial</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-gray-400 rounded-full" />
                      <span>6+ mensajes: Score definitivo</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Sidebar con recordatorios y reglas */}
          <div className="space-y-4 lg:space-y-6">
            {/* Recordatorios */}
            <RemindersPanel 
              reminders={reminders} 
              onSendMessage={handleSendMessage}
            />
            
            {/* Reglas de negocio */}
            <BusinessRulesPanel 
              rules={businessRules}
              onUpdateRules={handleUpdateRules}
            />
          </div>
        </div>
        </main>
        
        {/* Footer */}
        <footer className="border-t border-cyan-500/20 py-4 lg:py-6">
          <div className="px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-xs lg:text-sm">
            <p>Chatbot Calificador Leads Ferreteria - Sistema de AI para ventas con scoring holístico</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
