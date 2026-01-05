import { NextRequest, NextResponse } from 'next/server';
import { execute } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { job_id, student_id, cover_letter } = body;

    const result = execute(
      `INSERT INTO applications (job_id, student_id, cover_letter, status)
       VALUES (?, ?, ?, 'pending')`,
      [job_id, student_id, cover_letter]
    );

    return NextResponse.json({
      success: true,
      applicationId: result.lastInsertRowid,
      message: 'Application submitted successfully',
    });
  } catch (error) {
    console.error('Application submission error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit application' },
      { status: 500 }
    );
  }
}
