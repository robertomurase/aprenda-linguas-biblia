import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppStateService } from '../../../../core/services/app-state.service';
import { SpeechService } from '../../../../core/services/speech.service';

import { Verse, WordToken, SupportedLanguage, VerseTranslation } from '../../../../core/models/bible.model';

@Component({
  selector: 'app-reader-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="reader-container">
      
      <!-- TOP CONTROL PANEL (EXACT BAR FROM IMAGE) -->
      <div class="top-control-card">
        <div class="controls-grid">
          
          <!-- SELECTOR 1: LIVRO E CAPÍTULO -->
          <div class="control-item">
            <label class="control-label">LIVRO E CAPÍTULO</label>
            <select [ngModel]="appState.selectedPassageId()" (ngModelChange)="selectPassage($event)" class="select-control">
              <option *ngFor="let p of passages" [value]="p.id">
                {{ p.reference }} — {{ p.title }}
              </option>
            </select>
          </div>

          <!-- SELECTOR 2: IDIOMA DE ESTUDO -->
          <div class="control-item">
            <label class="control-label">IDIOMA DE ESTUDO (CLICÁVEL)</label>
            <select [ngModel]="appState.studyLang()" (ngModelChange)="appState.setStudyLang($event)" class="select-control">
              <option value="pt">Português (PT)</option>
              <option value="en">Inglês (EN)</option>
              <option value="ja">Japonês (JA)</option>
              <option value="fr">Francês (FR)</option>
            </select>
          </div>

          <!-- SELECTOR 3: IDIOMA DE TRADUÇÃO & SWAP -->
          <div class="control-item">
            <div class="label-with-btn">
              <label class="control-label">IDIOMA DE TRADUÇÃO</label>
              <button (click)="appState.swapLanguages()" class="btn-swap-text">⇆ Inverter</button>
            </div>
            <select [ngModel]="appState.transLang()" (ngModelChange)="appState.setTransLang($event)" class="select-control">
              <option value="en">Inglês (English)</option>
              <option value="pt">Português (PT)</option>
              <option value="ja">Japonês (JA)</option>
              <option value="fr">Francês (FR)</option>
            </select>
          </div>

          <!-- SELECTOR 4: MODO DE VISUALIZAÇÃO -->
          <div class="control-item">
            <label class="control-label">MODO DE VISUALIZAÇÃO</label>
            <select [ngModel]="appState.viewMode()" (ngModelChange)="appState.setViewMode($event)" class="select-control">
              <option value="sideBySide">Lado a lado (Bilíngue)</option>
              <option value="stacked">Empilhado (Interlinear)</option>
              <option value="trilingual">Trilíngue (EN · FR · PT)</option>
              <option value="practice">Treino (Ocultar tradução)</option>
            </select>
          </div>

        </div>

        <!-- SEARCH & TOGGLES TOOLBAR -->
        <div class="toolbar-row">
          <div class="search-box">
            <input 
              type="text" 
              [(ngModel)]="searchQuery" 
              placeholder="Buscar palavra ou referência nos 4 idiomas (inclui Romaji)..."
              class="input-search">
          </div>

          <div class="toggles-group">
            <button class="btn-toggle" [class.active]="appState.showRomaji()" (click)="appState.showRomaji.set(!appState.showRomaji())">
              あ ROMAJI
            </button>
            <button class="btn-toggle" [class.active]="appState.showFurigana()" (click)="appState.showFurigana.set(!appState.showFurigana())">
              ふりがな FURIGANA
            </button>
            
            <select [ngModel]="filterMode()" (ngModelChange)="filterMode.set($event)" class="select-filter">
              <option value="all">Todos os versículos</option>
              <option value="unread">Apenas não lidos</option>
              <option value="completed">Apenas concluídos</option>
            </select>
          </div>
        </div>
      </div>

      <!-- PASSAGE BANNER & QUICK ACTIONS -->
      <div class="passage-banner" *ngIf="activePassage as p">
        <div class="banner-header">
          <div class="banner-title-group">
            <h2>{{ p.reference }} — {{ p.title }}</h2>
            <div class="lang-badges">
              <span class="badge-tag tag-study">Estudo: {{ getLangName(appState.studyLang()) }}</span>
              <span class="badge-tag tag-trans" *ngIf="appState.viewMode() !== 'practice'">Tradução: {{ getLangName(appState.transLang()) }}</span>
            </div>
          </div>

          <div class="banner-actions">
            <button class="btn-action-primary" (click)="speakPassage(p)">
              🔊 Ouvir capítulo
            </button>
            <button class="btn-action-secondary" (click)="togglePassageCompleted(p)">
              ✓ Marcar como lido
            </button>
          </div>
        </div>
        <p class="banner-desc">{{ p.description }}</p>
      </div>

      <!-- VERSES RENDERING ACCORDING TO VIEW MODE -->
      <div class="verses-list">
        <div *ngFor="let verse of filteredVerses()" class="verse-card" [class.completed]="appState.isVerseCompleted(verse.id)">
          
          <div class="verse-header">
            <span class="verse-num">Versículo {{ verse.verseNumber }}</span>
            <button class="btn-check" (click)="appState.toggleVerseCompleted(verse.id)">
              {{ appState.isVerseCompleted(verse.id) ? '✓ Concluído' : 'Marcar como Lido' }}
            </button>
          </div>

          <!-- MODE 1: SIDE BY SIDE (BILÍNGUE) -->
          <div *ngIf="appState.viewMode() === 'sideBySide'" class="parallel-grid">
            
            <!-- STUDY LANG -->
            <div class="lang-block">
              <div class="lang-header">
                <span class="badge-lang" [ngClass]="'lang-' + appState.studyLang()">
                  {{ getLangCodeLabel(appState.studyLang()) }}
                </span>
                <button class="btn-speak-sm" (click)="speak(getVerseText(verse, appState.studyLang()), appState.studyLang())">
                  🔊 Ouvir
                </button>
              </div>
              <ng-container *ngTemplateOutlet="verseTokens; context: { verse: verse, lang: appState.studyLang() }"></ng-container>
            </div>

            <!-- TRANSLATION LANG -->
            <div class="lang-block">
              <div class="lang-header">
                <span class="badge-lang" [ngClass]="'lang-' + appState.transLang()">
                  {{ getLangCodeLabel(appState.transLang()) }}
                </span>
                <button class="btn-speak-sm" (click)="speak(getVerseText(verse, appState.transLang()), appState.transLang())">
                  🔊 Ouvir
                </button>
              </div>
              <ng-container *ngTemplateOutlet="verseTokens; context: { verse: verse, lang: appState.transLang() }"></ng-container>
            </div>

          </div>

          <!-- MODE 2: STACKED (INTERLINEAR) -->
          <div *ngIf="appState.viewMode() === 'stacked'" class="stacked-rows">
            <div class="lang-block mb-2">
              <div class="lang-header">
                <span class="badge-lang" [ngClass]="'lang-' + appState.studyLang()">
                  ESTUDO: {{ getLangCodeLabel(appState.studyLang()) }}
                </span>
                <button class="btn-speak-sm" (click)="speak(getVerseText(verse, appState.studyLang()), appState.studyLang())">🔊 Ouvir</button>
              </div>
              <ng-container *ngTemplateOutlet="verseTokens; context: { verse: verse, lang: appState.studyLang() }"></ng-container>
            </div>
            
            <div class="lang-block">
              <div class="lang-header">
                <span class="badge-lang" [ngClass]="'lang-' + appState.transLang()">
                  TRADUÇÃO: {{ getLangCodeLabel(appState.transLang()) }}
                </span>
                <button class="btn-speak-sm" (click)="speak(getVerseText(verse, appState.transLang()), appState.transLang())">🔊 Ouvir</button>
              </div>
              <ng-container *ngTemplateOutlet="verseTokens; context: { verse: verse, lang: appState.transLang() }"></ng-container>
            </div>
          </div>

          <!-- MODE 3: TRILINGUAL (EN · FR · PT) -->
          <div *ngIf="appState.viewMode() === 'trilingual'" class="parallel-grid trilingual-grid">
            <div class="lang-block">
              <div class="lang-header"><span class="badge-lang lang-pt">PT · ARA</span></div>
              <ng-container *ngTemplateOutlet="verseTokens; context: { verse: verse, lang: 'pt' }"></ng-container>
            </div>
            <div class="lang-block">
              <div class="lang-header"><span class="badge-lang lang-en">EN · NIV</span></div>
              <ng-container *ngTemplateOutlet="verseTokens; context: { verse: verse, lang: 'en' }"></ng-container>
            </div>
            <div class="lang-block">
              <div class="lang-header"><span class="badge-lang lang-fr">FR · LSG</span></div>
              <ng-container *ngTemplateOutlet="verseTokens; context: { verse: verse, lang: 'fr' }"></ng-container>
            </div>
          </div>

          <!-- MODE 4: PRACTICE (OCULTAR TRADUÇÃO) -->
          <div *ngIf="appState.viewMode() === 'practice'" class="single-block">
            <div class="lang-block">
              <div class="lang-header">
                <span class="badge-lang" [ngClass]="'lang-' + appState.studyLang()">
                  MODO TREINO: {{ getLangCodeLabel(appState.studyLang()) }}
                </span>
                <button class="btn-speak-sm" (click)="speak(getVerseText(verse, appState.studyLang()), appState.studyLang())">🔊 Ouvir</button>
              </div>
              <ng-container *ngTemplateOutlet="verseTokens; context: { verse: verse, lang: appState.studyLang() }"></ng-container>
            </div>
          </div>

        </div>
      </div>

      <!-- TEMPLATE REUSÁVEL DE RENDERIZAÇÃO DE TOKENS -->
      <ng-template #verseTokens let-verse="verse" let-lang="lang">
        <div class="verse-tokens">
          <ng-container *ngFor="let t of getVerseTokens(verse, lang)">
            
            <!-- JAPANESE WORD BOX WITH FURIGANA AND ROMAJI -->
            <div *ngIf="lang === 'ja'" class="ja-word-box" (click)="onTokenClick(t, lang)">
              <span *ngIf="appState.showFurigana() && t.furiganaReading" class="ja-furigana">
                {{ t.furiganaReading }}
              </span>
              <span class="ja-chars" [class.has-concept]="t.conceptId">{{ t.rawWord }}</span>
              <span *ngIf="appState.showRomaji() && t.romajiReading" class="ja-romaji">
                {{ t.romajiReading }}
              </span>
            </div>

            <!-- OTHER LANGUAGES STANDARD SPAN -->
            <span *ngIf="lang !== 'ja'" 
                  class="token-span" 
                  [class.has-concept]="t.conceptId"
                  (click)="onTokenClick(t, lang)">
              {{ t.rawWord }}
            </span>

          </ng-container>
        </div>
      </ng-template>

    </div>
  `,
  styles: [`
    .reader-container {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .top-control-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      padding: 1.25rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.02);
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .controls-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
    }

    .control-item {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }

    .control-label {
      font-size: 0.68rem;
      font-weight: 800;
      color: #64748b;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }

    .label-with-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .btn-swap-text {
      background: none;
      border: none;
      font-size: 0.72rem;
      font-weight: 800;
      color: #f97316;
      cursor: pointer;
      padding: 0;
    }
    .btn-swap-text:hover { text-decoration: underline; }

    .select-control {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 0.55rem 0.75rem;
      font-size: 0.85rem;
      font-weight: 700;
      color: #1e293b;
      outline: none;
      transition: border-color 0.2s;
    }
    .select-control:focus {
      border-color: #f97316;
      background: #ffffff;
    }

    .toolbar-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.75rem;
      padding-top: 0.75rem;
      border-top: 1px solid #f1f5f9;
    }

    .search-box {
      flex: 1;
      min-width: 240px;
    }

    .input-search {
      width: 100%;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 0.5rem 0.85rem;
      font-size: 0.82rem;
      color: #1e293b;
      outline: none;
    }
    .input-search:focus {
      border-color: #f97316;
      background: #ffffff;
    }

    .toggles-group {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .btn-toggle {
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      padding: 0.4rem 0.75rem;
      border-radius: 8px;
      font-size: 0.75rem;
      font-weight: 700;
      color: #475569;
      cursor: pointer;
    }
    .btn-toggle.active {
      background: #f97316;
      color: #ffffff;
      border-color: #ea580c;
    }

    .select-filter {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      padding: 0.4rem 0.75rem;
      border-radius: 8px;
      font-size: 0.75rem;
      font-weight: 700;
      color: #334155;
    }

    .passage-banner {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      padding: 1.25rem;
    }

    .banner-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 0.5rem;
    }

    .banner-title-group {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }

    .banner-title-group h2 {
      margin: 0;
      font-size: 1.35rem;
      font-weight: 800;
      color: #0f172a;
    }

    .lang-badges {
      display: flex;
      gap: 0.5rem;
    }

    .badge-tag {
      font-size: 0.7rem;
      font-weight: 800;
      padding: 0.2rem 0.6rem;
      border-radius: 6px;
    }
    .tag-study { background: #dcfce7; color: #166534; }
    .tag-trans { background: #dbeafe; color: #1e40af; }

    .banner-actions {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .btn-action-primary {
      background: #f97316;
      color: #ffffff;
      border: none;
      padding: 0.5rem 0.9rem;
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;
    }
    .btn-action-primary:hover { background: #ea580c; }

    .btn-action-secondary {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      color: #334155;
      padding: 0.5rem 0.9rem;
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;
    }
    .btn-action-secondary:hover { background: #f1f5f9; }

    .banner-desc {
      margin: 0;
      font-size: 0.88rem;
      color: #64748b;
    }

    .verses-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .verse-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 1.25rem;
    }
    .verse-card.completed {
      border-left: 4px solid #22c55e;
    }
    .verse-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }
    .verse-num {
      font-weight: 800;
      color: #3c5a6e;
    }
    .btn-check {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      padding: 0.3rem 0.75rem;
      border-radius: 6px;
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;
    }

    .parallel-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1rem;
    }

    .trilingual-grid {
      grid-template-columns: repeat(3, 1fr);
    }
    @media (max-width: 768px) {
      .trilingual-grid { grid-template-columns: 1fr; }
    }

    .lang-block {
      background: #f8fafc;
      border: 1px solid #f1f5f9;
      border-radius: 8px;
      padding: 0.85rem;
    }
    .lang-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }
    .btn-speak-sm {
      background: none;
      border: none;
      font-size: 0.75rem;
      color: #64748b;
      cursor: pointer;
    }

    .verse-tokens {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
      font-size: 0.95rem;
    }
    .token-span {
      cursor: pointer;
      padding: 0.1rem 0.2rem;
      border-radius: 4px;
    }
    .token-span:hover { background: #e2e8f0; }
    .token-span.has-concept {
      border-bottom: 2px solid #3b82f6;
      font-weight: 600;
    }

    .ja-word-box {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      cursor: pointer;
      padding: 0.1rem 0.3rem;
      border-radius: 4px;
      margin: 0.15rem;
    }
    .ja-word-box:hover { background: #fef3c7; }
    .ja-furigana {
      font-size: 0.65rem;
      color: #92400e;
      line-height: 1;
    }
    .ja-chars {
      font-size: 1.05rem;
      font-weight: 700;
    }
    .ja-chars.has-concept {
      border-bottom: 2px solid #f59e0b;
    }
    .ja-romaji {
      font-size: 0.7rem;
      color: #64748b;
    }

    .badge-lang {
      font-size: 0.65rem;
      font-weight: 800;
      padding: 0.15rem 0.4rem;
      border-radius: 4px;
    }
    .lang-pt { background: #dcfce7; color: #166534; }
    .lang-en { background: #dbeafe; color: #1e40af; }
    .lang-ja { background: #fef3c7; color: #92400e; }
    .lang-fr { background: #fce7f3; color: #9d174d; }
  `]
})
export class ReaderPageComponent {
  get passages() { return this.appState.passages(); }
  searchQuery = '';
  filterMode = signal<'all' | 'unread' | 'completed'>('all');

  constructor(
    public appState: AppStateService,
    private speech: SpeechService
  ) {}

  get activePassage() {
    return this.appState.passages().find(p => p.id === this.appState.selectedPassageId());
  }

  selectPassage(id: string): void {
    this.appState.setSelectedPassage(id);
  }

  getLangName(lang: SupportedLanguage): string {
    const names: Record<SupportedLanguage, string> = {
      pt: 'Português',
      en: 'Inglês',
      ja: 'Japonês',
      fr: 'Francês'
    };
    return names[lang] || 'Português';
  }

  getLangCodeLabel(lang: SupportedLanguage): string {
    const labels: Record<SupportedLanguage, string> = {
      pt: 'PT · ARA',
      en: 'EN · NIV',
      ja: 'JA · 新改訳',
      fr: 'FR · LSG'
    };
    return labels[lang] || 'PT · ARA';
  }

  getVerseText(verse: Verse, lang: SupportedLanguage): string {
    const trans = verse.translations[lang] || verse.translations['pt'];
    return trans.fullText;
  }

  getVerseTokens(verse: Verse, lang: SupportedLanguage): WordToken[] {
    const trans = verse?.translations?.[lang] || verse?.translations?.['pt'];
    if (!trans || !trans.fullText) return [];

    if (trans.tokens && trans.tokens.length > 1) {
      return trans.tokens;
    }

    return this.splitTextToTokens(trans.fullText, lang);
  }

  splitTextToTokens(fullText: string, lang: SupportedLanguage): WordToken[] {
    if (!fullText) return [];

    if (lang === 'ja') {
      try {
        if (typeof Intl !== 'undefined' && (Intl as any).Segmenter) {
          const segmenter = new (Intl as any).Segmenter('ja', { granularity: 'word' });
          const segments = Array.from(segmenter.segment(fullText));
          const result: WordToken[] = [];
          let idx = 0;
          for (const s of segments) {
            const word = (s as any).segment.trim();
            if (word.length > 0) {
              result.push({
                index: idx++,
                rawWord: word,
                conceptId: this.detectConcept(word, 'ja')
              });
            }
          }
          if (result.length > 0) return result;
        }
      } catch(e) {}

      const parts = fullText.split(/([。、\s]+)/).filter(p => p.trim().length > 0);
      return parts.map((w, idx) => ({
        index: idx,
        rawWord: w,
        conceptId: this.detectConcept(w, 'ja')
      }));
    }

    const words = fullText.split(/\s+/).filter(w => w.trim().length > 0);
    return words.map((word, idx) => ({
      index: idx,
      rawWord: word,
      conceptId: this.detectConcept(word, lang)
    }));
  }

  private detectConcept(word: string, lang: SupportedLanguage): string | undefined {
    const cleanWord = word.toLowerCase().replace(/[.,;:!?()""'']/g, '').trim();
    if (!cleanWord || cleanWord.length < 2) return undefined;

    const concepts = this.appState.concepts();
    for (const cId in concepts) {
      const c = concepts[cId];
      const trans = c?.translations?.[lang];
      if (trans && trans.word) {
        const cWord = trans.word.toLowerCase().replace(/[.,;:!?()""'']/g, '').trim();
        if (cleanWord === cWord || (cleanWord.length > 3 && cleanWord.includes(cWord))) {
          return cId;
        }
      }
    }
    return undefined;
  }

  filteredVerses = computed(() => {
    let list = this.appState.verses().filter(v => v.passageId === this.appState.selectedPassageId());
    
    const query = this.searchQuery.trim().toLowerCase();
    if (query) {
      list = list.filter((v: Verse) => {
        return Object.values(v.translations).some((trans: VerseTranslation) => {
          if (trans.fullText.toLowerCase().includes(query)) return true;
          const tokens = trans.tokens as WordToken[];
          return tokens.some((t: WordToken) => 
            t.rawWord.toLowerCase().includes(query) || 
            (t.romajiReading && t.romajiReading.toLowerCase().includes(query))
          );
        });
      });
    }

    if (this.filterMode() === 'unread') {
      list = list.filter((v: Verse) => !this.appState.isVerseCompleted(v.id));
    } else if (this.filterMode() === 'completed') {
      list = list.filter((v: Verse) => this.appState.isVerseCompleted(v.id));
    }

    return list;
  });

  onTokenClick(token: WordToken, lang: SupportedLanguage): void {
    this.appState.openWordModal(token, lang);
  }

  speak(text: string, lang: SupportedLanguage): void {
    this.speech.speak(text, lang);
  }

  speakPassage(p: any): void {
    const verses = this.appState.verses().filter(v => v.passageId === p.id);
    const lang = this.appState.studyLang();
    const fullPassageText = verses.map(v => this.getVerseText(v, lang)).join(' ');
    this.speech.speak(fullPassageText, lang);
  }

  togglePassageCompleted(p: any): void {
    const verses = this.appState.verses().filter(v => v.passageId === p.id);
    const allDone = verses.every(v => this.appState.isVerseCompleted(v.id));
    verses.forEach(v => {
      if (allDone) {
        if (this.appState.isVerseCompleted(v.id)) this.appState.toggleVerseCompleted(v.id);
      } else {
        if (!this.appState.isVerseCompleted(v.id)) this.appState.toggleVerseCompleted(v.id);
      }
    });
  }
}
