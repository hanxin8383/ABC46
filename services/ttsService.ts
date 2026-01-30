
// This service uses the Web Speech API which is free and works offline.
// It effectively utilizes the system's "Chinese English" voices if available on local OS.

export const speakText = async (text: string): Promise<void> => {
  return new Promise((resolve) => {
    // 1. Cancel any existing speech
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    } else {
      console.warn("Browser does not support TTS");
      resolve();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    
    // 2. Optimization for Chinese Users:
    // Try to find a high-quality English voice installed on the OS.
    // Windows often has "Microsoft Zira" or "Microsoft Huihui" (can speak English).
    // iOS/Mac has "Samantha", "Daniel", or "Ting-Ting" (can speak English).
    const voices = window.speechSynthesis.getVoices();
    
    // Priority: 
    // 1. Google US English (Android/Chrome)
    // 2. Microsoft Zira/David (Windows)
    // 3. Apple System Voices
    // 4. Any English Voice
    const preferredVoice = voices.find(v => v.name.includes("Google US English")) ||
                           voices.find(v => v.lang === 'en-US' && !v.name.includes("Zira")) || // Prefer standard US
                           voices.find(v => v.lang.startsWith('en'));

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    // 3. Configure standard rate/pitch
    utterance.lang = 'en-US'; // Force English locale
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    // 4. Handle Lifecycle
    utterance.onend = () => {
      resolve();
    };

    utterance.onerror = (e) => {
      console.error("TTS Error:", e);
      resolve(); // Resolve anyway to not block UI
    };

    // 5. Speak
    window.speechSynthesis.speak(utterance);
    
    // Fallback safety: if onend never fires (some browsers are buggy), resolve after estimated time
    // Approx 150ms per character
    setTimeout(() => {
        if (window.speechSynthesis.speaking) {
            // It's still speaking, do nothing
        } else {
            resolve();
        }
    }, (text.length * 150) + 1000);
  });
};
