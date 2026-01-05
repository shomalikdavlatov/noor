import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId') || '2';
    
    // Fetch assignments with submission status
    const assignments = query(`
      SELECT 
        a.id,
        a.title,
        a.description,
        a.due_date,
        a.max_score,
        l.title as lesson_title,
        c.subject_name as subject,
        CASE WHEN s.id IS NOT NULL THEN 1 ELSE 0 END as submitted,
        s.score,
        s.submitted_at
      FROM assignments a
      JOIN lessons l ON a.lesson_id = l.id
      JOIN curriculum c ON l.curriculum_id = c.id
      LEFT JOIN submissions s ON a.id = s.assignment_id AND s.student_id = ?
      ORDER BY a.due_date ASC
    `, [userId]);

    return NextResponse.json({
      success: true,
      assignments,
      count: assignments.length,
    });
  } catch (error) {
    console.error('Error fetching assignments:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch assignments' },
      { status: 500 }
    );
  }
}
