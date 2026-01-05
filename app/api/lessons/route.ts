import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId');
    
    // Get today's date
    const today = new Date().toISOString().split('T')[0];
    
    // Fetch lessons scheduled for today
    const lessons = query(`
      SELECT 
        l.id,
        l.title,
        l.description,
        l.scheduled_date,
        l.duration_minutes,
        c.subject_name as subject,
        c.grade
      FROM lessons l
      JOIN curriculum c ON l.curriculum_id = c.id
      WHERE date(l.scheduled_date) = date('${today}')
      ORDER BY l.scheduled_date
    `);

    return NextResponse.json({
      success: true,
      lessons,
      count: lessons.length,
    });
  } catch (error) {
    console.error('Error fetching lessons:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch lessons' },
      { status: 500 }
    );
  }
}
