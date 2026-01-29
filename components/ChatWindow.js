'use client';

import { useState, useEffect, useRef } from 'react';
import ChatMessage from './ChatMessage';
import ScoreBadge from './ScoreBadge';
import TransferPanel from './TransferPanel';

/**
 * Componente principal del chat mejorado con estilo futurista y toggle humano/chatbot
 */
export default function ChatWindow({ leadId, initialLead }) {
  const [messages, setMessages] = useState(initialLead?.messages || []);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lead, setLead] = useState(initialLead);
  const [assignedTo, setAssignedTo] = useState(initialLead?.assignedTo || 'chatbot');
  const [isToggling, setIsToggling] = useState(false);
  const messagesEndRef = useRef(null);
  
  // Sincronizar assignedTo cuando cambie el lead
  useEffect(() => {
    if (initialLead?.assignedTo) {
      setAssignedTo(initialLead.assignedTo);
    }
  }, [initialLead?.assignedTo]);
  
  // Scroll automático al final
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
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
        // Mostrar mensaje de éxito
        alert(`✅ Conversación asignada a ${newAssignment === 'human' ? 'Humano' : 'Chatbot'}`);
        // Recargar la página para reflejar los cambios
        setTimeout(() => {
          window.location.reload();
        }, 500);
      } else {
        throw new Error(data.error || 'Error al asignar');
      }
    } catch (error) {
      console.error('Error toggling assignment:', error);
      alert(`Error al asignar: ${error.message}`);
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
    <div className="flex flex-col h-[calc(100vh-200px)] lg:h-[calc(100vh-200px)] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-xl border border-cyan-500/20 shadow-2xl overflow-hidden backdrop-blur-xl">
      {/* Header mejorado con estilo futurista */}
      <div className="bg-gradient-to-r from-cyan-900/50 via-blue-900/50 to-purple-900/50 px-6 py-4 border-b border-cyan-500/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-cyan-500/50">
                {lead?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900" />
            </div>
            
            <div>
              <h2 className="text-xl font-bold text-white">
                {lead?.name}
              </h2>
              <p className="text-sm text-cyan-300">Chat de calificación</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {lead && (
              <ScoreBadge score={lead.score} messages={lead.messages} />
            )}
            
            {/* Toggle Humano/Chatbot */}
            <div className="flex items-center gap-2 bg-gray-800/50 rounded-lg p-1 border border-cyan-500/20">
              <button
                onClick={() => handleToggleAssignment('chatbot')}
                disabled={isToggling || assignedTo === 'chatbot'}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  assignedTo === 'chatbot'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50 cursor-default'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                } ${isToggling ? 'opacity-50 cursor-not-allowed' : ''}`}
                title={assignedTo === 'chatbot' ? 'Ya asignado a Chatbot' : 'Asignar a Chatbot'}
              >
                {isToggling && assignedTo !== 'chatbot' ? '⏳' : '🤖'} Bot
              </button>
              <button
                onClick={() => handleToggleAssignment('human')}
                disabled={isToggling || assignedTo === 'human'}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  assignedTo === 'human'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50 cursor-default'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                } ${isToggling ? 'opacity-50 cursor-not-allowed' : ''}`}
                title={assignedTo === 'human' ? 'Ya asignado a Humano' : 'Asignar a Humano'}
              >
                {isToggling && assignedTo !== 'human' ? '⏳' : '👤'} Humano
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Indicador de modo activo */}
      {assignedTo === 'human' && (
        <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 px-6 py-2 border-b border-purple-500/20">
          <div className="flex items-center gap-2 text-sm text-purple-300">
            <span>👤</span>
            <span>Modo humano activo - Las respuestas serán gestionadas por un agente</span>
          </div>
        </div>
      )}
      
      {/* Panel de transferencia */}
      <div className="px-6 py-4 border-b border-cyan-500/20">
        <TransferPanel 
          lead={lead} 
          onTransfer={(updatedLead) => {
            setLead(updatedLead);
            setAssignedTo(updatedLead.assignedTo);
          }}
        />
      </div>
      
      {/* Área de mensajes estilo WhatsApp */}
      <div className="flex-1 overflow-y-auto px-4 py-6 bg-[#ece5dd]">
        {messages.length === 0 ? (
          <div className="text-center text-gray-600 mt-8">
            <div className="text-6xl mb-4">💬</div>
            <p className="text-lg mb-2">No hay mensajes aún</p>
            <p className="text-sm text-gray-500">¡Comienza la conversación!</p>
          </div>
        ) : (
          messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input de mensaje estilo WhatsApp */}
      <div className="bg-[#f0f0f0] border-t border-gray-300 px-4 py-3">
        <form onSubmit={handleSendMessage} className="flex gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={assignedTo === 'human' ? "Escribe un mensaje como agente..." : "Escribe un mensaje..."}
              className="w-full px-4 py-2 bg-white border border-gray-300 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
              disabled={isLoading}
            />
            {assignedTo === 'chatbot' && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <span className="text-xs text-gray-500">🤖</span>
              </div>
            )}
          </div>
          <button
            type="submit"
            disabled={isLoading || !inputMessage.trim()}
            className="px-6 py-2 bg-[#25d366] text-white rounded-full hover:bg-[#20ba5a] disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 font-medium shadow-md"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin">⏳</span>
                <span>Enviando...</span>
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <span>📤</span>
                <span>Enviar</span>
              </span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
