// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';   // ← This is the important line

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
    }

    if (message.length < 10) {
      return NextResponse.json({ error: 'Message is too short' }, { status: 400 });
    }

    // Get IP on Cloudflare
    const ip = 
      request.headers.get('CF-Connecting-IP') ||
      request.headers.get('x-forwarded-for')?.split(',')[0] ||
      'unknown';

    console.log(`📩 New contact from: ${name} (${email}) | IP: ${ip}`);

    // TODO: Connect to Resend later

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your message has been sent.'
    });

  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}