import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStateService } from '../../../core/services/app-state.service';
import { SpeechService } from '../../../core/services/speech.service';
import { CONCEPTS } from '../../../core/data/bible-data';
import { Concept, SupportedLanguage, ConceptTranslation, WordToken } from '../../../core/models/bible.model';

@Component({
  selector: 'app-word-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal-backdrop" *ngIf="appState.activeWordModal() as modal" (click)="closeModal()">
      <div class="modal-card" (click)="$event.stopPropagation()">
        
        <!-- Header -->
        <div class="modal-header">
          <div class="modal-title-group">
            <span class="badge-lang" [ngClass]="'lang-' + modal.lang">{{ modal.lang.toUpperCase() }}</span>
            <h3>{{ modal.token.rawWord }}</h3>
          </div>
          <button class="btn-close" (click)="closeModal()">✕</button>
        </div>

        <!-- Body -->
        <div class="modal-body" *ngIf="concept as c">
          
          <!-- Phonetic & Meaning -->
          <div class="analysis-section">
            <div class="section-label">CLASSE GRAMATICAL E MORFOLOGIA</div>
            <div class="analysis-value">{{ getTranslation(c, modal.lang).partOfSpeech || 'Gramática e Análise Morfológica' }}</div>
          </div>

          <div class="analysis-section">
            <div class="section-label">SIGNIFICADO E SENTIDO NO VERSÍCULO</div>
            <div class="analysis-value">{{ getTranslation(c, modal.lang).meaning || 'Vocabulário Bíblico Multilíngue' }}</div>
          </div>

          <!-- Equivalents Grid -->
          <div class="analysis-section">
            <div class="section-label">EQUIVALENTES PARALELOS NESTE VERSÍCULO</div>
            <div class="equiv-grid">
              
              <div class="equiv-card" (click)="selectLanguage('pt')">
                <span class="badge-lang lang-pt">PT · NVI</span>
                <div class="equiv-word">{{ getTranslation(c, 'pt').word || modal.token.rawWord }}</div>
                <div class="equiv-ipa">{{ getTranslation(c, 'pt').ipa || '' }}</div>
              </div>

              <div class="equiv-card" (click)="selectLanguage('en')">
                <span class="badge-lang lang-en">EN · NIV</span>
                <div class="equiv-word">{{ getTranslation(c, 'en').word || modal.token.rawWord }}</div>
                <div class="equiv-ipa">{{ getTranslation(c, 'en').ipa || '' }}</div>
              </div>

              <div class="equiv-card" (click)="selectLanguage('ja')">
                <span class="badge-lang lang-ja">JA · 新改訳</span>
                <div class="equiv-word">{{ getTranslation(c, 'ja').word || (modal.token.furiganaReading || modal.token.rawWord) }}</div>
                <div class="equiv-ipa">{{ getTranslation(c, 'ja').pronunciation || getTranslation(c, 'ja').ipa || modal.token.romajiReading || '' }}</div>
              </div>

              <div class="equiv-card" (click)="selectLanguage('fr')">
                <span class="badge-lang lang-fr">FR · LSG</span>
                <div class="equiv-word">{{ getTranslation(c, 'fr').word || modal.token.rawWord }}</div>
                <div class="equiv-ipa">{{ getTranslation(c, 'fr').ipa || '' }}</div>
              </div>

            </div>
          </div>

          <!-- Biblical Root Box -->
          <div class="root-note-box" *ngIf="c.rootNote">
            <div class="root-note-title">💡 RAIZ BÍBLICA</div>
            <div class="root-note-content">{{ c.rootNote }}</div>
          </div>

          <!-- Linguistic Note Box -->
          <div class="ling-note-box" *ngIf="c.linguisticNote">
            <div class="ling-note-title">📝 NOTA LINGUÍSTICA</div>
            <div class="ling-note-content">{{ c.linguisticNote }}</div>
          </div>

        </div>

        <!-- Footer Actions -->
        <div class="modal-footer">
          <button class="btn-action" (click)="saveWord(modal.token, modal.lang)">
            💾 Salvar no Vocabulário
          </button>
          <button class="btn-action btn-speak" (click)="speak(modal.token.rawWord, modal.lang)">
            🔊 Ouvir Pronúncia
          </button>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(15, 23, 42, 0.65);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 1rem;
    }
    .modal-card {
      background: #ffffff;
      border-radius: 16px;
      max-width: 520px;
      width: 100%;
      box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      max-height: 90vh;
    }
    .modal-header {
      padding: 1.25rem 1.5rem;
      background: #f8fafc;
      border-bottom: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .modal-title-group {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .modal-title-group h3 {
      margin: 0;
      font-size: 1.35rem;
      color: #0f172a;
      font-weight: 700;
    }
    .btn-close {
      background: none;
      border: none;
      font-size: 1.25rem;
      color: #64748b;
      cursor: pointer;
      padding: 0.25rem 0.5rem;
      border-radius: 6px;
    }
    .btn-close:hover { background: #e2e8f0; }

    .modal-body {
      padding: 1.5rem;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }
    .analysis-section {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }
    .section-label {
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.05em;
      color: #64748b;
    }
    .analysis-value {
      font-size: 0.95rem;
      color: #1e293b;
      line-height: 1.4;
    }
    
    .equiv-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
      margin-top: 0.25rem;
    }
    .equiv-card {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 0.75rem;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .equiv-card:hover {
      border-color: #3b82f6;
      background: #eff6ff;
    }
    .equiv-word {
      font-weight: 700;
      font-size: 1rem;
      color: #0f172a;
      margin-top: 0.35rem;
    }
    .equiv-ipa {
      font-size: 0.8rem;
      color: #64748b;
      font-family: monospace;
    }

    .root-note-box {
      background: #f0fdf4;
      border: 1px solid #bbf7d0;
      border-radius: 10px;
      padding: 1rem;
    }
    .root-note-title {
      font-size: 0.75rem;
      font-weight: 800;
      color: #166534;
      margin-bottom: 0.35rem;
      letter-spacing: 0.05em;
    }
    .root-note-content {
      font-size: 0.88rem;
      color: #14532d;
      line-height: 1.45;
    }

    .ling-note-box {
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      border-radius: 10px;
      padding: 1rem;
    }
    .ling-note-title {
      font-size: 0.75rem;
      font-weight: 800;
      color: #1e40af;
      margin-bottom: 0.35rem;
      letter-spacing: 0.05em;
    }
    .ling-note-content {
      font-size: 0.88rem;
      color: #1e3a8a;
      line-height: 1.45;
    }

    .modal-footer {
      padding: 1rem 1.5rem;
      background: #f8fafc;
      border-top: 1px solid #e2e8f0;
      display: flex;
      gap: 0.75rem;
    }
    .btn-action {
      flex: 1;
      padding: 0.65rem 1rem;
      border-radius: 8px;
      font-size: 0.88rem;
      font-weight: 600;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      color: #334155;
      cursor: pointer;
      transition: background 0.2s;
    }
    .btn-action:hover { background: #f1f5f9; }
    .btn-speak { background: #3c5a6e; color: #ffffff; border: none; }
    .btn-speak:hover { background: #2c4252; }

    .badge-lang {
      font-size: 0.65rem;
      font-weight: 800;
      padding: 0.15rem 0.4rem;
      border-radius: 4px;
      text-transform: uppercase;
    }
    .lang-pt { background: #dcfce7; color: #166534; }
    .lang-en { background: #dbeafe; color: #1e40af; }
    .lang-ja { background: #fef3c7; color: #92400e; }
    .lang-fr { background: #fce7f3; color: #9d174d; }
  `]
})
export class WordModalComponent {
  constructor(
    public appState: AppStateService,
    private speech: SpeechService
  ) {}

  get concept(): Concept {
    const modal = this.appState.activeWordModal();
    if (!modal) return this.createDynamicConcept('', 'pt');
    const token = modal.token;
    
    // 1. Tentar id direto do token
    if (token.conceptId && CONCEPTS[token.conceptId]) {
      return CONCEPTS[token.conceptId];
    }

    // 2. Busca inteligente para vincular partículas ao conceito base (ex: '神は' -> 'god')
    const clean = token.rawWord.replace(/[.,;:!?()""''「」。（）]/g, '').trim();
    for (const cId in CONCEPTS) {
      const c = CONCEPTS[cId];
      for (const l in c.translations) {
        const w = c.translations[l as SupportedLanguage]?.word || '';
        if (w && (clean === w || clean.startsWith(w) || w.startsWith(clean))) {
          return c;
        }
      }
    }

    return this.createDynamicConcept(token.rawWord, modal.lang, token);
  }

  createDynamicConcept(rawWord: string, lang: SupportedLanguage, token?: WordToken): Concept {
    const wordClean = rawWord.replace(/[.,;!?:""''「」。（）]/g, '').trim();
    const isJapanese = /[一-龯㐀-䮿ぁ-んァ-ン]/.test(wordClean);
    
    const ptWord = isJapanese ? 'Palavra em estudo' : wordClean;
    const enWord = isJapanese ? 'Word in context' : wordClean;
    const frWord = isJapanese ? 'Mot étudié' : wordClean;
    const jaWord = token?.furiganaReading || wordClean || '単語';

    return {
      id: token?.conceptId || wordClean.toLowerCase() || 'vocabu-token',
      rootNote: `Exegese Bíblica: Análise textual da palavra '${wordClean}' em seu contexto original.`,
      linguisticNote: token?.furiganaReading ? `${wordClean} (leitura: ${token.furiganaReading})` : `Estudo gramatical de '${wordClean}'.`,
      translations: {
        pt: { word: ptWord, ipa: '', partOfSpeech: 'Vocabulário / Gramática', meaning: `Significado e uso bíblico de '${wordClean}' no texto.` },
        en: { word: enWord, ipa: '', partOfSpeech: 'Vocabulary / Grammar', meaning: `Biblical usage and contextual meaning of '${wordClean}'.` },
        ja: { word: jaWord, pronunciation: token?.romajiReading || '', ipa: '', partOfSpeech: 'Substantivo / Vocabulário', meaning: `'${wordClean}' no contexto da passagem.` },
        fr: { word: frWord, ipa: '', partOfSpeech: 'Vocabulaire / Grammaire', meaning: `Sens biblique et grammatical de '${wordClean}'.` }
      }
    };
  }

  getTranslation(concept: Concept, lang: SupportedLanguage): ConceptTranslation {
    if (!concept || !concept.translations) {
      return { word: '', partOfSpeech: '', meaning: '' };
    }
    return concept.translations[lang] || concept.translations['pt'] || { word: '', partOfSpeech: '', meaning: '' };
  }

  closeModal(): void {
    this.appState.closeWordModal();
  }

  selectLanguage(lang: SupportedLanguage): void {
    const modal = this.appState.activeWordModal();
    if (modal) {
      this.appState.openWordModal(modal.token, lang);
    }
  }

  saveWord(token: any, lang: SupportedLanguage): void {
    this.appState.saveWord(token, lang);
  }

  speak(text: string, lang: SupportedLanguage): void {
    this.speech.speak(text, lang);
  }
}
