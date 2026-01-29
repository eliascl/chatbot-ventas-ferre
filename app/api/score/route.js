import { getLeadById, updateLead } from '@/lib/data';
import { recalculateLeadScore } from '@/lib/score';
import { NextResponse } from 'next/server';

/**
 * POST /api/score
 * Recalcula el score de un lead basado en sus mensajes
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { leadId } = body;
    
    if (!leadId) {
      return NextResponse.json(
        { error: 'leadId is required' },
        { status: 400 }
      );
    }
    
    const lead = getLeadById(leadId);
    if (!lead) {
      return NextResponse.json(
        { error: 'Lead not found' },
        { status: 404 }
      );
    }
    
    // Recalcular score
    const leadWithNewScore = recalculateLeadScore(lead);
    updateLead(leadId, {
      score: leadWithNewScore.score,
      status: leadWithNewScore.status
    });
    
    const updatedLead = getLeadById(leadId);
    
    return NextResponse.json({
      success: true,
      lead: updatedLead
    });
  } catch (error) {
    console.error('Error recalculating score:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
