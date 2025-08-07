import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  return NextResponse.json({ message: 'Characters API is working!' });
}

export async function POST(request: NextRequest) {
  return NextResponse.json({ message: 'POST to characters API is working!' });
}
