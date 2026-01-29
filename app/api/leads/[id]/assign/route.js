import { getLeadById, updateLead } from '@/lib/data';
import { NextResponse } from 'next/server';

/**
 * POST /api/leads/[id]/assign
 * Asigna un lead a humano o chatbot
 */
export async function POST(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { assignedTo } = body; // 'human' o 'chatbot'
    
    if (!assignedTo || !['human', 'chatbot'].includes(assignedTo)) {
      return NextResponse.json(
        { error: 'assignedTo must be "human" or "chatbot"' },
        { status: 400 }
      );
    }
    
    const lead = getLeadById(id);
    if (!lead) {
      return NextResponse.json(
        { error: 'Lead not found' },
        { status: 404 }
      );
    }
    
    updateLead(id, {
      assignedTo,
      assignedAt: new Date().toISOString()
    });
    
    const updatedLead = getLeadById(id);
    
    return NextResponse.json({
      success: true,
      lead: updatedLead
    });
  } catch (error) {
    console.error('Error assigning lead:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
