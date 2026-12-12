import { NextResponse } from 'next/server';
import { renderToBuffer } from '@react-pdf/renderer';
import { createElement } from 'react';
import { ViewReport } from '@/lib/pdf/viewReport';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const title = searchParams.get('title') || 'Dashboard';
    const generatedAt = new Date().toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric',
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const element = createElement(ViewReport, { title, generatedAt }) as any;
    const buffer = await renderToBuffer(element);
    const filename = `PosturePilot-${title.replace(/\s+/g, '-')}-${new Date().toISOString().slice(0, 10)}.pdf`;
    const uint8 = new Uint8Array(buffer);
    return new NextResponse(uint8, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': uint8.byteLength.toString(),
      },
    });
  } catch (err) {
    console.error('[report/view]', err);
    return NextResponse.json({ error: 'Report generation failed' }, { status: 500 });
  }
}
