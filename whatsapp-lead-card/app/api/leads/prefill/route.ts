import { NextRequest, NextResponse } from 'next/server';
import { render } from '../../../../lib/render';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { template = '', selections = {}, phone = '' } = body;
  const text = render(template, selections);
  const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  // TODO: validate quotas, save to Firestore, handle errors
  return NextResponse.json({ waUrl });
}
