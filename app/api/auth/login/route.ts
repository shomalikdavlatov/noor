import { NextRequest, NextResponse } from 'next/server';
import { queryOne } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Find user by email
    const user = queryOne<{
      id: number;
      name: string;
      email: string;
      password: string | null;
      role: string;
      grade: number;
      school: string;
      disability_status: string;
      control_preference: string;
      voice_enabled: number;
      subtitles_enabled: number;
      high_contrast: number;
    }>('SELECT * FROM users WHERE email = ?', [email]);

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // For now, simple password comparison (in production, use bcrypt)
    // If user has no password set, they need to register first
    if (user.password !== password) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Return user data (excluding password)
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        grade: user.grade,
        school: user.school,
        disabilityStatus: user.disability_status,
        controlPreference: user.control_preference,
        voiceEnabled: user.voice_enabled === 1,
        subtitlesEnabled: user.subtitles_enabled === 1,
        highContrast: user.high_contrast === 1,
      },
      message: 'Login successful',
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: 'Login failed' },
      { status: 500 }
    );
  }
}
