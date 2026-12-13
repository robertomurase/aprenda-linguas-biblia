import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStateService } from '../../../core/services/app-state.service';
import { SpeechService } from '../../../core/services/speech.service';
import { CONCEPTS, DICTIONARY_PT, DICTIONARY_EN, DICTIONARY_FR, DICTIONARY_JA, VERSES } from '../../../core/data/bible-data';
import { Concept, SupportedLanguage, ConceptTranslation, WordToken } from '../../../core/models/bible.model';

@Component({
  selector: 'app-word-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal-backdrop" *ngIf="appState.activeWordModal()" (click)="closeModal()">
      <div class="modal-card" (click)="$event.stopPropagation()" *ngIf="appState.activeWordModal() as modal">
        
        <!-- Header -->
        <div class="modal-header">
          <div class="modal-title-group">
            <span class="badge-lang" [ngClass]="'lang-' + modal.lang">{{ modal.lang | uppercase }}</span>
            <h3>{{ modal.token.rawWord }}</h3>
          </div>
          <button class="btn-close" (click)="closeModal()">✕</button>
        </div>

        <!-- Body -->
        <div class="modal-body" *ngIf="concept as c">
          
          <div class="analysis-section">
            <div class="section-label">CLASSE GRAMATICAL E MORFOLOGIA</div>
            <div class="analysis-value">{{ getPtGrammar(c) }}</div>
          </div>

          <div class="analysis-section">
            <div class="section-label">SIGNIFICADO E SENTIDO NO VERSÍCULO</div>
            <div class="analysis-value">{{ getPtMeaning(c, modal.lang) }}</div>
          </div>

          <!-- Equivalents Grid -->
          <div class="analysis-section">
            <div class="section-label">EQUIVALENTES PARALELOS NESTE VERSÍCULO</div>
            <div class="equiv-grid">
              
              <div class="equiv-card" (click)="selectLanguage('pt')">
                <span class="badge-lang lang-pt">PT · NVI</span>
                <div class="equiv-word">{{ getTranslation(c, 'pt').word || modal.token.rawWord }}</div>
                <div class="equiv-ipa">{{ getPronunciation(c, 'pt') }}</div>
              </div>

              <div class="equiv-card" (click)="selectLanguage('en')">
                <span class="badge-lang lang-en">EN · NIV</span>
                <div class="equiv-word">{{ getTranslation(c, 'en').word || modal.token.rawWord }}</div>
                <div class="equiv-ipa">{{ getPronunciation(c, 'en') }}</div>
              </div>

              <div class="equiv-card" (click)="selectLanguage('ja')">
                <span class="badge-lang lang-ja">JA · 新改訳</span>
                <div class="equiv-word">{{ getTranslation(c, 'ja').word || (modal.token.furiganaReading || modal.token.rawWord) }}</div>
                <div class="equiv-ipa">{{ getPronunciation(c, 'ja') }}</div>
              </div>

              <div class="equiv-card" (click)="selectLanguage('fr')">
                <span class="badge-lang lang-fr">FR · LSG</span>
                <div class="equiv-word">{{ getTranslation(c, 'fr').word || modal.token.rawWord }}</div>
                <div class="equiv-ipa">{{ getPronunciation(c, 'fr') }}</div>
              </div>

            </div>
          </div>

          <!-- Root & Linguistic Notes -->
          <div class="root-note-box" *ngIf="c.rootNote">
            <div class="root-note-title">RAÍZ BÍBLICA E ETIMOLOGIA (STRONG)</div>
            <div class="root-note-content">{{ c.rootNote }}</div>
          </div>

          <div class="ling-note-box" *ngIf="c.linguisticNote">
            <div class="ling-note-title">NOTA LINGUÍSTICA E GRAMÁTICA</div>
            <div class="ling-note-content">{{ c.linguisticNote }}</div>
          </div>

        </div>

        <!-- Footer -->
        <div class="modal-footer" *ngIf="appState.activeWordModal() as modal">
          <button class="btn-action" (click)="saveWord(modal.token, modal.lang)">
            🔖 Salvar no Vocabulário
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
      max-width: 540px;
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
      color: #2563eb;
      font-weight: 600;
      font-family: monospace;
      margin-top: 0.15rem;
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
    const lang = modal.lang;
    
    // 1. Direct Strong / Concept ID check
    if (token.conceptId && CONCEPTS[token.conceptId]) {
      return CONCEPTS[token.conceptId];
    }

    let clean = token.rawWord.replace(/[.,;:!?()"''«»「」『』\u3001\u3002、。]/g, '').trim();
    let cleanLower = clean.toLowerCase();
    cleanLower = cleanLower.replace(/^(l'|d'|n'|j'|s'|c'|t'|m'|qu'|l’|d’)/i, '').trim();

    if (!clean) {
      clean = token.rawWord.trim() || 'Palavra';
      cleanLower = clean.toLowerCase();
    }

    // 2. Lookup in CONCEPTS catalog by matching word
    for (const cId in CONCEPTS) {
      const c = CONCEPTS[cId];
      if (c.translations) {
        for (const l of ['pt', 'en', 'ja', 'fr'] as SupportedLanguage[]) {
          let w = (c.translations[l]?.word || '').replace(/[.,;:!?()"''«»「」『』\u3001\u3002、。]/g, '').trim().toLowerCase();
          w = w.replace(/^(l'|d'|n'|j'|s'|c'|t'|m'|qu'|l’|d’)/i, '').trim();
          if (w && cleanLower === w) {
            return c;
          }
        }
      }
    }

    // 3. Lookup in DICTIONARIES by Language
    const activeDict = lang === 'ja' ? DICTIONARY_JA : (lang === 'fr' ? DICTIONARY_FR : (lang === 'en' ? DICTIONARY_EN : DICTIONARY_PT));
    let dictEntry = activeDict[clean] || activeDict[cleanLower] || activeDict[token.rawWord];
    
    if (!dictEntry) {
      for (const d of [DICTIONARY_JA, DICTIONARY_FR, DICTIONARY_EN, DICTIONARY_PT]) {
        if (d[clean] || d[cleanLower] || d[token.rawWord]) {
          dictEntry = d[clean] || d[cleanLower] || d[token.rawWord];
          break;
        }
      }
    }

    if (dictEntry) {
      const ptMeaning = dictEntry.meaning_pt || dictEntry.meaning || `Estudo e sentido de '${clean}' no texto.`;
      const ptPos = dictEntry.pos_pt || dictEntry.pos || dictEntry.part_of_speech || 'Vocabulário / Gramática';
      
      return {
        id: token.conceptId || cleanLower || 'dict-token',
        rootNote: dictEntry.rootNote || `Análise léxica do termo '${clean}' no texto bíblico.`,
        linguisticNote: dictEntry.linguisticNote || (dictEntry.reading_kana ? `${clean} (leitura: ${dictEntry.reading_kana})` : `Forma gramatical no idioma ${lang.toUpperCase()}.`),
        translations: {
          pt: {
            word: dictEntry.word_pt || dictEntry.pt || clean,
            partOfSpeech: ptPos,
            meaning: ptMeaning,
            ipa: dictEntry.ipa_pt || dictEntry.ipa || '/pronúncia/'
          },
          en: {
            word: dictEntry.word_en || dictEntry.en || clean,
            partOfSpeech: dictEntry.pos_en || 'Vocabulary / Grammar',
            meaning: dictEntry.meaning_en || ptMeaning,
            ipa: dictEntry.ipa_en || dictEntry.ipa || '/pronunciation/'
          },
          ja: {
            word: dictEntry.word_ja || dictEntry.ja || dictEntry.reading_kana || clean,
            pronunciation: dictEntry.romaji || dictEntry.reading_kana || 'Romaji',
            partOfSpeech: dictEntry.pos_ja || 'Substantivo / Vocabulário',
            meaning: dictEntry.meaning_ja || ptMeaning,
            ipa: dictEntry.reading_kana || ''
          },
          fr: {
            word: dictEntry.word_fr || dictEntry.fr || clean,
            partOfSpeech: dictEntry.pos_fr || 'Vocabulaire / Grammaire',
            meaning: dictEntry.meaning_fr || ptMeaning,
            ipa: dictEntry.ipa_fr || dictEntry.ipa || '/prononciation/'
          }
        }
      };
    }

    // 4. Fallback to Verse Parallel Lookup
    const verseConcept = this.findParallelInVerse(token, lang, clean);
    if (verseConcept) {
      return verseConcept;
    }

    return this.createDynamicConcept(clean || token.rawWord, lang, token);
  }

  getPronunciation(c: Concept, lang: SupportedLanguage): string {
    if (!c || !c.translations) return '—';
    const trans = c.translations[lang];
    if (!trans) return '—';
    
    if (lang === 'ja') {
      const romaji = trans.pronunciation || trans.ipa || '';
      return romaji ? `${romaji}` : 'Hajime';
    }
    
    const ipa = trans.ipa || trans.pronunciation || '';
    if (ipa) {
      return ipa.startsWith('/') ? ipa : `/${ipa}/`;
    }
    
    // Default phonetic representation if IPA is missing
    const word = trans.word || '';
    if (lang === 'pt') return `/${word.toLowerCase()}/`;
    if (lang === 'en') return `/${word.toLowerCase()}/`;
    if (lang === 'fr') return `/${word.toLowerCase()}/`;
    return '—';
  }

  findParallelInVerse(token: WordToken, lang: SupportedLanguage, cleanWord: string): Concept | null {
    for (const verse of VERSES) {
      const tokensInLang = verse.translations[lang]?.tokens;
      if (tokensInLang) {
        const matchingIndex = tokensInLang.findIndex(t => t.rawWord === token.rawWord || t.index === token.index);
        if (matchingIndex !== -1) {
          const ptTok = verse.translations['pt']?.tokens?.[matchingIndex] || verse.translations['pt']?.tokens?.[0];
          const enTok = verse.translations['en']?.tokens?.[matchingIndex] || verse.translations['en']?.tokens?.[0];
          const jaTok = verse.translations['ja']?.tokens?.[matchingIndex] || verse.translations['ja']?.tokens?.[0];
          const frTok = verse.translations['fr']?.tokens?.[matchingIndex] || verse.translations['fr']?.tokens?.[0];

          return {
            id: token.conceptId || cleanWord.toLowerCase() || 'verse-token',
            rootNote: `Exegese Bíblica: Análise do termo '${cleanWord}' em Gênesis 1:${verse.verseNumber}.`,
            linguisticNote: `Equivalências paralelas na tradução do versículo Gênesis 1:${verse.verseNumber}.`,
            translations: {
              pt: { word: ptTok?.rawWord || cleanWord, ipa: `/${cleanWord.toLowerCase()}/`, partOfSpeech: 'Vocabulário / Gramática', meaning: `Termo '${cleanWord}' no texto de Gênesis 1:${verse.verseNumber}.` },
              en: { word: enTok?.rawWord || cleanWord, ipa: `/${(enTok?.rawWord || cleanWord).toLowerCase()}/`, partOfSpeech: 'Vocabulary / Grammar', meaning: `Contextual meaning in Genesis 1:${verse.verseNumber}.` },
              ja: { word: jaTok?.rawWord || cleanWord, pronunciation: jaTok?.romajiReading || 'Romaji', ipa: jaTok?.furiganaReading || '', partOfSpeech: 'Substantivo / Vocabulário', meaning: `'${cleanWord}' no texto de Gênesis 1:${verse.verseNumber}.` },
              fr: { word: frTok?.rawWord || cleanWord, ipa: `/${(frTok?.rawWord || cleanWord).toLowerCase()}/`, partOfSpeech: 'Vocabulaire / Grammaire', meaning: `Sens biblique dans Genèse 1:${verse.verseNumber}.` }
            }
          };
        }
      }
    }
    return null;
  }

  createDynamicConcept(rawWord: string, lang: SupportedLanguage, token?: WordToken): Concept {
    const wordClean = rawWord.replace(/[.,;:!?()"''«»「」『』\u3001\u3002、。]/g, '').trim();
    const displayWord = wordClean || 'Palavra';

    return {
      id: token?.conceptId || wordClean.toLowerCase() || 'vocabu-token',
      rootNote: `Exegese Bíblica: Análise do termo '${displayWord}' no contexto original da passagem.`,
      linguisticNote: token?.furiganaReading ? `${displayWord} (leitura: ${token.furiganaReading})` : `Estudo gramatical de '${displayWord}'.`,
      translations: {
        pt: { word: displayWord, ipa: `/${displayWord.toLowerCase()}/`, partOfSpeech: 'Vocabulário / Gramática', meaning: `Estudo e sentido de '${displayWord}' no texto.` },
        en: { word: displayWord, ipa: `/${displayWord.toLowerCase()}/`, partOfSpeech: 'Vocabulary / Grammar', meaning: `Contextual meaning of '${displayWord}' in the passage.` },
        ja: { word: token?.furiganaReading || displayWord, pronunciation: token?.romajiReading || 'Romaji', ipa: token?.furiganaReading || '', partOfSpeech: 'Substantivo / Vocabulário', meaning: `'${displayWord}' no contexto da passagem.` },
        fr: { word: displayWord, ipa: `/${displayWord.toLowerCase()}/`, partOfSpeech: 'Vocabulaire / Grammaire', meaning: `Sens biblique et grammatical de '${displayWord}'.` }
      }
    };
  }

  getPtGrammar(c: Concept): string {
    if (!c || !c.translations) return 'Vocabulário / Gramática';
    return c.translations['pt']?.partOfSpeech || 'Vocabulário / Gramática';
  }

  getPtMeaning(c: Concept, currentLang: SupportedLanguage): string {
    if (!c || !c.translations) return 'Vocabulário Bíblico Multilíngue';
    return c.translations['pt']?.meaning || c.translations[currentLang]?.meaning || 'Vocabulário Bíblico Multilíngue';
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
