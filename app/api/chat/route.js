import { getLeadById, addMessageToLead, updateLead } from '@/lib/data';
import { generateBotResponse } from '@/lib/chatBot';
import { recalculateLeadScore } from '@/lib/score';
import { NextResponse } from 'next/server';

/**
 * POST /api/chat
 * Envía un mensaje y recibe respuesta del bot
 * Actualiza el scoring del lead
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { leadId, message } = body;
    
    if (!leadId || !message) {
      return NextResponse.json(
        { error: 'leadId and message are required' },
        { status: 400 }
      );
    }
    
    // Obtener el lead actual
    const lead = getLeadById(leadId);
    if (!lead) {
      return NextResponse.json(
        { error: 'Lead not found' },
        { status: 404 }
      );
    }
    
    // Agregar mensaje del usuario
    const updatedLead = addMessageToLead(leadId, {
      from: 'user',
      text: message
    });
    
    // Generar respuesta del bot
    const conversationHistory = updatedLead.messages || [];
    const botResponse = generateBotResponse(message, conversationHistory);
    
    // Agregar respuesta del bot
    const finalLead = addMessageToLead(leadId, {
      from: 'bot',
      text: botResponse
    });
    
    // Recalcular score
    const leadWithNewScore = recalculateLeadScore(finalLead);
    updateLead(leadId, {
      score: leadWithNewScore.score,
      status: leadWithNewScore.status
    });
    
    // Devolver el lead actualizado con todos los mensajes
    const updatedLeadFinal = getLeadById(leadId);
    
    return NextResponse.json({
      success: true,
      lead: updatedLeadFinal,
      messages: updatedLeadFinal.messages
    });
  } catch (error) {
    console.error('Error in chat API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
