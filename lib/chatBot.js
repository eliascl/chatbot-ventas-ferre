/**
 * Generador de respuestas del bot basado en el contenido del mensaje
 * Simula un comportamiento comercial inteligente
 */

/**
 * Detecta la intención del mensaje del usuario
 */
function detectIntent(text) {
  const lowerText = text.toLowerCase();
  
  // Detectar urgencia
  if (lowerText.includes('urgente') || lowerText.includes('rápido') || 
      lowerText.includes('inmediato') || lowerText.includes('hoy') || 
      lowerText.includes('mañana')) {
    return 'urgency';
  }
  
  // Detectar interés en compra
  if (lowerText.includes('comprar') || lowerText.includes('cotización') || 
      lowerText.includes('presupuesto') || lowerText.includes('precio') ||
      lowerText.includes('costo')) {
    return 'purchase_intent';
  }
  
  // Detectar dudas
  if (lowerText.includes('no sé') || lowerText.includes('duda') || 
      lowerText.includes('pregunta') || lowerText.includes('información')) {
    return 'question';
  }
  
  // Detectar exploración
  if (lowerText.includes('viendo') || lowerText.includes('mirando') || 
      lowerText.includes('opciones') || lowerText.includes('explorar')) {
    return 'exploring';
  }
  
  // Detectar negación
  if (lowerText.includes('no quiero') || lowerText.includes('no me interesa') ||
      lowerText.includes('no puedo') || lowerText.includes('más adelante')) {
    return 'negative';
  }
  
  // Intención general
  return 'general';
}

/**
 * Genera una respuesta del bot basada en el mensaje del usuario
 */
export function generateBotResponse(userMessage, conversationHistory = []) {
  const intent = detectIntent(userMessage);
  
  const responses = {
    urgency: [
      "¡Perfecto! Entiendo que necesitas una solución urgente. ¿Podrías contarme más detalles sobre tu proyecto para darte la mejor opción?",
      "Excelente, me alegra saber que estás listo para avanzar. ¿Qué tipo de equipo necesitas específicamente?",
      "Entiendo la urgencia. Tenemos disponibilidad inmediata. ¿Cuál es el alcance de tu proyecto?"
    ],
    purchase_intent: [
      "¡Excelente! Me da mucho gusto que estés interesado. ¿Qué modelo específico te llama la atención?",
      "Perfecto, tenemos varias opciones disponibles. ¿Podrías contarme sobre el tamaño de tu proyecto?",
      "Genial, puedo ayudarte con eso. ¿Tienes alguna preferencia de marca o características específicas?"
    ],
    question: [
      "Claro, con gusto te ayudo. ¿Qué información específica necesitas?",
      "Por supuesto, estoy aquí para resolver tus dudas. ¿Sobre qué aspecto te gustaría saber más?",
      "Entiendo, es normal tener preguntas. ¿Qué te gustaría conocer sobre nuestros productos?"
    ],
    exploring: [
      "Entiendo, es normal explorar opciones antes de decidir. ¿Te gustaría que te ayude a entender mejor qué modelo se ajusta a tus necesidades?",
      "Perfecto, tenemos una amplia gama de opciones. ¿Hay algún tipo de proyecto específico en mente?",
      "Excelente, es bueno comparar opciones. ¿Qué características son más importantes para ti?"
    ],
    negative: [
      "Entiendo, no hay problema. Si cambias de opinión en el futuro, estaré aquí para ayudarte.",
      "Comprendo, gracias por tu tiempo. Si necesitas algo más adelante, no dudes en contactarnos.",
      "De acuerdo, respeto tu decisión. Si surge alguna necesidad, estaremos disponibles."
    ],
    general: [
      "¡Hola! Me da mucho gusto que te interese nuestros productos. ¿En qué puedo ayudarte hoy?",
      "Perfecto, puedo ayudarte con eso. ¿Podrías contarme más detalles sobre lo que necesitas?",
      "Entendido. ¿Te gustaría que te ayude a encontrar la mejor opción para tu proyecto?"
    ]
  };
  
  // Seleccionar respuesta aleatoria del conjunto correspondiente
  const possibleResponses = responses[intent] || responses.general;
  const randomIndex = Math.floor(Math.random() * possibleResponses.length);
  
  return possibleResponses[randomIndex];
}
