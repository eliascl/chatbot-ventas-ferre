'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';

/**
 * Página de Sales Trainer - Entrenar agentes con conversaciones exitosas
 */
export default function SalesTrainerPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [leads, setLeads] = useState([]);
  const [selectedConversations, setSelectedConversations] = useState([]);
  const [trainingTips, setTrainingTips] = useState([]);
  
  useEffect(() => {
    fetch('/api/leads')
      .then(res => res.json())
      .then(data => {
        // Solo conversaciones con humanos (agentes)
        const humanConversations = data.filter(lead => 
          lead.assignedTo === 'human' && 
          lead.messages && 
          lead.messages.length >= 4 &&
          lead.score >= 60
        );
        setLeads(humanConversations);
      })
      .catch(console.error);
  }, []);
  
  const analyzeConversation = (lead) => {
    const tips = [];
    const userMessages = lead.messages.filter(m => m.from === 'user');
    const agentMessages = lead.messages.filter(m => m.from === 'human');
    
    // Analizar palabras clave positivas del lead
    const positiveKeywords = userMessages.flatMap(msg => {
      const text = msg.text.toLowerCase();
      const keywords = [];
      if (text.includes('urgente') || text.includes('rápido')) keywords.push('Urgencia detectada');
      if (text.includes('comprar') || text.includes('presupuesto')) keywords.push('Intención de compra');
      if (text.includes('necesito') || text.includes('quiero')) keywords.push('Necesidad expresada');
      return keywords;
    });
    
    if (positiveKeywords.length > 0) {
      tips.push({
        type: 'success',
        title: 'Palabras Clave Positivas Detectadas',
        content: `El agente identificó correctamente: ${[...new Set(positiveKeywords)].join(', ')}`
      });
    }
    
    // Analizar respuestas del agente
    agentMessages.forEach((msg, idx) => {
      if (msg.text.length > 100) {
        tips.push({
          type: 'info',
          title: `Respuesta ${idx + 1}: Buena explicación`,
          content: 'El agente proporcionó información detallada'
        });
      }
      if (msg.text.includes('?')) {
        tips.push({
          type: 'success',
          title: `Respuesta ${idx + 1}: Preguntas efectivas`,
          content: 'El agente hizo preguntas para calificar mejor al lead'
        });
      }
    });
    
    // Score analysis
    if (lead.score >= 70) {
      tips.push({
        type: 'success',
        title: 'Conversación Exitosa',
        content: `Score alto (${lead.score}%) indica buena calificación del lead`
      });
    }
    
    return tips;
  };
  
  const handleSelectConversation = (leadId) => {
    setSelectedConversations(prev => {
      if (prev.includes(leadId)) {
        return prev.filter(id => id !== leadId);
      }
      return [...prev, leadId];
    });
    
    const lead = leads.find(l => l.id === leadId);
    if (lead) {
      const tips = analyzeConversation(lead);
      setTrainingTips(prev => {
        const existing = prev.filter(t => t.leadId !== leadId);
        return [...existing, ...tips.map(tip => ({ ...tip, leadId }))];
      });
    }
  };
  
  const getBestPractices = () => {
    const practices = [];
    
    // Analizar todas las conversaciones exitosas
    const successfulLeads = leads.filter(l => l.score >= 70);
    
    if (successfulLeads.length > 0) {
      practices.push({
        title: 'Tiempo de Respuesta',
        content: 'Los agentes responden rápidamente, manteniendo el interés del lead'
      });
      
      practices.push({
        title: 'Preguntas de Calificación',
        content: 'Hacer preguntas específicas ayuda a entender mejor las necesidades'
      });
      
      practices.push({
        title: 'Tono Profesional',
        content: 'Mantener un tono amigable pero profesional aumenta la confianza'
      });
    }
    
    return practices;
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col lg:ml-64">
        <div className="p-4 lg:p-8 space-y-4 lg:space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl border border-blue-500/20 p-4 lg:p-6 backdrop-blur-xl">
          <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2 flex items-center gap-2 lg:gap-3">
            <span>👨‍🏫</span>
            <span className="text-lg lg:text-3xl">Sales Trainer</span>
          </h1>
          <p className="text-sm lg:text-base text-blue-200">
            Analiza conversaciones exitosas de agentes para mejorar las técnicas de venta
          </p>
        </div>
        
        {/* Mejores Prácticas */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4">
          {getBestPractices().map((practice, idx) => (
            <div key={idx} className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 rounded-xl border border-blue-500/20 p-4 lg:p-6 backdrop-blur-xl">
              <div className="text-xl lg:text-2xl mb-2 lg:mb-3">💡</div>
              <h3 className="text-sm lg:text-base font-bold text-white mb-1 lg:mb-2">{practice.title}</h3>
              <p className="text-xs lg:text-sm text-gray-400">{practice.content}</p>
            </div>
          ))}
        </div>
        
        {/* Lista de conversaciones */}
        <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 rounded-xl border border-cyan-500/20 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="p-4 lg:p-6 border-b border-cyan-500/20">
            <h2 className="text-lg lg:text-xl font-bold text-white">
              Conversaciones de Agentes ({leads.length})
            </h2>
            <p className="text-xs lg:text-sm text-gray-400 mt-1">
              Selecciona conversaciones para analizar técnicas exitosas
            </p>
          </div>
          
          <div className="divide-y divide-cyan-500/10 max-h-[60vh] lg:max-h-96 overflow-y-auto">
            {leads.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                <div className="text-4xl mb-2">📭</div>
                <p>No hay conversaciones de agentes disponibles</p>
                <p className="text-sm mt-2">Las conversaciones con humanos aparecerán aquí</p>
              </div>
            ) : (
              leads.map((lead) => {
                const isSelected = selectedConversations.includes(lead.id);
                const tips = trainingTips.filter(t => t.leadId === lead.id);
                
                return (
                  <div
                    key={lead.id}
                    className={`p-3 lg:p-4 hover:bg-gradient-to-r hover:from-blue-900/20 hover:to-indigo-900/20 transition-all active:bg-blue-900/30 ${
                      isSelected ? 'bg-blue-900/30 border-l-4 border-blue-500' : ''
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 lg:gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleSelectConversation(lead.id)}
                            className="w-5 h-5 rounded border-cyan-500/30 bg-gray-800 text-blue-500 focus:ring-blue-500"
                          />
                          <div className="font-semibold text-white">{lead.name}</div>
                          <span className="px-2 py-1 rounded-full text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            Score: {lead.score}%
                          </span>
                          <span className="px-2 py-1 rounded-full text-xs bg-purple-500/20 text-purple-300 border border-purple-500/30">
                            👤 Agente
                          </span>
                        </div>
                        
                        {/* Tips generados */}
                        {tips.length > 0 && (
                          <div className="mt-3 space-y-2">
                            {tips.slice(0, 2).map((tip, idx) => (
                              <div
                                key={idx}
                                className={`text-xs p-2 rounded ${
                                  tip.type === 'success'
                                    ? 'bg-green-900/30 text-green-300 border border-green-500/30'
                                    : 'bg-blue-900/30 text-blue-300 border border-blue-500/30'
                                }`}
                              >
                                <span className="font-medium">{tip.title}:</span> {tip.content}
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {/* Preview de conversación */}
                        <div className="mt-3 space-y-1">
                          {lead.messages.slice(0, 2).map((msg, idx) => (
                            <div
                              key={idx}
                              className={`text-xs p-2 rounded ${
                                msg.from === 'user'
                                  ? 'bg-gray-800/50 text-gray-300'
                                  : 'bg-purple-900/30 text-purple-200'
                              }`}
                            >
                              <span className="font-medium">
                                {msg.from === 'user' ? 'Lead' : 'Agente'}:
                              </span>{' '}
                              <span className="break-words">{msg.text.substring(0, 80)}...</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <a
                        href={`/lead/${lead.id}`}
                        className="inline-block w-full sm:w-auto text-center px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:from-blue-400 hover:to-indigo-400 transition-all text-sm active:scale-95"
                      >
                        Ver Completo
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
