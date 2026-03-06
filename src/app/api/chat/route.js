import { NextResponse } from 'next/server';
import { chat, clearHistory } from '@/lib/groq';
import { textToSpeech } from '@/lib/tts';

export async function POST(req) {
    try {
        const { message, sessionId } = await req.json();

        if (!message) {
            return NextResponse.json({ error: 'Message is required' }, { status: 400 });
        }

        const response = await chat(message, sessionId);
        const audioBuffer = await textToSpeech(response);

        return NextResponse.json({
            text: response,
            audio: audioBuffer.toString('base64')
        });
    } catch (error) {
        console.error('Chat error:', error);
        return NextResponse.json({ error: 'Failed to process request' }, { status: 500 });
    }
}

export async function DELETE(req) {
    try {
        const { sessionId } = await req.json();
        clearHistory(sessionId);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Clear history error:', error);
        return NextResponse.json({ error: 'Failed to clear history' }, { status: 500 });
    }
}
