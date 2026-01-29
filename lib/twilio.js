/**
 * Stub de integración con Twilio para WhatsApp
 * 
 * Para implementar:
 * 1. Instalar: npm install twilio
 * 2. Configurar variables de entorno:
 *    - TWILIO_ACCOUNT_SID
 *    - TWILIO_AUTH_TOKEN
 *    - TWILIO_WHATSAPP_NUMBER (formato: whatsapp:+14155238886)
 * 3. Implementar la función sendWhatsAppMessage
 */

/**
 * Envía un mensaje de WhatsApp usando Twilio
 * @param {string} to - Número de destino (formato: whatsapp:+1234567890)
 * @param {string} message - Mensaje a enviar
 * @returns {Promise<Object>} - Resultado del envío
 */
export async function sendWhatsAppMessage(to, message) {
  // Stub: integración futura con Twilio
  console.log(`[STUB] Enviando WhatsApp a ${to}: ${message}`);
  
  // Ejemplo de implementación real:
  /*
  const twilio = require('twilio');
  const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
  );
  
  try {
    const result = await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: to,
      body: message
    });
    
    return {
      success: true,
      sid: result.sid,
      status: result.status
    };
  } catch (error) {
    console.error('Error sending WhatsApp message:', error);
    return {
      success: false,
      error: error.message
    };
  }
  */
  
  return {
    success: true,
    message: 'Stub implementation - Twilio not configured'
  };
}

/**
 * Recibe un mensaje de WhatsApp desde Twilio webhook
 * @param {Object} webhookData - Datos del webhook de Twilio
 * @returns {Object} - Datos procesados del mensaje
 */
export function processTwilioWebhook(webhookData) {
  // Stub: procesamiento de webhook de Twilio
  console.log('[STUB] Procesando webhook de Twilio:', webhookData);
  
  return {
    from: webhookData.From?.replace('whatsapp:', '') || '',
    to: webhookData.To?.replace('whatsapp:', '') || '',
    message: webhookData.Body || '',
    timestamp: webhookData.DateCreated || new Date().toISOString()
  };
}
