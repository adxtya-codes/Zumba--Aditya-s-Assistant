# Zumba - Personal AI Assistant

Zumba is an interactive, voice-enabled personal AI assistant built by Aditya. It features an 8-bit retro aesthetic, real-time voice recognition, and conversational AI responses powered by Groq and Azure Cognitive Services.

## ✨ Features

- **Voice Interaction:** Speak directly to Zumba using your microphone (Hold Space or click the Record button).
- **Real-time AI Responses:** Powered by the Groq SDK for fast, intelligent conversational responses.
- **Text-to-Speech:** Zumba speaks back to you using Microsoft Cognitive Services Speech SDK.
- **Retro Aesthetic:** 8-bit visual style with dynamic character animations that react to your mouse movements and speaking states.
- **Responsive Animations:** The on-screen character animates (using WebM video) when speaking and returns to an idle sprite when quiet.

## 🚀 Technologies Used

- **Framework:** [Next.js](https://nextjs.org/) (React)
- **AI Model / LLM:** [Groq SDK](https://groq.com/)
- **Speech Services:** Microsoft Cognitive Services Speech SDK (Speech-to-Text & Text-to-Speech)
- **Styling:** Custom CSS with a retro, pixel-art gaming theme

## 🛠️ Getting Started

First, install the dependencies:

```bash
npm install
```

### Environment Variables

You will need to configure your environment variables for the APIs. Create a `.env.local` file in the root of the project:

```env
# Groq API Key
GROQ_API_KEY=your_groq_api_key

# Azure Cognitive Services
AZURE_SPEECH_KEY=your_azure_speech_key
AZURE_SPEECH_REGION=your_azure_region
```

### Running the Development Server

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see Zumba in action!

## ⚙️ How it Works

1. **Audio Input:** The user clicks "Hold" or presses the Spacebar to trigger the microphone.
2. **Speech Recognition:** Azure Cognitive Services transcribes the user's speech to text.
3. **AI Processing:** The text is sent to a Next.js API route (`/api/chat`), which interfaces with the Groq API to generate a contextual response.
4. **Speech Synthesis:** The response text is sent back to Azure to generate a text-to-speech audio file.
5. **Playback & Animation:** The audio is sent back to the client and played. The Zumba character animation dynamically switches to a "speaking" video loop while the audio is playing.

## 🔗 Live Site

**[Visit Aditya's Site](https://adxtya.vercel.app/)**
