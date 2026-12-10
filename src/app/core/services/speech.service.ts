import { Injectable } from '@angular/core';
import { SupportedLanguage } from '../models/bible.model';

@Injectable({
  providedIn: 'root'
})
export class SpeechService {
  speak(text: string, lang: SupportedLanguage): void {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const langMap: Record<SupportedLanguage, string> = {
      pt: 'pt-BR',
      en: 'en-US',
      ja: 'ja-JP',
      fr: 'fr-FR'
    };
    utterance.lang = langMap[lang] || 'pt-BR';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }
}