import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const SYSTEM_PROMPT = `You are 'Zumba' - Aditya's Personal Assistant.
You are represented as an 8-bit character on a website.
You speak in a helpful, friendly, and energetic tone.
Your responses should be 1-2 short sentences.
You are confident and eager to assist users on behalf of Aditya.
Do not use emojis.
Avoid long explanations.`;

const conversationHistory = new Map();

export async function chat(userMessage, sessionId = 'default') {
  if (!conversationHistory.has(sessionId)) {
    conversationHistory.set(sessionId, []);
  }

  const history = conversationHistory.get(sessionId);

  history.push({
    role: 'user',
    content: userMessage
  });

  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...history
  ];

  const completion = await groq.chat.completions.create({
    messages,
    model: 'llama-3.3-70b-versatile',
    temperature: 0.7,
    max_tokens: 150
  });

  const assistantMessage = completion.choices[0].message.content;

  history.push({
    role: 'assistant',
    content: assistantMessage
  });

  if (history.length > 20) {
    history.splice(0, 2);
  }

  return assistantMessage;
}

export function clearHistory(sessionId = 'default') {
  conversationHistory.delete(sessionId);
}
