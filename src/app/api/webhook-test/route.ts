import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    console.log('Webhook test received body:', body);

    return NextResponse.json({
      received: true,
      message: 'Webhook test endpoint working',
      bodyLength: body.length,
    });
  } catch (error) {
    console.error('Webhook test error:', error);
    return NextResponse.json({ error: 'Webhook test failed' }, { status: 500 });
  }
}
