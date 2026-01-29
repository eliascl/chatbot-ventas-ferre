import Link from 'next/link';
import ChatWindow from '@/components/ChatWindow';
import ChatWindowMobile from '@/components/ChatWindowMobile';
import ChatPageWrapper from '@/components/ChatPageWrapper';
import { getLeadById } from '@/lib/data';

/**
 * Página de chat individual de un lead con sidebar
 */
export default async function LeadChatPage({ params }) {
  const lead = getLeadById(params.id);
  
  if (!lead) {
    return (
      <ChatPageWrapper>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h1 className="text-2xl font-bold text-white mb-4">
              Lead no encontrado
            </h1>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:from-cyan-400 hover:to-blue-400 transition-all"
            >
              ← Volver al dashboard
            </Link>
          </div>
        </div>
      </ChatPageWrapper>
    );
  }
  
  return (
    <ChatPageWrapper>
      {/* Versión móvil - Fullscreen */}
      <div className="lg:hidden flex-1">
        <ChatWindowMobile leadId={lead.id} initialLead={lead} />
      </div>
      
      {/* Versión desktop */}
      <div className="hidden lg:flex flex-1 flex-col">
        <header className="bg-gradient-to-r from-cyan-900/50 via-blue-900/50 to-purple-900/50 border-b border-cyan-500/20 backdrop-blur-xl shadow-2xl">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 px-4 py-2 bg-gray-800/50 text-cyan-300 hover:text-cyan-200 rounded-lg border border-cyan-500/20 hover:border-cyan-500/40 transition-all text-sm font-medium"
              >
                <span>←</span>
                <span>Volver al Dashboard</span>
              </Link>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Chat con {lead.name}
              </h1>
              <div className="w-24"></div>
            </div>
          </div>
        </header>
        
        <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <ChatWindow leadId={lead.id} initialLead={lead} />
        </main>
      </div>
    </ChatPageWrapper>
  );
}
