import { NextResponse } from 'next/server';

export async function GET() {
    return NextResponse.json({
        azureKey: process.env.AZURE_SPEECH_KEY,
        azureRegion: process.env.AZURE_SPEECH_REGION || 'eastus'
    });
}
