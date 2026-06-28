import { NextResponse } from 'next/server';
import { runInvestmentAgent } from '@/lib/agent';

export async function POST(request: Request) {
  try {
    const { companyName } = await request.json();
    const apiKey = process.env.GROQ_API_KEY;

    if (!companyName) {
      return NextResponse.json({ error: 'Company name is required' }, { status: 400 });
    }

    if (!apiKey) {
      return NextResponse.json({ error: 'Groq API key is missing from environment variables (GROQ_API_KEY)' }, { status: 500 });
    }

    const result = await runInvestmentAgent(companyName, apiKey);

    return NextResponse.json({ result });
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: error.message || 'An error occurred during research.' },
      { status: 500 }
    );
  }
}
