import { NextResponse } from 'next/server';
import { sendMessage } from '@/lib/db';
import { sendContactEmail } from '@/lib/resend';

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    // 1. Save to Supabase (or local fallback)
    const dbSaved = await sendMessage(name, email, subject, message);

    // 2. Send email notification via Resend (or log locally)
    const emailResult = await sendContactEmail({ name, email, subject, message });

    return NextResponse.json({
      success: true,
      dbSaved,
      emailSent: emailResult.success,
      mocked: emailResult.mocked || !dbSaved
    });
  } catch (error: any) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
