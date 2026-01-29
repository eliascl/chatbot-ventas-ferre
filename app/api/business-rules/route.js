import { getLeads } from '@/lib/data';
import { generateAgentReminders, checkFollowUpNeeded } from '@/lib/businessRules';
import { NextResponse } from 'next/server';

/**
 * GET /api/business-rules
 * Obtiene recordatorios y reglas de negocio aplicadas
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const daysWithoutResponse = parseInt(searchParams.get('daysWithoutResponse') || '3');
    
    const leads = getLeads();
    const reminders = generateAgentReminders(leads, { daysWithoutResponse });
    
    // Contar leads que necesitan seguimiento
    const needsFollowUp = leads.filter(lead => {
      const check = checkFollowUpNeeded(lead, { daysWithoutResponse });
      return check.needsFollowUp;
    }).length;
    
    return NextResponse.json({
      success: true,
      reminders,
      stats: {
        totalLeads: leads.length,
        needsFollowUp,
        remindersCount: reminders.length
      },
      rules: {
        daysWithoutResponse
      }
    });
  } catch (error) {
    console.error('Error in business rules API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
