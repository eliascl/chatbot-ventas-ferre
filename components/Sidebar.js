'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

/**
 * Sidebar de navegación con estilo futurista
 */
export default function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname();
  
  const menuItems = [
    {
      icon: '📊',
      label: 'Dashboard',
      href: '/dashboard',
      description: 'Vista general de leads'
    },
    {
      icon: '🤖',
      label: 'Reentrenamiento',
      href: '/dashboard/retraining',
      description: 'Entrenar IA con conversaciones'
    },
    {
      icon: '👨‍🏫',
      label: 'Sales Trainer',
      href: '/dashboard/sales-trainer',
      description: 'Entrenar agentes de ventas'
    },
    {
      icon: '⚙️',
      label: 'Reglas de Negocio',
      href: '/dashboard/business-rules',
      description: 'Configurar automatizaciones'
    }
  ];
  
  const isActive = (href) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard';
    }
    return pathname?.startsWith(href);
  };
  
  return (
    <>
      {/* Overlay para móvil */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 border-r border-cyan-500/20 z-50 transform transition-transform duration-300 ease-in-out shadow-2xl ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:w-64 lg:shadow-none`}
      >
        <div className="flex flex-col h-full">
          {/* Header del sidebar */}
          <div className="p-6 border-b border-cyan-500/20">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  🤖 Chatbot Calificador
                </h2>
                <p className="text-xs text-gray-400 mt-1">Leads Ferreteria</p>
              </div>
              <button
                onClick={onClose}
                className="lg:hidden text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
          </div>
          
          {/* Menú de navegación */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-start gap-3 p-3 rounded-lg transition-all duration-200 group ${
                  isActive(item.href)
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30'
                    : 'hover:bg-gray-800/50 border border-transparent'
                }`}
              >
                <span className="text-2xl">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className={`font-medium ${
                    isActive(item.href) ? 'text-cyan-300' : 'text-gray-300 group-hover:text-white'
                  }`}>
                    {item.label}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {item.description}
                  </div>
                </div>
                {isActive(item.href) && (
                  <div className="w-1 h-6 bg-cyan-400 rounded-full" />
                )}
              </Link>
            ))}
          </nav>
          
          {/* Footer del sidebar */}
          <div className="p-4 border-t border-cyan-500/20">
            <div className="text-xs text-gray-500 text-center">
              <p>Chatbot Calificador</p>
              <p className="mt-1">Leads Ferreteria v2.0</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
