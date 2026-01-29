import { getLeads, getLeadById } from '@/lib/data';
import { NextResponse } from 'next/server';

/**
 * GET /api/leads
 * Obtiene todos los leads
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    // Si hay un ID, devolver solo ese lead
    if (id) {
      const lead = getLeadById(id);
      if (!lead) {
        return NextResponse.json(
          { error: 'Lead not found' },
          { status: 404 }
        );
      }
      return NextResponse.json(lead);
    }
    
    // De lo contrario, devolver todos los leads
    const leads = getLeads();
    return NextResponse.json(leads);
  } catch (error) {
    console.error('Error fetching leads:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
