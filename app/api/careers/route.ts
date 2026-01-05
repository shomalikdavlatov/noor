import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    const careers = query(`
      SELECT * FROM careers
      ORDER BY category, title
    `);

    return NextResponse.json({
      success: true,
      careers,
      count: careers.length,
    });
  } catch (error) {
    console.error('Error fetching careers:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch careers' },
      { status: 500 }
    );
  }
}
