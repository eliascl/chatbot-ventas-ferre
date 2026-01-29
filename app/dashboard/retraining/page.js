'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';

/**
 * Página de reentrenamiento con few-shot learning
 */
export default function RetrainingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [leads, setLeads] = useState([]);
  const [selectedConversations, setSelectedConversations] = useState([]);
  const [trainingData, setTrainingData] = useState([]);
  const [isTraining, setIsTraining] = useState(false);
  
  useEffect(() => {
    // Cargar leads desde API
    fetch('/api/leads')
      .then(res => res.json())
      .then(data => setLeads(data))
      .catch(console.error);
  }, []);
  
  // Obtener conversaciones con scores altos (buenos ejemplos)
  const getHighScoreConversations = () => {
    return leads
      .filter(lead => lead.score >= 70 && lead.messages && lead.messages.length >= 4)
      .map(lead => ({
        id: lead.id,
        name: lead.name,
        score: lead.score,
        messages: lead.messages,
        assignedTo: lead.assignedTo
      }));
  };
  
  const handleSelectConversation = (conversationId) => {
    setSelectedConversations(prev => {
      if (prev.includes(conversationId)) {
        return prev.filter(id => id !== conversationId);
      }
      return [...prev, conversationId];
    });
  };
  
  const generateFewShotExamples = () => {
    const examples = selectedConversations.map(convId => {
      const lead = leads.find(l => l.id === convId);
      if (!lead || !lead.messages) return null;
      
      // Formatear como ejemplo few-shot
      const conversation = lead.messages.map(msg => ({
        role: msg.from === 'user' ? 'user' : 'assistant',
        content: msg.text
      }));
      
      return {
        conversation,
        score: lead.score,
        status: lead.status,
        outcome: lead.score >= 70 ? 'high_quality' : lead.score >= 40 ? 'medium_quality' : 'low_quality'
      };
    }).filter(Boolean);
    
    setTrainingData(examples);
    return examples;
  };
  
  const handleTrain = async () => {
    if (selectedConversations.length === 0) {
      alert('Selecciona al menos una conversación');
      return;
    }
    
    setIsTraining(true);
    const examples = generateFewShotExamples();
    
    // Simular entrenamiento
    setTimeout(() => {
      setIsTraining(false);
      alert(`✅ Entrenamiento completado con ${examples.length} ejemplos few-shot`);
    }, 2000);
  };
  
  const highScoreConversations = getHighScoreConversations();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col lg:ml-64">
        <div className="p-4 lg:p-8 space-y-4 lg:space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl border border-purple-500/20 p-4 lg:p-6 backdrop-blur-xl">
          <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2 flex items-center gap-2 lg:gap-3">
            <span>🤖</span>
            <span className="text-lg lg:text-3xl">Reentrenamiento con Few-Shot Learning</span>
          </h1>
          <p className="text-sm lg:text-base text-purple-200">
            Selecciona conversaciones exitosas para entrenar al modelo de IA con ejemplos de calidad
          </p>
        </div>
        
        {/* Información */}
        <div className="bg-blue-900/30 rounded-xl border border-blue-500/20 p-6 backdrop-blur-xl">
          <h3 className="text-lg font-bold text-white mb-3">📚 ¿Qué es Few-Shot Learning?</h3>
          <p className="text-gray-300 text-sm mb-4">
            El few-shot learning permite entrenar modelos de IA con pocos ejemplos de alta calidad. 
            Al seleccionar conversaciones exitosas (score alto), el modelo aprende patrones de comunicación efectiva.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4 mt-4">
            <div className="bg-gray-800/50 p-3 lg:p-4 rounded-lg border border-gray-700">
              <div className="text-xl lg:text-2xl mb-2">🎯</div>
              <div className="text-xs lg:text-sm font-medium text-white">Selecciona Ejemplos</div>
              <div className="text-xs text-gray-400 mt-1">Score ≥ 70</div>
            </div>
            <div className="bg-gray-800/50 p-3 lg:p-4 rounded-lg border border-gray-700">
              <div className="text-xl lg:text-2xl mb-2">🧠</div>
              <div className="text-xs lg:text-sm font-medium text-white">Entrena el Modelo</div>
              <div className="text-xs text-gray-400 mt-1">Genera ejemplos few-shot</div>
            </div>
            <div className="bg-gray-800/50 p-3 lg:p-4 rounded-lg border border-gray-700">
              <div className="text-xl lg:text-2xl mb-2">✨</div>
              <div className="text-xs lg:text-sm font-medium text-white">Mejora Continua</div>
              <div className="text-xs text-gray-400 mt-1">Aprende de los mejores casos</div>
            </div>
          </div>
        </div>
        
        {/* Lista de conversaciones */}
        <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 rounded-xl border border-cyan-500/20 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="p-4 lg:p-6 border-b border-cyan-500/20">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <h2 className="text-lg lg:text-xl font-bold text-white">
                Conversaciones de Alta Calidad ({highScoreConversations.length})
              </h2>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-xs lg:text-sm text-gray-400">
                  {selectedConversations.length} seleccionadas
                </span>
                <button
                  onClick={handleTrain}
                  disabled={selectedConversations.length === 0 || isTraining}
                  className="px-4 lg:px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-400 hover:to-pink-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm lg:text-base active:scale-95"
                >
                  {isTraining ? '⏳ Entrenando...' : '🚀 Entrenar'}
                </button>
              </div>
            </div>
          </div>
          
          <div className="divide-y divide-cyan-500/10 max-h-[60vh] lg:max-h-96 overflow-y-auto">
            {highScoreConversations.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                <div className="text-4xl mb-2">📭</div>
                <p>No hay conversaciones de alta calidad disponibles</p>
                <p className="text-sm mt-2">Necesitas leads con score ≥ 70 y al menos 4 mensajes</p>
              </div>
            ) : (
              highScoreConversations.map((conv) => {
                const isSelected = selectedConversations.includes(conv.id);
                const userMessages = conv.messages.filter(m => m.from === 'user').length;
                const botMessages = conv.messages.filter(m => m.from === 'bot' || m.from === 'human').length;
                
                return (
                  <div
                    key={conv.id}
                    className={`p-3 lg:p-4 hover:bg-gradient-to-r hover:from-purple-900/20 hover:to-pink-900/20 transition-all cursor-pointer active:bg-purple-900/30 ${
                      isSelected ? 'bg-purple-900/30 border-l-4 border-purple-500' : ''
                    }`}
                    onClick={() => handleSelectConversation(conv.id)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleSelectConversation(conv.id)}
                            className="w-5 h-5 rounded border-cyan-500/30 bg-gray-800 text-purple-500 focus:ring-purple-500"
                            onClick={(e) => e.stopPropagation()}
                          />
                          <div className="font-semibold text-white">{conv.name}</div>
                          <span className="px-2 py-1 rounded-full text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            Score: {conv.score}%
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            conv.assignedTo === 'human'
                              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                              : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                          }`}>
                            {conv.assignedTo === 'human' ? '👤 Humano' : '🤖 Bot'}
                          </span>
                        </div>
                        
                        <div className="text-sm text-gray-400 mb-2">
                          {userMessages} mensajes del lead • {botMessages} respuestas
                        </div>
                        
                        {/* Preview de conversación */}
                        <div className="mt-3 space-y-1 max-h-32 overflow-y-auto">
                          {conv.messages.slice(0, 3).map((msg, idx) => (
                            <div
                              key={idx}
                              className={`text-xs p-2 rounded ${
                                msg.from === 'user'
                                  ? 'bg-gray-800/50 text-gray-300'
                                  : 'bg-cyan-900/30 text-cyan-200'
                              }`}
                            >
                              <span className="font-medium">
                                {msg.from === 'user' ? 'Lead' : conv.assignedTo === 'human' ? 'Agente' : 'Bot'}:
                              </span>{' '}
                              <span className="break-words">{msg.text.substring(0, 60)}...</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
        
        {/* Datos de entrenamiento generados */}
        {trainingData.length > 0 && (
          <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 rounded-xl border border-green-500/20 backdrop-blur-xl shadow-2xl overflow-hidden">
            <div className="p-4 lg:p-6 border-b border-green-500/20">
              <h2 className="text-lg lg:text-xl font-bold text-white flex items-center gap-2">
                <span>✅</span>
                <span>Ejemplos Few-Shot Generados ({trainingData.length})</span>
              </h2>
            </div>
            <div className="p-4 lg:p-6">
              <pre className="bg-gray-900/50 p-3 lg:p-4 rounded-lg overflow-x-auto text-[10px] lg:text-xs text-gray-300">
                {JSON.stringify(trainingData, null, 2)}
              </pre>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(JSON.stringify(trainingData, null, 2));
                  alert('Copiado al portapapeles');
                }}
                className="mt-3 lg:mt-4 w-full sm:w-auto px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors active:scale-95 text-sm"
              >
                📋 Copiar JSON
              </button>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
