export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(
  text: string,
  options?: {
    rate?: number;
    pitch?: number;
    onStart?: () => void;
    onEnd?: () => void;
  }
): void {
  if (!isSpeechSupported()) {
    options?.onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-GB';
  utterance.rate = options?.rate ?? 0.95;
  utterance.pitch = options?.pitch ?? 1;

  const voices = window.speechSynthesis.getVoices();
  const englishVoice =
    voices.find((v) => v.lang.startsWith('en-GB')) ??
    voices.find((v) => v.lang.startsWith('en-US')) ??
    voices.find((v) => v.lang.startsWith('en'));
  if (englishVoice) {
    utterance.voice = englishVoice;
  }

  utterance.onstart = () => options?.onStart?.();
  utterance.onend = () => options?.onEnd?.();
  utterance.onerror = () => options?.onEnd?.();

  window.speechSynthesis.speak(utterance);
}

export function speakLinesSequentially(
  lines: { speaker: string; text: string }[],
  rate = 0.95,
  onProgress?: (index: number | null) => void
): () => void {
  if (!isSpeechSupported() || lines.length === 0) {
    onProgress?.(null);
    return () => {};
  }

  let cancelled = false;
  window.speechSynthesis.cancel();

  const playNext = (idx: number) => {
    if (cancelled || idx >= lines.length) {
      onProgress?.(null);
      return;
    }
    onProgress?.(idx);
    const utterance = new SpeechSynthesisUtterance(lines[idx].text);
    utterance.lang = idx % 2 === 0 ? 'en-GB' : 'en-US';
    utterance.rate = rate;
    utterance.pitch = idx % 2 === 0 ? 1.0 : 0.96;
    utterance.onend = () => playNext(idx + 1);
    utterance.onerror = () => playNext(idx + 1);
    window.speechSynthesis.speak(utterance);
  };

  playNext(0);

  return () => {
    cancelled = true;
    window.speechSynthesis.cancel();
    onProgress?.(null);
  };
}
