// Text to speech helper using Web Speech API

export function speakKorean(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel(); // stop any ongoing speech
    const cleanText = text
      .replace(/[\[\]\(\)\{\}]/g, ' ')
      .replace(/[\*\#\~]/g, ' ')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'ko-KR';
    utterance.rate = 0.9; // Slightly slower, friendly rate for 2nd graders
    utterance.pitch = 1.1; // Friendly tone

    const voices = window.speechSynthesis.getVoices();
    const koVoice = voices.find(v => v.lang.startsWith('ko'));
    if (koVoice) {
      utterance.voice = koVoice;
    }

    window.speechSynthesis.speak(utterance);
  } catch (e) {
    // ignore
  }
}

export function stopSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
