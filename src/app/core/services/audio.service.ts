import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AudioService {
  speak(text: string, lang: string = 'pt-BR') {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    const langMap: Record<string, string> = {
      'pt': 'pt-BR',
      'en': 'en-US',
      'ja': 'ja-JP',
      'fr': 'fr-FR'
    };

    utterance.lang = langMap[lang] || lang;
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }
}
