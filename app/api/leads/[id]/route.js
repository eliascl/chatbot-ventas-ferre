import { getLeadById } from '@/lib/data';
import { NextResponse } from 'next/server';

/**
 * GET /api/leads/[id]
 * Obtiene un lead específico por ID
 */
export async function GET(request, { params }) {
  try {
    const { id } = params;
    const lead = getLeadById(id);
    
    if (!lead) {
      return NextResponse.json(
        { error: 'Lead not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(lead);
  } catch (error) {
    console.error('Error fetching lead:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
