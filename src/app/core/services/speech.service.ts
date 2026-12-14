import { Injectable, inject } from '@angular/core';
import { SupportedLanguage } from '../models/bible.model';
import { AppStateService } from './app-state.service';

@Injectable({
  providedIn: 'root'
})
export class SpeechService {
  private appState = inject(AppStateService);

  speak(text: string, lang: SupportedLanguage, customRate?: number): void {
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
    const rate = customRate || this.appState.playbackSpeed() || 1.0;
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  }
}
