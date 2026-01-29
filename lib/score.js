/**
 * Palabras clave positivas que aumentan el score
 */
const POSITIVE_KEYWORDS = [
  'presupuesto', 'cotización', 'cotizar', 'urgente', 'comprar',
  'comprar', 'necesito', 'quiero', 'interesado', 'interesada',
  'disponible', 'precio', 'costo', 'inmediato', 'rápido',
  'esta semana', 'hoy', 'mañana', 'ahora', 'proyecto',
  'empresa', 'negocio', 'cliente', 'contrato'
];

/**
 * Palabras clave negativas que disminuyen el score
 */
const NEGATIVE_KEYWORDS = [
  'solo viendo', 'solo mirando', 'no sé', 'no estoy seguro',
  'más adelante', 'después', 'quizás', 'tal vez', 'no tengo',
  'no puedo', 'no quiero', 'no me interesa', 'solo curiosidad',
  'información', 'solo información', 'ver opciones'
];

/**
 * Calcula el score de un mensaje basado en palabras clave
 * @param {string} text - Texto del mensaje
 * @returns {number} - Puntos del score (-10 a +10)
 */
function calculateMessageScore(text) {
  if (!text || typeof text !== 'string') {
    return 0;
  }
  
  const lowerText = text.toLowerCase();
  let score = 0;
  
  // Buscar palabras positivas
  POSITIVE_KEYWORDS.forEach(keyword => {
    if (lowerText.includes(keyword.toLowerCase())) {
      score += 10;
    }
  });
  
  // Buscar palabras negativas
  NEGATIVE_KEYWORDS.forEach(keyword => {
    if (lowerText.includes(keyword.toLowerCase())) {
      score -= 10;
    }
  });
  
  return score;
}

/**
 * Calcula el score total de un lead basado en todos sus mensajes
 * @param {Array} messages - Array de mensajes del lead
 * @returns {number} - Score total (5-95)
 */
export function calculateLeadScore(messages = []) {
  // Score base
  let totalScore = 30;
  
  // Calcular score de cada mensaje del usuario
  messages.forEach(message => {
    if (message.from === 'user') {
      totalScore += calculateMessageScore(message.text);
    }
  });
  
  // Limitar entre 5 y 95
  totalScore = Math.max(5, Math.min(95, totalScore));
  
  return totalScore;
}

/**
 * Calcula el nivel de incertidumbre (fog of war) basado en la cantidad de mensajes
 * Menos mensajes = más incertidumbre = más probabilidad potencial
 * @param {Array} messages - Array de mensajes del lead
 * @returns {Object} - { uncertainty: number (0-1), potentialBoost: number }
 */
export function calculateFogOfWar(messages = []) {
  const userMessages = messages.filter(m => m.from === 'user').length;
  
  // Si hay 0-2 mensajes del usuario, hay alta incertidumbre (más potencial)
  // Si hay 3-5 mensajes, incertidumbre media
  // Si hay más de 5 mensajes, incertidumbre baja (ya tenemos contexto)
  
  let uncertainty = 0;
  let potentialBoost = 0;
  
  if (userMessages === 0) {
    uncertainty = 0.9; // 90% de incertidumbre = mucho potencial
    potentialBoost = 25; // Boost significativo
  } else if (userMessages <= 2) {
    uncertainty = 0.7; // 70% de incertidumbre
    potentialBoost = 15;
  } else if (userMessages <= 5) {
    uncertainty = 0.4; // 40% de incertidumbre
    potentialBoost = 8;
  } else {
    uncertainty = 0.1; // 10% de incertidumbre (ya tenemos contexto)
    potentialBoost = 0;
  }
  
  return { uncertainty, potentialBoost };
}

/**
 * Calcula el score con fog of war (probabilidad potencial)
 * @param {Object} lead - Objeto lead con mensajes
 * @returns {Object} - { baseScore, potentialScore, uncertainty, hasFogOfWar }
 */
export function calculateScoreWithFogOfWar(lead) {
  const baseScore = calculateLeadScore(lead.messages || []);
  const { uncertainty, potentialBoost } = calculateFogOfWar(lead.messages || []);
  
  // Score potencial = score base + boost por incertidumbre (pero limitado)
  const potentialScore = Math.min(95, baseScore + potentialBoost);
  
  // Hay fog of war si la incertidumbre es significativa (>0.3)
  const hasFogOfWar = uncertainty > 0.3;
  
  return {
    baseScore,
    potentialScore,
    uncertainty,
    hasFogOfWar,
    messageCount: (lead.messages || []).filter(m => m.from === 'user').length
  };
}

/**
 * Determina el estado del lead basado en el score
 * @param {number} score - Score del lead
 * @returns {string} - Estado: 'A', 'B', o 'C'
 */
export function getStatusFromScore(score) {
  if (score >= 70) return 'A';
  if (score >= 40) return 'B';
  return 'C';
}

/**
 * Obtiene el color del score para la UI
 * @param {number} score - Score del lead
 * @returns {string} - Color: 'red', 'yellow', o 'green'
 */
export function getScoreColor(score) {
  if (score >= 70) return 'green';
  if (score >= 40) return 'yellow';
  return 'red';
}

/**
 * Recalcula y actualiza el score de un lead
 * @param {Object} lead - Objeto lead con mensajes
 * @returns {Object} - Lead actualizado con nuevo score y status
 */
export function recalculateLeadScore(lead) {
  const newScore = calculateLeadScore(lead.messages || []);
  const newStatus = getStatusFromScore(newScore);
  
  return {
    ...lead,
    score: newScore,
    status: newStatus
  };
}
