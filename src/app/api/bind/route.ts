import { NextRequest, NextResponse } from 'next/server';
import { MemobirdClient } from 'memobirdsdk';

export async function POST(req: NextRequest) {
  try {
    const { ak, deviceId } = await req.json();

    if (!ak || !deviceId) {
      return NextResponse.json(
        { error: 'Missing AK or Device ID' },
        { status: 400 }
      );
    }

    const client = new MemobirdClient({ ak });
    
    // We use a generic 'web-user' identifier for the binding
    const bindResult = await client.bindUser(deviceId, 'web-user-' + Date.now());

    if (bindResult.showapi_res_code !== 0) {
       return NextResponse.json(
         { error: bindResult.showapi_res_error || 'Binding failed' },
         { status: 400 }
       );
    }

    return NextResponse.json({ 
      success: true, 
      userId: bindResult.showapi_userid 
    });
  } catch (error: any) {
    console.error('Memobird Bind Error:', error);
    return NextResponse.json(
      { error: error.message || 'An error occurred while binding' },
      { status: 500 }
    );
  }
}
