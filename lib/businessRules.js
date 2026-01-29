/**
 * Sistema de reglas de negocio para gestión automática de leads
 */

/**
 * Calcula los días desde el último mensaje
 */
export function getDaysSinceLastMessage(lead) {
  if (!lead.messages || lead.messages.length === 0) {
    return null; // Sin mensajes aún
  }
  
  const lastMessage = lead.messages[lead.messages.length - 1];
  const lastMessageDate = new Date(lastMessage.timestamp);
  const now = new Date();
  const diffTime = Math.abs(now - lastMessageDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays;
}

/**
 * Verifica si un lead necesita seguimiento según reglas de negocio
 * @param {Object} lead - Objeto lead
 * @param {Object} rules - Reglas de negocio { daysWithoutResponse: number }
 * @returns {Object} - { needsFollowUp: boolean, reason: string, daysSinceLastMessage: number }
 */
export function checkFollowUpNeeded(lead, rules = { daysWithoutResponse: 3 }) {
  const daysSince = getDaysSinceLastMessage(lead);
  
  if (daysSince === null) {
    // Lead sin mensajes - podría necesitar primer contacto
    return {
      needsFollowUp: true,
      reason: 'Sin mensajes iniciales',
      daysSinceLastMessage: null,
      priority: 'medium'
    };
  }
  
  if (daysSince >= rules.daysWithoutResponse) {
    return {
      needsFollowUp: true,
      reason: `Sin respuesta por ${daysSince} días`,
      daysSinceLastMessage: daysSince,
      priority: daysSince >= 7 ? 'high' : 'medium'
    };
  }
  
  return {
    needsFollowUp: false,
    reason: null,
    daysSinceLastMessage: daysSince,
    priority: null
  };
}

/**
 * Genera recordatorios para agentes de ventas
 * @param {Array} leads - Array de leads
 * @param {Object} rules - Reglas de negocio
 * @returns {Array} - Array de recordatorios
 */
export function generateAgentReminders(leads, rules = { daysWithoutResponse: 3 }) {
  const reminders = [];
  
  leads.forEach(lead => {
    const followUp = checkFollowUpNeeded(lead, rules);
    
    if (followUp.needsFollowUp) {
      reminders.push({
        leadId: lead.id,
        leadName: lead.name,
        score: lead.score,
        status: lead.status,
        reason: followUp.reason,
        daysSinceLastMessage: followUp.daysSinceLastMessage,
        priority: followUp.priority,
        lastMessage: lead.lastMessage || 'Sin mensajes'
      });
    }
  });
  
  // Ordenar por prioridad y score
  reminders.sort((a, b) => {
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }
    return b.score - a.score; // Mayor score primero
  });
  
  return reminders;
}

/**
 * Genera mensaje automático para seguimiento
 * @param {Object} lead - Objeto lead
 * @param {number} daysSince - Días desde último mensaje
 * @returns {string} - Mensaje sugerido
 */
export function generateFollowUpMessage(lead, daysSince) {
  if (daysSince === null) {
    return `Hola ${lead.name}, me gustaría saber más sobre tu proyecto. ¿En qué puedo ayudarte hoy?`;
  }
  
  if (daysSince >= 7) {
    return `Hola ${lead.name}, hace ${daysSince} días que no tenemos contacto. ¿Hay algo en lo que pueda ayudarte?`;
  }
  
  return `Hola ${lead.name}, quería seguir en contacto contigo sobre tu proyecto. ¿Tienes alguna pregunta?`;
}
