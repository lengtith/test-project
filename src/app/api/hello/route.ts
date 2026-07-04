import { NextResponse } from 'next/server';

export async function GET() {
  const data = {
    message: "Hello from Next.js server-side API Route!",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    runtime: "Node.js (Next.js)",
    platform: "Google Cloud Run / AI Studio",
    features: [
      "App Router",
      "Dynamic Route Handlers",
      "Server-side execution",
      "No client-side exposure"
    ]
  };

  return NextResponse.json(data);
}
