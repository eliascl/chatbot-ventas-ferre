'use client';

import { useState, useEffect, useRef } from 'react';
import ChatMessage from './ChatMessage';
import ScoreBadge from './ScoreBadge';
import TransferPanel from './TransferPanel';

/**
 * Versión móvil optimizada del chat
 */
export default function ChatWindowMobile({ leadId, initialLead }) {
  const [messages, setMessages] = useState(initialLead?.messages || []);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lead, setLead] = useState(initialLead);
  const [assignedTo, setAssignedTo] = useState(initialLead?.assignedTo || 'chatbot');
  const [isToggling, setIsToggling] = useState(false);
  const [showTransfer, setShowTransfer] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  
  // Scroll automático al final
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  // Sincronizar assignedTo cuando cambie el lead
  useEffect(() => {
    if (initialLead?.assignedTo) {
      setAssignedTo(initialLead.assignedTo);
    }
  }, [initialLead?.assignedTo]);
  
  // Función para cambiar entre humano y chatbot
  const handleToggleAssignment = async (newAssignment) => {
    if (newAssignment === assignedTo) return;
    
    setIsToggling(true);
    try {
      const response = await fetch(`/api/leads/${leadId}/assign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          assignedTo: newAssignment
        })
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error al asignar');
      }
      
      const data = await response.json();
      if (data.success && data.lead) {
        setAssignedTo(newAssignment);
        setLead(data.lead);
        alert(`✅ Asignado a ${newAssignment === 'human' ? 'Humano' : 'Chatbot'}`);
        setTimeout(() => {
          window.location.reload();
        }, 500);
      } else {
        throw new Error(data.error || 'Error al asignar');
      }
    } catch (error) {
      console.error('Error toggling assignment:', error);
      alert(`Error: ${error.message}`);
    } finally {
      setIsToggling(false);
    }
  };
  
  // Función para enviar mensaje
  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!inputMessage.trim() || isLoading) return;
    
    const messageText = inputMessage.trim();
    setInputMessage('');
    setIsLoading(true);
    
    // Enfocar input después de enviar
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
    
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          leadId,
          message: messageText
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        setMessages(data.messages);
        setLead(data.lead);
      } else {
        console.error('Error sending message:', data.error);
        alert('Error al enviar el mensaje');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al enviar el mensaje');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="flex flex-col h-screen bg-[#ece5dd] fixed inset-0 z-50 lg:hidden">
      {/* Header móvil fijo */}
      <div className="bg-gradient-to-r from-cyan-900/95 via-blue-900/95 to-purple-900/95 px-4 py-3 border-b border-cyan-500/20 backdrop-blur-xl shadow-lg">
        <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <button
                onClick={() => window.history.back()}
                className="text-cyan-300 hover:text-cyan-200 p-1 -ml-1"
                aria-label="Volver"
              >
                <span className="text-xl">←</span>
              </button>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold shadow-lg flex-shrink-0">
                {lead?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-bold text-white truncate">
                  {lead?.name}
                </h2>
                <p className="text-xs text-cyan-300">Chat de calificación</p>
              </div>
            </div>
          
          {/* Toggle compacto móvil */}
          <div className="flex items-center gap-1 bg-gray-800/50 rounded-lg p-0.5 border border-cyan-500/20">
            <button
              onClick={() => handleToggleAssignment('chatbot')}
              disabled={isToggling || assignedTo === 'chatbot'}
              className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                assignedTo === 'chatbot'
                  ? 'bg-cyan-500 text-white'
                  : 'text-gray-400'
              } ${isToggling ? 'opacity-50' : ''}`}
            >
              🤖
            </button>
            <button
              onClick={() => handleToggleAssignment('human')}
              disabled={isToggling || assignedTo === 'human'}
              className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                assignedTo === 'human'
                  ? 'bg-purple-500 text-white'
                  : 'text-gray-400'
              } ${isToggling ? 'opacity-50' : ''}`}
            >
              👤
            </button>
          </div>
        </div>
        
        {/* Score y estado */}
        {lead && (
          <div className="flex items-center justify-between">
            <ScoreBadge score={lead.score} messages={lead.messages} />
            <button
              onClick={() => setShowTransfer(!showTransfer)}
              className="text-xs text-cyan-300 px-2 py-1 hover:bg-cyan-500/20 rounded"
            >
              {showTransfer ? 'Ocultar' : 'Transferir'}
            </button>
          </div>
        )}
      </div>
      
      {/* Panel de transferencia móvil */}
      {showTransfer && (
        <div className="px-4 py-3 bg-gray-900/95 border-b border-purple-500/20">
          <TransferPanel 
            lead={lead} 
            onTransfer={(updatedLead) => {
              setLead(updatedLead);
              setAssignedTo(updatedLead.assignedTo);
              setShowTransfer(false);
            }}
          />
        </div>
      )}
      
      {/* Indicador de modo */}
      {assignedTo === 'human' && (
        <div className="bg-gradient-to-r from-purple-900/90 to-pink-900/90 px-4 py-2 border-b border-purple-500/20">
          <div className="flex items-center gap-2 text-xs text-purple-200">
            <span>👤</span>
            <span>Modo humano activo</span>
          </div>
        </div>
      )}
      
      {/* Área de mensajes */}
      <div className="flex-1 overflow-y-auto px-3 py-4 bg-[#ece5dd]">
        {messages.length === 0 ? (
          <div className="text-center text-gray-600 mt-8">
            <div className="text-5xl mb-3">💬</div>
            <p className="text-base mb-1">No hay mensajes aún</p>
            <p className="text-sm text-gray-500">¡Comienza la conversación!</p>
          </div>
        ) : (
          messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input móvil fijo abajo */}
      <div className="bg-[#f0f0f0] border-t border-gray-300 px-3 py-3 safe-area-inset-bottom">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={assignedTo === 'human' ? "Escribe como agente..." : "Escribe un mensaje..."}
            className="flex-1 px-4 py-3 bg-white border border-gray-300 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-base"
            disabled={isLoading}
            autoFocus
          />
          <button
            type="submit"
            disabled={isLoading || !inputMessage.trim()}
            className="w-12 h-12 bg-[#25d366] text-white rounded-full hover:bg-[#20ba5a] disabled:bg-gray-400 disabled:cursor-not-allowed transition-all shadow-lg flex items-center justify-center flex-shrink-0"
          >
            {isLoading ? (
              <span className="animate-spin text-lg">⏳</span>
            ) : (
              <span className="text-xl">📤</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
