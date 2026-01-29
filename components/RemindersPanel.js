'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { generateFollowUpMessage } from '@/lib/businessRules';

/**
 * Panel de recordatorios para agentes de ventas
 */
export default function RemindersPanel({ reminders = [], onSendMessage }) {
  const [expandedReminder, setExpandedReminder] = useState(null);
  
  if (!reminders || reminders.length === 0) {
    return (
      <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 rounded-xl border border-cyan-500/20 p-6 backdrop-blur-xl">
        <div className="text-center text-gray-400">
          <div className="text-4xl mb-2">✅</div>
          <p className="text-sm">Todos los leads están al día</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 rounded-xl border border-cyan-500/20 backdrop-blur-xl shadow-2xl overflow-hidden">
      <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 px-4 lg:px-6 py-3 lg:py-4 border-b border-purple-500/20">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 lg:gap-3 flex-1 min-w-0">
            <div className="text-xl lg:text-2xl flex-shrink-0">🔔</div>
            <div className="min-w-0">
              <h3 className="text-base lg:text-lg font-bold text-white">Recordatorios para Agentes</h3>
              <p className="text-xs text-purple-300 truncate">{reminders.length} lead{reminders.length > 1 ? 's' : ''} necesita{reminders.length === 1 ? '' : 'n'} atención</p>
            </div>
          </div>
          <div className="px-2 lg:px-3 py-1 bg-red-500/20 rounded-full border border-red-500/30 flex-shrink-0">
            <span className="text-red-300 text-xs font-bold">{reminders.length}</span>
          </div>
        </div>
      </div>
      
      <div className="divide-y divide-cyan-500/10 max-h-64 lg:max-h-96 overflow-y-auto">
        {reminders.map((reminder) => {
          const isExpanded = expandedReminder === reminder.leadId;
          const suggestedMessage = generateFollowUpMessage(
            { name: reminder.leadName },
            reminder.daysSinceLastMessage
          );
          
          return (
            <div
              key={reminder.leadId}
              className={`p-3 lg:p-4 hover:bg-gradient-to-r hover:from-purple-900/20 hover:to-pink-900/20 transition-all duration-300 active:bg-purple-900/30 ${
                reminder.priority === 'high' ? 'border-l-4 border-red-500' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3 lg:gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Link
                      href={`/lead/${reminder.leadId}`}
                      className="font-semibold text-white hover:text-cyan-300 transition-colors"
                    >
                      {reminder.leadName}
                    </Link>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      reminder.priority === 'high' 
                        ? 'bg-red-500/20 text-red-300 border border-red-500/30' 
                        : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                    }`}>
                      {reminder.priority === 'high' ? '🔴 Alta' : '🟡 Media'}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-xs bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      Score: {reminder.score}%
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-300 mb-2">{reminder.reason}</p>
                  
                  {reminder.lastMessage && (
                    <p className="text-xs text-gray-500 italic mb-2">
                      "{reminder.lastMessage}"
                    </p>
                  )}
                  
                  {isExpanded && (
                    <div className="mt-3 p-3 bg-gray-800/50 rounded-lg border border-cyan-500/20">
                      <p className="text-xs text-cyan-300 mb-2 font-medium">Mensaje sugerido:</p>
                      <p className="text-sm text-gray-300 mb-3">{suggestedMessage}</p>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <button
                          onClick={() => {
                            if (onSendMessage) {
                              onSendMessage(reminder.leadId, suggestedMessage);
                            }
                          }}
                          className="px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs rounded-lg hover:from-cyan-400 hover:to-blue-400 transition-all active:scale-95"
                        >
                          Enviar Mensaje
                        </button>
                        <Link
                          href={`/lead/${reminder.leadId}`}
                          className="px-3 py-1.5 bg-gray-700/50 text-white text-xs rounded-lg hover:bg-gray-700 transition-all border border-gray-600 active:scale-95 text-center"
                        >
                          Ver Chat
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => setExpandedReminder(isExpanded ? null : reminder.leadId)}
                  className="text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  {isExpanded ? '▲' : '▼'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
