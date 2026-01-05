import { NextRequest, NextResponse } from 'next/server';
import { execute } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      password,
      grade,
      school,
      disabilityStatus,
      controlPreference,
      voiceEnabled,
      subtitlesEnabled,
      highContrast,
    } = body;

    // Insert user into database
    const result = execute(
      `INSERT INTO users (
        name, email, password, role, grade, school, 
        disability_status, control_preference,
        voice_enabled, subtitles_enabled, high_contrast
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        email || null,
        password || null,
        'student',
        grade,
        school,
        disabilityStatus,
        controlPreference,
        voiceEnabled ? 1 : 0,
        subtitlesEnabled ? 1 : 0,
        highContrast ? 1 : 0,
      ]
    );

    return NextResponse.json({
      success: true,
      userId: result.lastInsertRowid,
      message: 'Registration successful',
    });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { success: false, error: 'Registration failed' },
      { status: 500 }
    );
  }
}
