'use client';

import { useState, useEffect } from 'react';

/**
 * Panel para transferir conversaciones entre chatbot y humano
 */
export default function TransferPanel({ lead, onTransfer }) {
  const [showTransfer, setShowTransfer] = useState(false);
  const [transferTo, setTransferTo] = useState(lead?.assignedTo === 'chatbot' ? 'human' : 'chatbot');
  const [isTransferring, setIsTransferring] = useState(false);
  
  // Actualizar transferTo cuando cambie el lead
  useEffect(() => {
    if (lead?.assignedTo) {
      setTransferTo(lead.assignedTo === 'chatbot' ? 'human' : 'chatbot');
    }
  }, [lead?.assignedTo]);
  
  const handleTransfer = async () => {
    if (transferTo === lead.assignedTo) {
      alert('La conversación ya está asignada a este tipo');
      return;
    }
    
    setIsTransferring(true);
    try {
      const response = await fetch(`/api/leads/${lead.id}/assign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          assignedTo: transferTo
        })
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error al transferir');
      }
      
      const data = await response.json();
      if (data.success) {
        if (onTransfer) {
          onTransfer(data.lead);
        }
        setShowTransfer(false);
        alert(`✅ Conversación transferida a ${transferTo === 'human' ? 'Humano' : 'Chatbot'}`);
        // Recargar la página para reflejar los cambios
        setTimeout(() => {
          window.location.reload();
        }, 500);
      } else {
        throw new Error(data.error || 'Error al transferir');
      }
    } catch (error) {
      console.error('Error transferring:', error);
      alert(`Error al transferir la conversación: ${error.message}`);
    } finally {
      setIsTransferring(false);
    }
  };
  
  if (!lead) return null;
  
  const currentAssignment = lead.assignedTo === 'human' ? 'Humano' : 'Chatbot';
  const canTransfer = lead.assignedTo === 'chatbot' || lead.assignedTo === 'human';
  
  return (
    <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 rounded-xl border border-purple-500/20 backdrop-blur-xl p-3 lg:p-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="text-xs lg:text-sm text-gray-400 mb-1">Asignado actualmente a:</div>
          <div className="flex items-center gap-2">
            <span className={`px-2 lg:px-3 py-1 rounded-full text-xs lg:text-sm font-medium ${
              lead.assignedTo === 'human'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
            }`}>
              {lead.assignedTo === 'human' ? '👤 Humano' : '🤖 Chatbot'}
            </span>
          </div>
        </div>
        
        {canTransfer && (
          <button
            onClick={() => setShowTransfer(!showTransfer)}
            className="px-3 lg:px-4 py-1.5 lg:py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-400 hover:to-pink-400 transition-all text-xs lg:text-sm active:scale-95 flex-shrink-0"
          >
            {showTransfer ? 'Cancelar' : '🔄 Transferir'}
          </button>
        )}
      </div>
      
      {showTransfer && (
        <div className="mt-3 lg:mt-4 p-3 lg:p-4 bg-gray-800/50 rounded-lg border border-purple-500/30">
          <div className="text-xs lg:text-sm text-white mb-3">Transferir conversación a:</div>
          <div className="flex flex-col sm:flex-row gap-2 lg:gap-3 mb-3 lg:mb-4">
            <button
              onClick={() => setTransferTo('chatbot')}
              className={`flex-1 px-3 lg:px-4 py-2 lg:py-3 rounded-lg border transition-all active:scale-95 ${
                transferTo === 'chatbot'
                  ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                  : 'bg-gray-700/50 border-gray-600 text-gray-400 hover:border-cyan-500/50'
              }`}
            >
              <div className="text-xl lg:text-2xl mb-1">🤖</div>
              <div className="text-sm lg:text-base font-medium">Chatbot</div>
              <div className="text-xs mt-1">Respuestas automáticas</div>
            </button>
            
            <button
              onClick={() => setTransferTo('human')}
              className={`flex-1 px-3 lg:px-4 py-2 lg:py-3 rounded-lg border transition-all active:scale-95 ${
                transferTo === 'human'
                  ? 'bg-purple-500/20 border-purple-500 text-purple-300'
                  : 'bg-gray-700/50 border-gray-600 text-gray-400 hover:border-purple-500/50'
              }`}
            >
              <div className="text-xl lg:text-2xl mb-1">👤</div>
              <div className="text-sm lg:text-base font-medium">Humano</div>
              <div className="text-xs mt-1">Agente de ventas</div>
            </button>
          </div>
          
          <button
            onClick={handleTransfer}
            disabled={isTransferring || transferTo === lead.assignedTo}
            className="w-full px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-400 hover:to-pink-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 text-sm lg:text-base"
          >
            {isTransferring ? 'Transferiendo...' : `Transferir a ${transferTo === 'human' ? 'Humano' : 'Chatbot'}`}
          </button>
        </div>
      )}
    </div>
  );
}
