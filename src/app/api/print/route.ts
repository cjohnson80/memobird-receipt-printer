import { NextRequest, NextResponse } from 'next/server';
import { MemobirdClient } from 'memobirdsdk';

export async function POST(req: NextRequest) {
  try {
    const { ak, deviceId, userId, message } = await req.json();

    if (!ak || !deviceId || !userId || !message) {
      return NextResponse.json(
        { error: 'Missing required fields: ak, deviceId, userId, and message are all required.' },
        { status: 400 }
      );
    }

    const client = new MemobirdClient({
      ak: ak,
    });

    // The SDK requires userId to be a number
    const numericUserId = parseInt(userId, 10);
    
    if (isNaN(numericUserId)) {
      return NextResponse.json(
        { error: 'User ID must be a number.' },
        { status: 400 }
      );
    }

    await client.printText(message, deviceId, numericUserId);

    return NextResponse.json({ success: true, message: 'Print job sent to Memobird' });
  } catch (error: any) {
    console.error('Memobird Print Error:', error);
    return NextResponse.json(
      { error: error.message || 'An error occurred while printing' },
      { status: 500 }
    );
  }
}
