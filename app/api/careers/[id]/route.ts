import { NextRequest, NextResponse } from 'next/server';
import { queryOne } from '@/lib/db';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id: careerId } = await context.params;
    
    const career = queryOne(`
      SELECT * FROM careers
      WHERE id = ?
    `, [careerId]);

    if (!career) {
      return NextResponse.json(
        { success: false, error: 'Career not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      career,
    });
  } catch (error) {
    console.error('Error fetching career:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch career' },
      { status: 500 }
    );
  }
}
