'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';

/**
 * Wrapper para páginas de chat que incluye el sidebar
 */
export default function ChatPageWrapper({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col lg:ml-64">
        {children}
      </div>
    </div>
  );
}
