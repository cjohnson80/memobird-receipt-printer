import { NextRequest, NextResponse } from 'next/server';
import iconv from 'iconv-lite';

export async function POST(req: NextRequest) {
  try {
    const { message, printerIp = '192.168.10.1' } = await req.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // 1. Encode text to GBK (Required for Memobird)
    const gbkBuffer = iconv.encode(message + '\n\n\n', 'gbk');

    // 2. Construct the binary payload for the Memobird local protocol
    // Based on openmemobird and general ESC/POS thermal printer logic:
    // We need to wrap the text in a format the printer understands.
    // For local mode, it often expects a simple binary stream or specific command blocks.
    
    // Command: Initialize printer (ESC @)
    const initCmd = Buffer.from([0x1b, 0x40]);
    
    // Command: Print and feed (LF) is handled by the \n in our gbkBuffer
    
    const payload = Buffer.concat([initCmd, gbkBuffer]);

    // 3. Send to the printer's local endpoint
    // The endpoint is /remote_control based on openmemobird analysis
    const printerUrl = `http://${printerIp}/remote_control`;

    console.log(`Sending print job to ${printerUrl}...`);

    const response = await fetch(printerUrl, {
      method: 'POST',
      body: payload,
      headers: {
        'Content-Type': 'application/octet-stream',
      },
      // Short timeout since it's a local network request
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Printer responded with ${response.status}: ${errorText}`);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Local Print Error:', error);
    
    let errorMessage = error.message;
    if (error.name === 'TimeoutError' || error.message.includes('fetch failed')) {
      errorMessage = 'Could not connect to printer. Are you connected to the MEMOBIRD_XXXX Wi-Fi?';
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
