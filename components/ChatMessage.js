/**
 * Componente de mensaje individual del chat estilo WhatsApp
 * Mensajes del lead (user) = izquierda gris
 * Mensajes nuestros (bot/human) = derecha verde
 */
export default function ChatMessage({ message }) {
  // Si es 'user' = mensaje del lead (izquierda gris)
  // Si es 'bot' o 'human' = nuestro mensaje (derecha verde)
  const isFromLead = message.from === 'user';
  const isFromUs = message.from === 'bot' || message.from === 'human';
  
  return (
    <div
      className={`flex mb-2 ${isFromUs ? 'justify-end' : 'justify-start'} animate-fade-in`}
    >
      <div
        className={`max-w-xs lg:max-w-md px-3 py-2 rounded-lg ${
          isFromUs
            ? 'bg-[#dcf8c6] text-gray-900 rounded-tr-none shadow-sm' // Verde WhatsApp (nuestros mensajes)
            : 'bg-white text-gray-900 rounded-tl-none shadow-sm' // Gris/blanco (mensajes del lead)
        }`}
      >
        <p className="text-sm whitespace-pre-wrap break-words leading-relaxed">
          {message.text}
        </p>
        <div className="flex items-center justify-end gap-1 mt-1">
          <p className="text-[10px] text-gray-500">
            {new Date(message.timestamp).toLocaleTimeString('es-ES', {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
          {isFromUs && (
            <span className="text-[10px] text-gray-500">✓✓</span>
          )}
        </div>
      </div>
    </div>
  );
}
