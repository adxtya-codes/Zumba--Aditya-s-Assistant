import * as sdk from 'microsoft-cognitiveservices-speech-sdk';

export async function textToSpeech(text) {
    const speechConfig = sdk.SpeechConfig.fromSubscription(
        process.env.AZURE_SPEECH_KEY,
        process.env.AZURE_SPEECH_REGION
    );

    speechConfig.speechSynthesisVoiceName = 'en-US-GuyNeural';
    speechConfig.speechSynthesisOutputFormat = sdk.SpeechSynthesisOutputFormat.Audio16Khz32KBitRateMonoMp3;

    const synthesizer = new sdk.SpeechSynthesizer(speechConfig, null);

    return new Promise((resolve, reject) => {
        synthesizer.speakTextAsync(
            text,
            result => {
                if (result.reason === sdk.ResultReason.SynthesizingAudioCompleted) {
                    const audioData = result.audioData;
                    synthesizer.close();
                    resolve(Buffer.from(audioData));
                } else {
                    synthesizer.close();
                    reject(new Error(`Speech synthesis failed: ${result.errorDetails}`));
                }
            },
            error => {
                synthesizer.close();
                reject(error);
            }
        );
    });
}
