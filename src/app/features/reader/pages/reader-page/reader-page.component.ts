import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppStateService } from '../../../../core/services/app-state.service';
import { SpeechService } from '../../../../core/services/speech.service';

import { Verse, SupportedLanguage, VerseTranslation, WordToken } from '../../../../core/models/bible.model';
import { GEN2_TEXTS, GEN3_TEXTS } from '../../../../core/data/bible-data';

@Component({
  selector: 'app-reader-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="reader-container">
      
      <!-- TOP CONTROL PANEL -->
      <div class="top-control-card">
        <div class="controls-grid">
          
          <!-- SELECTOR 1: LIVRO BÍBLICO -->
          <div class="control-item">
            <label class="control-label">LIVRO BÍBLICO</label>
            <select [ngModel]="selectedBookId()" (ngModelChange)="selectBook($event)" class="select-control">
              <option value="gen">📖 Gênesis (50 Capítulos)</option>
            </select>
          </div>

          <!-- SELECTOR 2: CAPÍTULO -->
          <div class="control-item">
            <label class="control-label">CAPÍTULO</label>
            <select [ngModel]="appState.selectedPassageId()" (ngModelChange)="selectPassage($event)" class="select-control">
              <option *ngFor="let p of passages" [value]="p.id">
                {{ p.reference }} — {{ p.title }}
              </option>
            </select>
          </div>

          <!-- SELECTOR 2: IDIOMA DE ESTUDO -->
          <div class="control-item">
            <label class="control-label">IDIOMA DE ESTUDO</label>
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

          <!-- SELECTOR 5: VELOCIDADE DO ÁUDIO -->
          <div class="control-item">
            <label class="control-label">VELOCIDADE DO ÁUDIO</label>
            <select [ngModel]="appState.playbackSpeed()" (ngModelChange)="appState.setPlaybackSpeed($event)" class="select-control">
              <option [ngValue]="0.5">0.5x (Muito Lento)</option>
              <option [ngValue]="0.75">0.75x (Lento)</option>
              <option [ngValue]="1.0">1.0x (Normal)</option>
              <option [ngValue]="1.25">1.25x (Rápido)</option>
              <option [ngValue]="1.5">1.5x (Muito Rápido)</option>
            </select>
          </div>

        </div>

        <!-- SEARCH & TOGGLES TOOLBAR -->
        <div class="toolbar-row">
          <div class="search-box">
            <input 
              type="text" 
              [(ngModel)]="searchQuery" 
              placeholder="Buscar versículo por texto ou pronúncia nos 4 idiomas..."
              class="input-search">
          </div>

          <div class="toggles-group">
            <button class="btn-toggle" [class.active]="appState.showRomaji()" (click)="appState.toggleRomaji()">
              あ ROMAJI
            </button>
            <button class="btn-toggle" [class.active]="appState.showFurigana()" (click)="appState.toggleFurigana()">
              ふりがな HIRAGANA
            </button>
            
            <div class="speed-shortcut-bar">
              <span class="speed-label">🔊 Áudio:</span>
              <button *ngFor="let s of [0.5, 0.75, 1.0, 1.25, 1.5]"
                      class="btn-speed-pill"
                      [class.active]="appState.playbackSpeed() === s"
                      (click)="appState.setPlaybackSpeed(s)">
                {{ s }}x
              </button>
            </div>

            <select [ngModel]="filterMode()" (ngModelChange)="filterMode.set($event)" class="select-filter">
              <option value="all">Todos os versículos</option>
              <option value="unread">Apenas não lidos</option>
              <option value="completed">Apenas concluídos</option>
            </select>
          </div>
        </div>
      </div>

      <!-- PASSAGE BANNER -->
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
            <button class="btn-action-secondary" *ngIf="hasPrevChapter()" (click)="prevChapter()">
              ◀ Cap. {{ getChapterNumber(activePassage) - 1 }}
            </button>
            <button class="btn-action-secondary" *ngIf="hasNextChapter()" (click)="nextChapter()">
              Cap. {{ getChapterNumber(activePassage) + 1 }} ▶
            </button>
            <button class="btn-action-primary" (click)="speakPassage(p)">
              🔊 Ouvir capítulo ({{ appState.playbackSpeed() }}x)
            </button>
            <button class="btn-action-secondary" (click)="togglePassageCompleted(p)">
              ✓ Marcar como lido
            </button>
          </div>
        </div>
        <p class="banner-desc">{{ p.description }}</p>
      </div>

      <!-- VERSES LIST RENDERING FULL VERSES -->
      <div class="verses-list">
        <div *ngFor="let verse of filteredVerses()" class="verse-card" (click)="onVerseClick(verse, appState.studyLang())" [class.completed]="appState.isVerseCompleted(verse.id)">
          
          <div class="verse-header">
            <span class="verse-num">Versículo {{ verse.verseNumber }}</span>
            <button class="btn-check" (click)="$event.stopPropagation(); appState.toggleVerseCompleted(verse.id)">
              {{ appState.isVerseCompleted(verse.id) ? '✓ Concluído' : 'Marcar como Lido' }}
            </button>
          </div>

          <!-- MODE 1: SIDE BY SIDE (BILÍNGUE) -->
          <div *ngIf="appState.viewMode() === 'sideBySide'" class="parallel-grid">
            <ng-container *ngTemplateOutlet="verseBlock; context: { verse: verse, lang: appState.studyLang() }"></ng-container>
            <ng-container *ngTemplateOutlet="verseBlock; context: { verse: verse, lang: appState.transLang() }"></ng-container>
          </div>

          <!-- MODE 2: STACKED (INTERLINEAR) -->
          <div *ngIf="appState.viewMode() === 'stacked'" class="stacked-rows">
            <div class="mb-3">
              <ng-container *ngTemplateOutlet="verseBlock; context: { verse: verse, lang: appState.studyLang() }"></ng-container>
            </div>
            <div>
              <ng-container *ngTemplateOutlet="verseBlock; context: { verse: verse, lang: appState.transLang() }"></ng-container>
            </div>
          </div>

          <!-- MODE 3: TRILINGUAL (EN · FR · PT) -->
          <div *ngIf="appState.viewMode() === 'trilingual'" class="parallel-grid trilingual-grid">
            <ng-container *ngTemplateOutlet="verseBlock; context: { verse: verse, lang: 'pt' }"></ng-container>
            <ng-container *ngTemplateOutlet="verseBlock; context: { verse: verse, lang: 'en' }"></ng-container>
            <ng-container *ngTemplateOutlet="verseBlock; context: { verse: verse, lang: 'fr' }"></ng-container>
          </div>

          <!-- MODE 4: PRACTICE (OCULTAR TRADUÇÃO) -->
          <div *ngIf="appState.viewMode() === 'practice'" class="single-block">
            <ng-container *ngTemplateOutlet="verseBlock; context: { verse: verse, lang: appState.studyLang() }"></ng-container>
          </div>

        </div>
      </div>

      <!-- TEMPLATE REUSÁVEL DE BLUTOS DE VERSÍCULO -->
      <ng-template #verseBlock let-verse="verse" let-lang="lang">
        <div class="lang-block">
          
          <div class="lang-header">
            <span class="badge-lang" [ngClass]="'lang-' + lang">
              {{ getLangCodeLabel(lang) }}
            </span>
            <button class="btn-speak-sm" (click)="$event.stopPropagation(); speak(getVerseText(verse, lang), lang)">
              🔊 Ouvir ({{ appState.playbackSpeed() }}x)
            </button>
          </div>

          <!-- JAPANESE RENDERING: FURIGANA ON TOP OF KANJI, ROMAJI DIRECTLY BELOW KANJI -->
          <div *ngIf="lang === 'ja'" class="ja-verse-words-container">
            <ng-container *ngFor="let t of getVerseTokens(verse, 'ja')">
              <div class="ja-word-box">
                <div class="ja-kanji-row">
                  <ng-container *ngFor="let seg of getJapaneseSegments(t.rawWord)">
                    <ruby *ngIf="seg.isKanji && appState.showFurigana(); else plainSeg">
                      {{ seg.text }}<rt>{{ seg.furigana }}</rt>
                    </ruby>
                    <ng-template #plainSeg><span class="plain-seg">{{ seg.text }}</span></ng-template>
                  </ng-container>
                </div>
                <div *ngIf="appState.showRomaji() && t.romajiReading" class="ja-romaji-below">
                  {{ t.romajiReading }}
                </div>
              </div>
            </ng-container>
          </div>

          <!-- OTHER LANGUAGES: FULL TEXT SENTENCE WITH PHONETIC PRONUNCIATION BELOW (PT HAS NO PRONUNCIATION) -->
          <div *ngIf="lang !== 'ja'" class="verse-non-ja-container">
            <div class="verse-full-text" [attr.lang]="lang">
              {{ getVerseText(verse, lang) }}
            </div>
            <div *ngIf="lang !== 'pt'" class="verse-pronunciation-card">
              <div class="pron-row phonetic-row">
                <span class="pron-val ipa-val">{{ getVersePhonetic(verse, lang) }}</span>
              </div>
            </div>
          </div>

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
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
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
      min-width: 220px;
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

    .toggles-group {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .speed-shortcut-bar {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      padding: 0.2rem 0.4rem;
      border-radius: 8px;
    }
    .speed-label {
      font-size: 0.7rem;
      font-weight: 800;
      color: #64748b;
      margin-right: 0.2rem;
    }
    .btn-speed-pill {
      background: none;
      border: none;
      padding: 0.2rem 0.4rem;
      border-radius: 5px;
      font-size: 0.72rem;
      font-weight: 700;
      color: #475569;
      cursor: pointer;
    }
    .btn-speed-pill.active {
      background: #f97316;
      color: #ffffff;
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
      cursor: pointer;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .verse-card:hover {
      border-color: #f97316;
      box-shadow: 0 4px 12px rgba(249, 115, 22, 0.08);
    }
    .verse-card.completed {
      border-left: 4px solid #22c55e;
    }
    .verse-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.85rem;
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
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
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
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .lang-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .btn-speak-sm {
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 0.2rem 0.5rem;
      font-size: 0.75rem;
      font-weight: 600;
      color: #475569;
      cursor: pointer;
      transition: background 0.2s;
    }
    .btn-speak-sm:hover { background: #e2e8f0; }

    /* JAPANESE WORDS INLINE CONTAINER WITH FURIGANA ON TOP & ROMAJI BELOW */
    .ja-verse-words-container {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      gap: 0.45rem 0.35rem;
      line-height: 1;
    }

    .ja-word-box {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      padding: 0.15rem 0.25rem;
      border-radius: 6px;
      vertical-align: bottom;
      transition: background 0.15s;
    }
    .ja-word-box:hover {
      background: #fef3c7;
    }

    .ja-kanji-row {
      font-size: 1.15rem;
      font-weight: 700;
      color: #0f172a;
      display: inline-flex;
      align-items: flex-end;
      line-height: 1;
    }

    ruby {
      display: inline-flex;
      flex-direction: column-reverse;
      align-items: center;
      justify-content: flex-end;
      vertical-align: bottom;
      line-height: 1;
      margin: 0;
      padding: 0;
    }

    rt {
      font-size: 0.62rem;
      color: #92400e;
      font-weight: 700;
      line-height: 1;
      margin-bottom: 2px;
      height: 0.75rem;
      text-align: center;
      display: block;
    }

    .plain-seg {
      display: inline-block;
      vertical-align: bottom;
      line-height: 1;
    }

    .ja-romaji-below {
      font-size: 0.75rem;
      font-weight: 700;
      color: #2563eb;
      margin-top: 3px;
      line-height: 1;
      text-align: center;
      white-space: nowrap;
    }

    /* OTHER LANGUAGES TYPOGRAPHY */
    .verse-full-text {
      font-size: 1.05rem;
      font-weight: 600;
      color: #0f172a;
      line-height: 1.6;
      word-break: break-word;
    }

    .verse-pronunciation-card {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 0.6rem 0.85rem;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      margin-top: 0.25rem;
    }

    .pron-row {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
    }

    .ipa-val {
      font-size: 0.88rem;
      font-weight: 600;
      color: #334155;
      font-family: system-ui, -apple-system, sans-serif;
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
  selectedBookId = signal<string>('gen');

  selectBook(bookId: string): void {
    this.selectedBookId.set(bookId);
    this.appState.setSelectedPassage('gen-1');
  }

  getChapterNumber(p: any): number {
    if (!p || !p.id) return 1;
    const match = p.id.match(/^gen-(\d+)$/);
    if (match) return parseInt(match[1], 10);
    if (p.id === 'gen-1-1-31') return 1;
    return 1;
  }

  hasPrevChapter(): boolean {
    const ch = this.getChapterNumber(this.activePassage);
    return ch > 1;
  }

  hasNextChapter(): boolean {
    const ch = this.getChapterNumber(this.activePassage);
    return ch < 50;
  }

  prevChapter(): void {
    const ch = this.getChapterNumber(this.activePassage);
    if (ch > 1) {
      this.appState.setSelectedPassage(`gen-${ch - 1}`);
    }
  }

  nextChapter(): void {
    const ch = this.getChapterNumber(this.activePassage);
    if (ch < 50) {
      this.appState.setSelectedPassage(`gen-${ch + 1}`);
    }
  }
  get passages() { return this.appState.passages(); }
  searchQuery = '';
  filterMode = signal<'all' | 'unread' | 'completed'>('all');

  JA_DICT: Record<string, [string, string]> = {
    '「': ['', ''],
    '」': ['', ''],
    'あなた': ['あなた', 'anata'],
    'あなたがたの': ['あなたがたの', 'anatagata no'],
    'あなた方に': ['あなたがたに', 'anatagata ni'],
    'あり': ['あり', 'ari'],
    'ある': ['ある', 'aru'],
    'かたちとして': ['かたちとして', 'katachi to shite'],
    'かわいた': ['かわいた', 'kawaita'],
    'が': ['が', 'ga'],
    'さあ': ['さあ', 'saa'],
    'すなわち': ['すなわち', 'sunawachi'],
    'すなわちいのちのあるすべてのものに': ['すなわちいのちのあるすべてのものに', 'sunawachi inochi no aru subete no mono ni'],
    'すべて': ['すべて', 'subete'],
    'すると': ['すると', 'suruto'],
    'そのようになった': ['そのようになった', 'sono yō ni natta'],
    'それがあなた': ['それがあなた', 'sore ga anata'],
    'それぞれの': ['それぞれの', 'sorezore no'],
    'それは': ['それは', 'sore wa'],
    'それらは': ['それらは', 'sorera wa'],
    'それらを': ['それらを', 'sorera wo'],
    'それを': ['それを', 'sore wo'],
    'ためのしるしとなれ': ['ためのしるしとなれ', 'tame no shirushi to nare'],
    'つくり': ['つくり', 'tsukuri'],
    'で': ['で', 'de'],
    'と': ['と', 'to'],
    'として': ['として', 'to shite'],
    'となる。': ['となる。', 'to naru.'],
    'となる': ['となる', 'to naru'],
    'とを': ['とを', 'to wo'],
    'に': ['に', 'ni'],
    'の': ['の', 'no'],
    'のものを': ['のものを', 'no mono wo'],
    'はうすべての': ['はうすべての', 'hau subete no'],
    'はうすべてのものを': ['はうすべてのものを', 'hau subete no mono wo'],
    'はうすべてのものをそれぞれの': ['はうすべてのものをそれぞれの', 'hau subete no mono wo sorezore no'],
    'はうもの': ['はうもの', 'hau mono'],
    'ほうの': ['ほうの', 'hō no'],
    'また': ['また', 'mata'],
    'やみ': ['やみ', 'yami'],
    'やみが': ['やみが', 'yami ga'],
    'られた': ['られた', 'rareta'],
    'われわれのの': ['われわれの', 'wareware no'],
    'を': ['を', 'wo'],
    'をご': ['をご', 'wo go'],
    'をわれわれののかたちとして': ['をわれわれのかたちとして', 'wo wareware no katachi to shite'],
    '一所に': ['いっしょに', 'issho ni'],
    '上': ['うえ', 'ue'],
    '上に': ['うえに', 'ue ni'],
    '上を': ['うえを', 'ue wo'],
    '下': ['した', 'shita'],
    '与える': ['あたえる', 'ataeru'],
    '与えた。': ['あたえた。', 'ataeta.'],
    '与えた': ['あたえた', 'ataeta'],
    '二つの': ['ふたつの', 'futatsu no'],
    '人': ['ひと', 'hito'],
    '仰せられた': ['おおせられた', 'ōserareta'],
    '休まれた': ['やすまれた', 'yasumareta'],
    '光': ['ひかり', 'hikari'],
    '光があれ': ['ひかりがあれ', 'hikari ga are'],
    '光があった': ['ひかりがあった', 'hikari ga atta'],
    '光と': ['ひかりと', 'hikari to'],
    '光を': ['ひかりを', 'hikari wo'],
    '光る': ['ひかる', 'hikaru'],
    '全地': ['ぜんち', 'zenchi'],
    '全地の': ['ぜんちの', 'zenchi no'],
    '初めに': ['はじめに', 'Hajime ni'],
    '動いていた': ['うごいていた', 'ugokite ita'],
    '動く': ['うごく', 'ugoku'],
    '動物': ['どうぶつ', 'dōbutsu'],
    '名づけられた': ['なづけられた', 'nadukerareta'],
    '名づけ': ['なづけ', 'naduke'],
    '命': ['いのち', 'inochi'],
    '地': ['ち', 'chi'],
    '地に': ['ちに', 'chi ni'],
    '地は': ['ちは', 'chi wa'],
    '地の': ['ちの', 'chi no'],
    '地を': ['ちを', 'chi wo'],
    '天': ['てん', 'ten'],
    '天に': ['てんに', 'ten ni'],
    '天の': ['てんの', 'ten no'],
    '天と': ['てんと', 'ten to'],
    '季節': ['きせつ', 'kisetsu'],
    '実': ['み', 'mi'],
    '実を結ぶ': ['みをむすぶ', 'mi wo musubu'],
    '家畜': ['かちく', 'kachiku'],
    '家畜を': ['かちくを', 'kachiku wo'],
    '家畜や': ['かちくや', 'kachiku ya'],
    '小': ['しょう', 'shō'],
    '小さい': ['ちいさい', 'chiisai'],
    '年': ['とし', 'toshi'],
    '年の': ['としの', 'toshi no'],
    '形': ['かたち', 'katachi'],
    '形がなく': ['かたちがなく', 'katachi ga naku'],
    '日': ['ひ', 'hi'],
    '星': ['ほし', 'hoshi'],
    '星を': ['ほしを', 'hoshi wo'],
    '朝': ['あさ', 'asa'],
    '朝があった': ['あすが あった', 'asa ga atta'],
    '木': ['き', 'ki'],
    '木を': ['きを', 'ki wo'],
    '果樹': ['かじゅ', 'kaju'],
    '果樹を': ['かじゅを', 'kaju wo'],
    '大空': ['おおぞら', 'ōzora'],
    '大空が': ['おおぞらが', 'ōzora ga'],
    '大空に': ['おおぞらに', 'ōzora ni'],
    '大空の': ['おおぞらの', 'ōzora no'],
    '大空を': ['おおぞらを', 'ōzora wo'],
    '大水': ['おおみず', 'ōmizu'],
    '大水の': ['おおみずの', 'ōmizu no'],
    '大きいほうの': ['おおきいほうの', 'ōkii hō no'],
    '大きな': ['おおきな', 'ōkina'],
    '夕': ['ゆう', 'yū'],
    '夕があり': ['ゆうがあり', 'yū ga ari'],
    '夜': ['よる', 'yoru'],
    '夜と': ['よると', 'yoru to'],
    '夜を': ['よるを', 'yoru wo'],
    '彼らに': ['かれらに', 'karera ni'],
    '彼らを': ['かれらを', 'karera wo'],
    '第二日': ['だいににち', 'Dai-ni nichi'],
    '第三日': ['だいさんにち', 'Dai-san nichi'],
    '第四日': ['だいよんにち', 'Dai-yon nichi'],
    '第五日': ['だいごにち', 'Dai-go nichi'],
    '第六日': ['だいろくにち', 'Dai-roku nichi'],
    '第一日': ['だいいちにち', 'Dai-ichi nichi'],
    '水': ['みず', 'mizu'],
    '水が': ['みずが', 'mizu ga'],
    '水に': ['みずに', 'mizu ni'],
    '水と': ['みずと', 'mizu to'],
    '水の': ['みずの', 'mizu no'],
    '水は': ['みずは', 'mizu wa'],
    '海': ['うみ', 'umi'],
    '海に': ['うみに', 'umi ni'],
    '海の': ['うみの', 'umi no'],
    '海と': ['うみと', 'umi to'],
    '海の水に': ['うみのみずに', 'umi no mizu ni'],
    '満ちよ': ['みちよ', 'michiyo'],
    '物': ['もの', 'mono'],
    '物があって': ['ものがあって', 'mono ga atte'],
    '物となり': ['ものとなり', 'mono tonari'],
    '物には': ['ものには', 'mono ni wa'],
    '物を': ['ものを', 'mono wo'],
    '男': ['おとこ', 'otoko'],
    '男と女': ['おとことおんな', 'otoko to onna'],
    '祝': ['いわ', 'iwa'],
    '祝福': ['しゅくふく', 'shukufuku'],
    '祝福された': ['しゅくふくされた', 'shukufuku sareta'],
    '祝福して': ['しゅくふくして', 'shukufuku shite'],
    '神': ['かみ', 'Kami'],
    '神が': ['かみが', 'Kami ga'],
    '神と': ['かみと', 'Kami to'],
    '神の': ['かみの', 'Kami no'],
    '神に': ['かみに', 'Kami ni'],
    '神は': ['かみは', 'Kami wa'],
    '神を': ['かみを', 'Kami wo'],
    '私': ['わたし', 'watashi'],
    '植物': ['しょくぶつ', 'shokubutsu'],
    '植物を': ['しょくぶつを', 'shokubutsu wo'],
    '草': ['くさ', 'kusa'],
    '種類に': ['しゅるいに', 'shurui ni'],
    'ご自身': ['ごじしん', 'go-jishin'],
    '全体': ['ぜんたい', 'zentai'],
    '分けさせられた': ['わけさせられた', 'wakesaserareta'],
    '分けよ': ['わけよ', 'wakeyo'],
    '分けられた': ['わけられた', 'wakerareta'],
    '創造された': ['そうぞうされた', 'sōzō sareta'],
    '創造し': ['そうぞうし', 'sōzō shi'],
    '創造した': ['そうぞうした', 'sōzō shita'],
    '司らせ': ['つかさどらせ', 'tsukasadorase'],
    '司らせられた': ['つかさどらせられた', 'tsukasadorasereata'],
    '増えよ': ['ふえよ', 'fueyo'],
    '従えよ': ['したがえよ', 'shitagaeyo'],
    '昼と': ['ひると', 'hiru to'],
    '昼を': ['ひるを', 'hiru wo'],
    '昼': ['ひる', 'hiru'],
    '治めさせよう': ['おさめさせよう', 'osamesaseyō'],
    '治めよ': ['おさめよ', 'osameyo'],
    '照らさせ': ['てらさせ', 'terasase'],
    '照らせ': ['てらせ', 'terase'],
    '現れよ': ['あらわれよ', 'arawareyo'],
    '生き物': ['いきもの', 'ikimono'],
    '生き物の': ['いきものの', 'ikimono no'],
    '生き物を': ['いきものを', 'ikimono wo'],
    '生じさせた': ['しょうじさせた', 'shōjisaseta'],
    '生じる': ['しょうじる', 'shōjiru'],
    '生ぜよ': ['しょうぜよ', 'shōzeyo'],
    '生めよ': ['うめよ', 'umeyo'],
    '種': ['たね', 'tane'],
    '種のある': ['たねのある', 'tane no aru'],
    '種を': ['たねを', 'tane wo'],
    '間をつくり': ['あいだをつくり', 'aida wo tsukuri'],
    '間を': ['あいだを', 'aida wo'],
    '類にしたがって': ['るいにしたがって', 'rui ni shitagatte'],
    '飛べ': ['とべ', 'tobe'],
    '鳥': ['とり', 'tori'],
    '鳥は': ['とりは', 'tori wa'],
    '獣': ['けもの', 'kemono'],
    '獣と': ['けものと', 'kemono to'],
    '獣を': ['けものを', 'kemono wo'],
    '翼': ['つばさ', 'tsubasa'],
    '翼のある': ['つばさのある', 'tsubasa no aru'],
    '身': ['み', 'mi'],
    '自身のかたちとして': ['じしんのかたちとして', 'jishin no katachi to shite'],
    '置き': ['おき', 'oki'],
    '群れを': ['むれを', 'mure wo'],
    '群がり': ['むらがり', 'muragari'],
    '群がる': ['むらがる', 'muragaru'],
    '食物': ['しょくもつ', 'shokumotsu'],
    '見られた': ['みられた', 'mirareta'],
    '見よ': ['みよ', 'miyo'],
    '見よ。': ['みよ。', 'miyo.'],
    '言われた。': ['いわれた。', 'iwareta.'],
    '言われた': ['いわれた', 'iwareta'],
    '面': ['おもて', 'omote'],
    '面にある': ['おもてにある', 'omote ni aru'],
    '方': ['ほう', 'hō'],
    '方に': ['ほうに', 'hō ni'],
    '何もなかった': ['なにもなかった', 'nani mo nakatta'],
    '所を': ['ところを', 'tokoro wo'],
    '生じさせよ': ['しょうじさせよ', 'shōjisaseyo'],
    '緑の': ['みどもの', 'midori no'],
    '良かった': ['よかった', 'yokatta'],
    '良しと': ['よしと', 'yoshi to'],
    '造られた': ['つくられた', 'tsukurareta'],
    '造ろう': ['つくろう', 'tsukurō'],
    '陸と': ['りくと', 'riku to'],
    '集まった': ['あつまった', 'atsumatta'],
    '集まり': ['あつまり', 'atsumari'],
    '霊が': ['れいが', 'rei ga'],
    '非常に': ['ひじょうに', 'hijō ni'],
    '魚': ['さかな', 'sakana']
  };

    enIpaMap: Record<number, string> = {
    1: "(in dâ biguining gód criêitid dâ hévêns endi di êrth)",
    2: "(náu dâ êrth uós fórmles endi émpiti, dárknes uós ôver dâ sêrfas óv dâ díp, endi dâ spírit óv gód uós hávêring ôver dâ uótêrz)",
    3: "(endi gód séd, 'lét dèr bí láit,' endi dèr uós láit)",
    4: "(gód só dæt dâ láit uós gúd, endi hí séparêitid dâ láit fróm dâ dárknes)",
    5: "(gód kóld dâ láit 'dêi,' endi dâ dárknes hí kóld 'náit.' endi dèr uós ívning, endi dèr uós mórning—dâ fêrst dêi)",
    6: "(endi gód séd, 'lét dèr bí ê vólt bituín dâ uótêrz tu séparêit uótêr fróm uótêr.')",
    7: "(sô gód mêid dâ vólt endi séparêitid dâ uótêr ándêr dâ vólt fróm dâ uótêr abáv it. endi it uós sô)",
    8: "(gód kóld dâ vólt 'skái.' endi dèr uós ívning, endi dèr uós mórning—dâ sékond dêi)",
    9: "(endi gód séd, 'lét dâ uótêr ándêr dâ skái bí gædêrd tu uán plêis, endi lét drái gráund apíer.' endi it uós sô)",
    10: "(gód kóld dâ drái gráund 'lænd,' endi dâ gædêrd uótêrz hí kóld 'sís.' endi gód só dæt it uós gúd)",
    11: "(dên gód séd, 'lét dâ lænd prodús vedjetêichan: síd-béring plænts endi trís ón dâ lænd dæt bèr frút uith síd in it, akórding tu dèr vêrias káiends.' endi it uós sô)",
    12: "(dâ lænd prodúst vedjetêichan: plænts béring síd akórding tu dèr káiends endi trís béring frút uith síd in it akórding tu dèr káiends. endi gód só dæt it uós gúd)",
    13: "(endi dèr uós ívning, endi dèr uós mórning—dâ thêrd dêi)",
    14: "(endi gód séd, 'lét dèr bí láits in dâ vólt óv dâ skái tu séparêit dâ dêi fróm dâ náit, endi lét dêm sêrv æz sáiens tu márk sêikred táims, endi dêis endi yíers,')",
    15: "('endi lét dêm bí láits in dâ vólt óv dâ skái tu giv láit ón dâ êrth.' endi it uós sô)",
    16: "(gód mêid tú grêit láits—dâ grêitêr láit tu gávêrn dâ dêi endi dâ léser láit tu gávêrn dâ náit. hí ólsô mêid dâ stárs)",
    17: "(gód sét dêm in dâ vólt óv dâ skái tu giv láit ón dâ êrth,)",
    18: "(tu gávêrn dâ dêi endi dâ náit, endi tu séparêit láit fróm dâ dárknes. endi gód só dæt it uós gúd)",
    19: "(endi dèr uós ívning, endi dèr uós mórning—dâ fórth dêi)",
    20: "(endi gód séd, 'lét dâ uótêr tím uith líving kríachêrz, endi lét bêrds flái abáv dâ êrth acrós dâ vólt óv dâ skái.')",
    21: "(sô gód criêitid dâ grêit kríachêrz óv dâ sí endi évri líving thing uith uítch dâ uótêr tíms endi dæt múvs abáut in it, akórding tu dèr káiends, endi évri uíngd bêrd akórding tu its káiend. endi gód só dæt it uós gúd)",
    22: "(gód blésid dêm endi séd, 'bí frútful endi inkrís in námbr endi fil dâ uótêr in dâ sís, endi lét dâ bêrds inkrís ón dâ êrth.')",
    23: "(endi dèr uós ívning, endi dèr uós mórning—dâ fífth dêi)",
    24: "(endi gód séd, 'lét dâ lænd prodús líving kríachêrz akórding tu dèr káiends: dâ láivstok, dâ kríachêrz dæt múv alóng dâ gráund, endi dâ uáiold ǽnimals, ítch akórding tu its káiend.' endi it uós sô)",
    25: "(gód mêid dâ uáiold ǽnimals akórding tu dèr káiends, dâ láivstok akórding tu dèr káiends, endi ól dâ kríachêrz dæt múv alóng dâ gráund akórding tu dèr káiends. endi gód só dæt it uós gúd)",
    26: "(dên gód séd, 'lét ás mêik mænkaíend in áur ímadj, in áur láiknes, sô dæt dhêi mêi rúl ôver dâ fish in dâ sí endi dâ bêrds in dâ skái, ôver dâ láivstok endi ól dâ uáiold ǽnimals, endi ôver ól dâ kríachêrz dæt múv alóng dâ gráund.')",
    27: "(sô gód criêitid mænkaíend in híz ôun ímadj, in dâ ímadj óv gód hí criêitid dêm; mêiol endi fímêiol hí criêitid dêm)",
    28: "(gód blésid dêm endi séd tu dêm, 'bí frútful endi inkrís in námbr; fil dâ êrth endi sabdú it. rúl ôver dâ fish in dâ sí endi dâ bêrds in dâ skái endi ôver évri líving kríachêr dæt múvs ón dâ gráund.')",
    29: "(dên gód séd, ái giv yú évri síd-béring plænt ón dâ fêis óv dâ hôul êrth endi évri trí dæt hæz frút uith síd in it. dhêi uíl bí yúorz fór fúd)",
    30: "(endi tu ól dâ bísts óv dâ êrth endi ól dâ bêrds in dâ skái endi ól dâ kríachêrz dæt múv alóng dâ gráund—évriting dæt hæz dâ bréth óv láif in it—ái giv évri grín plænt fór fúd. endi it uós sô)",
    31: "(gód só ól dæt hí hæd mêid, endi it uós véri gúd. endi dèr uós ívning, endi dèr uós mórning—dâ síksth dêi)"
  };

  frIpaMap: Record<number, string> = {
    1: "(ô komãsmã, diê kréâ lê siê ê lâ têr)",
    2: "(lâ têr etê ẽfôrm ê vid; il i avê dê tênêbrâ â lâ sürfas dâ labim, ê lêspri dâ diê sê muvê ô-dsü dê zô)",
    3: "(diê di: kê lâ lümiêr suâ! Ê lâ lümiêr fü)",
    4: "(diê vi kê lâ lümiêr etê bon; ê diê séparâ lâ lümiêr davêk lê tênêbr)",
    5: "(diê apêlâ lâ lümiêr jur, ê il apêlâ lê tênêbr nüi. Ẽsi, il i ü ẽ suar, ê il i ü ẽ matẽ: sê fü lê prômê jur)",
    6: "(diê di: kil i ê ün étãdü ãtr lê zô, ê kêl sépar lê zô davêk lê zô)",
    7: "(ê diê fi létãdü, ê il séparâ lê zô ki sõ ô-dsû dâ létãdü davêk lê zô ki sõ ô-dsü dâ létãdü. Ê sôlâ fü ẽsi)",
    8: "(diê apêlâ létãdü siêl. Ẽsi, il i ü ẽ suar, ê il i ü ẽ matẽ: sê fü lê sôgõ jur)",
    9: "(diê di: kê lê zô ki sõ ô-dsû dü siêl sê rasãblẽ ã nẽ sœl liê, ê kê lê sêk parês. Ê sôlâ fü ẽsi)",
    10: "(diê apêlâ lê sêk têr, ê il apêlâ lamâ dê zô mêr. Diê vi kê sôlâ etê bõ)",
    11: "(püi diê di: kê lâ têr prôdüiz dâ lâ vêrdür, dâ lêrb portã dâ lâ sômãs, dê zarbr früitiê donã dü früi sôlõ lœr êspɛs ê êjã ã nœ lœr sômãs sür lâ têr. Ê sôlâ fü ẽsi)",
    12: "(lâ têr prôdüizi dâ lâ vêrdür, dâ lêrb portã dâ lâ sômãs sôlõ sõ êspɛs, ê dê zarbr donã dü früi ê êjã ã nœ lœr sômãs sôlõ lœr êspɛs. Diê vi kê sôlâ etê bõ)",
    13: "(ẽsi, il i ü ẽ suar, ê il i ü ẽ matẽ: sê fü lê trôaziêm jur)",
    14: "(diê di: kil i ê dê lüminêr dã létãdü dü siêl, pur séparê lê jur davêk lâ nüi; kê sê suã dê siñ pur markê lê zépok, lê jur ê lê zanê)",
    15: "(ê kils sêrv dâ lüminêr dã létãdü dü siêl, pur êklêrê lâ têr. Ê sôlâ fü ẽsi)",
    16: "(diê fi lê dœ grã lüminêr, lê plü grã lüminêr pur prézidê ô jur, ê lê plü ptit lüminêr pur prézidê â lâ nüi; il fi ôsi lê zêtual)",
    17: "(diê lê plasâ dã létãdü dü siêl, pur êklêrê lâ têr)",
    18: "(pur prézidê ô jur ê â lâ nüi, ê pur séparê lâ lümiêr davêk lê tênêbr. Diê vi kê sôlâ etê bõ)",
    19: "(ẽsi, il i ü ẽ suar, ê il i ü ẽ matẽ: sê fü lê katriêm jur)",
    20: "(diê di: kê lê zô prôdüiz ã nabõdãs dê zanimô vivã, ê kê dê zuazô vol sür lâ têr vêr létãdü dü siêl)",
    21: "(diê kréâ lê grã puasõ ê tu lê zanimô vivã ki sê mœv ê kê lê zô prôdüizir ã nabõdãs sôlõ lœr zêspɛs; il kréâ ôsi tut uazô êlê sôlõ sõ êspɛs. Diê vi kê sôlâ etê bõ)",
    22: "(diê lê béni, ã dizã: suajê fékõ, mültipliê, ê rãplisê lê zô dê mêr; ê kê lê zuazô mültipli sür lâ têr)",
    23: "(ẽsi, il i ü ẽ suar, ê il i ü ẽ matẽ: sê fü lêẽkiêm jur)",
    24: "(diê di: kê lâ têr prôdüiz dê zanimô vivã sôlõ lœr êspɛs, dü bêtaj, dê rɛptil ê dê zanimô têrêstr, sôlõ lœr êspɛs. Ê sôlâ fü ẽsi)",
    25: "(diê fi lê zanimô dâ lâ têr sôlõ lœr êspɛs, lê bêtaj sôlõ sõ êspɛs, ê tu lê rɛptil dâ lâ têr sôlõ lœr êspɛs. Diê vi kê sôlâ etê bõ)",
    26: "(püi diê di: fêzõ lom â notr imaj, sôlõ notr rêsãblãs, ê kil domin sür lê puasõ dâ lâ mêr, sür lê zuazô dü siêl, sür lê bêtaj, sür tut lâ têr, ê sür tu lê rɛptil ki rãp sür lâ têr)",
    27: "(diê kréâ lom â sõ imaj, il lê kréâ â limaj dâ diê, il kréâ lom ê lâ fam)",
    28: "(diê lê béni, ê diê lœr di: suajê fékõ, mültipliê, rãplisê lâ têr, ê lasüjêtisê; ê dominê sür lê puasõ dâ lâ mêr, sür lê zuazô dü siêl, ê sür tut animô ki sê mœ sür lâ têr)",
    29: "(ê diê di: vuasi, jê vu don tut êrb portã dâ lâ sômãs ê ki ɛ tâ lâ sürfas dâ tut lâ têr, ê tut arbr êjã ã lüi dü früi darbr ê portã dâ lâ sômãs: sê sôrâ votr nuritür)",
    30: "(ê â tut animô dâ lâ têr, â tut uazô dü siêl, ê â tut sê ki sê mœ sür lâ têr, êjã ã suâ ẽ sufl dâ vi, jê don tut êrb vêrt pur nuritür. Ê sôlâ fü ẽsi)",
    31: "(diê vi tu sê kil avê fê; ê vuasi, sôlâ etê trê bõ. Ẽsi, il i ü ẽ suar, ê il i ü ẽ matẽ: sê fü lê siziêm jur)"
  };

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
    const trans = verse?.translations?.[lang] || verse?.translations?.['pt'];
    return trans?.fullText || '';
  }

  getJapaneseWordRomaji(rawWord: string): string {
    if (!rawWord) return '';
    const clean = rawWord.replace(/[.,;!?:""''「」。（）]/g, '').trim();
    if (!clean) return '';

    if (this.JA_DICT[clean]) {
      return this.JA_DICT[clean][1];
    }

    // Convert Kana to Romaji fallback
    const kanaMap: Record<string, string> = {
      'あ':'a','い':'i','う':'u','え':'e','お':'o',
      'か':'ka','き':'ki','く':'ku','け':'ke','こ':'ko',
      'さ':'sa','し':'shi','す':'su','せ':'se','そ':'so',
      'た':'ta','ち':'chi','つ':'tsu','て':'te','と':'to',
      'な':'na','に':'ni','ぬ':'nu','ね':'ne','の':'no',
      'は':'wa','ひ':'hi','ふ':'fu','へ':'he','ほ':'ho',
      'ま':'ma','み':'mi','む':'mu','め':'me','も':'mo',
      'や':'ya','ゆ':'yu','よ':'yo',
      'ら':'ra','り':'ri','る':'ru','れ':'re','ろ':'ro',
      'わ':'wa','を':'wo','ん':'n',
      'が':'ga','ぎ':'gi','ぐ':'gu','げ':'ge','ご':'go',
      'ざ':'za','じ':'ji','ず':'zu','ぜ':'ze','ぞ':'zo',
      'だ':'da','ぢ':'ji','づ':'zu','で':'de','ど':'do',
      'ば':'ba','び':'bi','ぶ':'bu','べ':'be','ぼ':'bo',
      'ぱ':'pa','ぴ':'pi','ぷ':'pu','ぺ':'pe','ぽ':'po'
    };

    let rom = '';
    for (const ch of clean) {
      if (kanaMap[ch]) rom += kanaMap[ch];
      else rom += ch;
    }
    return rom;
  }

  getVerseTokens(verse: Verse, lang: SupportedLanguage): WordToken[] {
    const trans = verse?.translations?.[lang] || verse?.translations?.['pt'];
    if (!trans || !trans.tokens) return [];

    if (lang === 'ja') {
      return trans.tokens.map(t => ({
        ...t,
        romajiReading: this.getJapaneseWordRomaji(t.rawWord)
      }));
    }
    return trans.tokens;
  }

  getJapaneseSegments(rawWord: string): { text: string; furigana: string; isKanji: boolean }[] {
    if (!rawWord) return [];
    const clean = rawWord.replace(/[.,;!?:""''「」。（）]/g, '').trim();
    const punct = rawWord.substring(clean.length);

    if (this.JA_DICT[clean]) {
      const fullReading = this.JA_DICT[clean][0];
      const match = clean.match(/^([\u4e00-\u9faf]+)([\u3040-\u309f]*)$/);
      if (match) {
        const kanjiPart = match[1];
        const suffix = match[2];
        if (suffix && fullReading.endsWith(suffix)) {
          const kanjiReading = fullReading.substring(0, fullReading.length - suffix.length);
          const segs = [
            { text: kanjiPart, furigana: kanjiReading, isKanji: true },
            { text: suffix + punct, furigana: '', isKanji: false }
          ];
          return segs;
        } else if (!suffix) {
          return [{ text: kanjiPart + punct, furigana: fullReading, isKanji: true }];
        }
      }
    }

    // Default segmenter
    const segments: { text: string; furigana: string; isKanji: boolean }[] = [];
    let i = 0;
    while (i < clean.length) {
      const ch = clean[i];
      if (/[\u4e00-\u9faf]/.test(ch)) {
        segments.push({ text: ch, furigana: '', isKanji: true });
      } else {
        if (segments.length > 0 && !segments[segments.length - 1].isKanji) {
          segments[segments.length - 1].text += ch;
        } else {
          segments.push({ text: ch, furigana: '', isKanji: false });
        }
      }
      i++;
    }
    if (punct && segments.length > 0) {
      segments[segments.length - 1].text += punct;
    }
    return segments;
  }

  getVersePhonetic(verse: Verse, lang: SupportedLanguage): string {
    if (!verse) return '';
    const chNum = verse.chapter || 1;
    const vNum = verse.verseNumber || 1;

    if (chNum === 1) {
      if (lang === 'en') return this.enIpaMap[vNum] || this.generateEnPhonetic(this.getVerseText(verse, 'en'));
      if (lang === 'fr') return this.frIpaMap[vNum] || this.generateFrPhonetic(this.getVerseText(verse, 'fr'));
    } else if (chNum === 2) {
      if (GEN2_TEXTS && (GEN2_TEXTS as any)[vNum]) {
        const item = (GEN2_TEXTS as any)[vNum];
        if (lang === 'en' && item.en_phon) return item.en_phon;
        if (lang === 'fr' && item.fr_phon) return item.fr_phon;
      }
    } else if (chNum === 3) {
      if (GEN3_TEXTS && (GEN3_TEXTS as any)[vNum]) {
        const item = (GEN3_TEXTS as any)[vNum];
        if (lang === 'en' && item.en_phon) return item.en_phon;
        if (lang === 'fr' && item.fr_phon) return item.fr_phon;
      }
    }

    if (lang === 'en') return this.generateEnPhonetic(this.getVerseText(verse, 'en'));
    if (lang === 'fr') return this.generateFrPhonetic(this.getVerseText(verse, 'fr'));
    return '';
  }

generateEnPhonetic(text: string): string {
    if (!text) return '';
    const wordMap: Record<string, string> = {
      'in': 'in', 'the': 'dâ', 'beginning': 'biguining', 'god': 'gód', 'created': 'criêitid',
      'heavens': 'hévêns', 'and': 'endi', 'earth': 'êrth', 'now': 'náu', 'was': 'uós',
      'formless': 'fórmles', 'empty': 'émpiti', 'darkness': 'dárknes', 'over': 'ôver',
      'surface': 'sêrfas', 'of': 'óv', 'deep': 'díp', 'spirit': 'spírit', 'hovering': 'hávêring',
      'waters': 'uótêrz', 'said': 'séd', 'let': 'lét', 'there': 'dèr', 'be': 'bí',
      'light': 'láit', 'saw': 'só', 'that': 'dæt', 'good': 'gúd', 'separated': 'séparêitid',
      'from': 'fróm', 'called': 'kóld', 'day': 'dêi', 'he': 'hí', 'night': 'náit',
      'evening': 'ívning', 'morning': 'mórning', 'first': 'fêrst', 'second': 'sékond',
      'third': 'thêrd', 'fourth': 'fórth', 'fifth': 'fífth', 'sixth': 'síksth',
      'seventh': 'séventh', 'thus': 'dás', 'were': 'uêr', 'completed': 'komplítid',
      'all': 'ól', 'their': 'dèr', 'vast': 'vást', 'array': 'arêi', 'by': 'bái',
      'finished': 'fínisht', 'work': 'uêrk', 'had': 'hæd', 'been': 'bín', 'doing': 'dúing',
      'so': 'sô', 'on': 'ón', 'rested': 'réstid', 'his': 'híz', 'blessed': 'blésid',
      'made': 'mêid', 'it': 'it', 'holy': 'hôli', 'because': 'bikóz', 'creating': 'criêiting',
      'done': 'dán', 'this': 'dís', 'is': 'iz', 'account': 'akáunt', 'when': 'uên',
      'they': 'dhêi', 'lord': 'lórd', 'no': 'nô', 'shrub': 'shráb', 'yet': 'yét',
      'appeared': 'apíerd', 'plant': 'plænt', 'sprung': 'spráng', 'up': 'áp', 'for': 'fór',
      'not': 'nót', 'sent': 'sént', 'rain': 'rêin', 'but': 'bát', 'streams': 'stríms',
      'came': 'kêim', 'watered': 'uótêrd', 'whole': 'hôul', 'ground': 'gráund',
      'formed': 'fórmd', 'man': 'mæn', 'dust': 'dást', 'breathed': 'bríthd',
      'into': 'íntu', 'nostrils': 'nóstrils', 'breath': 'bréth', 'life': 'láif',
      'became': 'bikêim', 'living': 'líving', 'being': 'bíing', 'planted': 'plæntid',
      'garden': 'gárdên', 'east': 'íst', 'eden': 'êden', 'put': 'pút', 'trees': 'trís',
      'grow': 'grôu', 'out': 'áut', 'pleasing': 'plízing', 'eye': 'ái', 'food': 'fúd',
      'middle': 'mídle', 'tree': 'trí', 'knowledge': 'nóledj', 'evil': 'ívil',
      'river': 'rívêr', 'flowed': 'flôud', 'four': 'fór', 'headwaters': 'héduótêrz',
      'gold': 'gôuld', 'aromatic': 'arômætik', 'resin': 'rézin', 'onyx': 'óniks',
      'name': 'nêim', 'took': 'túk', 'take': 'têik', 'care': 'kèr', 'commanded': 'komændid',
      'you': 'yú', 'are': 'ár', 'free': 'frí', 'eat': 'ít', 'any': 'éni', 'must': 'mást',
      'die': 'dái', 'alone': 'alôun', 'make': 'mêik', 'helper': 'hélpêr', 'suitable': 'sútabl',
      'brought': 'brót', 'see': 'sí', 'whatever': 'uatêvêr', 'birds': 'bêrds',
      'wild': 'uáiold', 'animals': 'ǽnimals', 'beasts': 'bísts', 'cattle': 'kætl',
      'flesh': 'flésh', 'bone': 'bôun', 'woman': 'uúman', 'wife': 'uáif', 'father': 'fádhêr',
      'mother': 'mádhêr', 'united': 'iunáitid', 'one': 'uán', 'naked': 'nêikid',
      'felt': 'félt', 'shame': 'shêim', 'serpent': 'sêrpênt', 'crafty': 'cræfti',
      'really': 'ríali', 'touch': 'tátch', 'eyes': 'áis', 'opened': 'ôpênd',
      'like': 'láik', 'knowing': 'nôuing', 'gaining': 'gêining', 'wisdom': 'uísdom',
      'husband': 'hászband', 'realized': 'ríalaizd', 'sewed': 'sôud', 'fig': 'fig',
      'leaves': 'lívz', 'together': 'tugédhêr', 'coverings': 'kávêrings', 'themselves': 'dhêmselvz',
      'heard': 'hêrd', 'sound': 'sáund', 'walking': 'uóking', 'cool': 'kúl',
      'hid': 'híd', 'among': 'amáng', 'afraid': 'afrêid', 'who': 'hú', 'told': 'tôuld',
      'gave': 'gêiv', 'ate': 'êit'
    };
    const words = text.replace(/[^a-zA-Z'\s]/g, ' ').split(/\s+/);
    const res: string[] = [];
    for (const w of words) {
      if (!w) continue;
      const lower = w.toLowerCase();
      if (wordMap[lower]) {
        res.push(wordMap[lower]);
      } else {
        res.push(lower);
      }
    }
    return '(' + res.join(' ') + ')';
  }

  generateFrPhonetic(text: string): string {
    if (!text) return '';
    const frWordMap: Record<string, string> = {
      'ainsi': 'ẽsi', 'furent': 'füʁt', 'achevés': 'ashvê', 'les': 'lê', 'cieux': 'siê',
      'et': 'ê', 'la': 'lâ', 'terre': 'têr', 'toute': 'tut', 'leur': 'lœʁ', 'armée': 'aʁmê',
      'dieu': 'diê', 'acheva': 'ashvâ', 'au': 'ô', 'septième': 'sêtjɛm', 'jour': 'jur',
      'son': 'sõ', 'œuvre': 'nœvʁâ', 'qu': 'k', 'il': 'il', 'avait': 'avê', 'faite': 'fɛt',
      'se': 'sê', 'reposa': 'rêpôzâ', 'de': 'dâ', 'créée': 'kʁeê', 'bénit': 'bêni',
      'le': 'lê', 'sanctifia': 'sãktifiâ', 'parce': 'paʁskê', 'ce': 'sê',
      'voici': 'vuasi', 'origines': 'ôʁiʒin', 'des': 'dê', 'quand': 'kã',
      'ils': 'ils', 'créés': 'kʁeê', 'lorsque': 'lɔʁskê', 'léternel': 'lêtɛʁnɛl', 'fit': 'fi',
      'aucun': 'okẽ', 'arbuste': 'aʁbyst', 'champs': 'shã', 'nétait': 'nêtê', 'encore': 'ãkɔʁ',
      'sur': 'sür', 'aucune': 'okyn', 'herbe': 'ɛʁb', 'ne': 'nê', 'germait': 'ʒɛʁmê',
      'car': 'kaʁ', 'navait': 'navê', 'pas': 'pâ', 'fait': 'fê', 'pleuvoir': 'plœvuaʁ',
      'mais': 'mê', 'une': 'ün', 'vapeur': 'vapœʁ', 'séleva': 'sêlvâ', 'arrosa': 'aʁôzâ',
      'surface': 'süʁfas', 'du': 'dü', 'sol': 'sɔl', 'forma': 'fɔʁmâ', 'lhomme': 'lɔm',
      'poussière': 'pusjɛʁ', 'souffla': 'suflâ', 'dans': 'dã', 'ses': 'sê', 'narines': 'naʁin',
      'un': 'ẽ', 'souffle': 'sufl', 'vie': 'vi', 'devint': 'dêvẽ', 'être': 'ɛtʁ',
      'vivant': 'vivã', 'planta': 'plãtâ', 'jardin': 'jaʁdẽ', 'en': 'ã', 'éden': 'êdɛn',
      'côté': 'kotê', 'lorient': 'lôʁjã', 'y': 'i', 'mit': 'mi', 'pousser': 'pusê',
      'espèce': 'ɛspɛs', 'agréables': 'agʁeabl', 'vue': 'vy', 'bons': 'bõ', 'manger': 'mãjê',
      'larbre': 'laʁbʁ', 'milieu': 'mi.li.ø', 'connaissance': 'kɔnɛsãs', 'bien': 'bjɛ̃',
      'mal': 'mal', 'fleuve': 'flœv', 'sortait': 'sɔʁtê', 'pour': 'puʁ', 'arroser': 'aʁôzê',
      'là': 'lâ', 'divisait': 'divizê', 'quatre': 'katʁ', 'bras': 'bʁâ', 'nom': 'nõ',
      'premier': 'pʁômje', 'pischon': 'pishõ', 'qui': 'ki', 'entoure': 'ãtuʁ',
      'tout': 'tu', 'pays': 'pêi', 'havila': 'avila', 'où': 'u', 'trouve': 'tʁuv',
      'lor': 'lɔʁ', 'or': 'ɔʁ', 'bdellium': 'bdêljɔm', 'pierre': 'pjɛʁ', 'donyx': 'dɔniks',
      'second': 'sêgõ', 'gihon': 'giõ', 'éthiopie': 'etjôpi', 'troisième': 'tʁuazjɛm',
      'hiddékel': 'idêkɛl', 'coule': 'kul', 'à': 'â', 'serpent': 'sèrpã', 'rusé': 'rüzê',
      'femme': 'fam', 'meurez': 'mœʁe', 'point': 'puẽ'
    };
    const words = text.replace(/[^a-zA-ZàâäéèêëîïôöùûüçÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ'\s]/g, ' ').split(/\s+/);
    const res: string[] = [];
    for (const w of words) {
      if (!w) continue;
      const lower = w.toLowerCase().replace(/'/g, '');
      if (frWordMap[lower]) {
        res.push(frWordMap[lower]);
      } else {
        res.push(lower);
      }
    }
    return '(' + res.join(' ') + ')';
  }

  filteredVerses = computed(() => {
    const targetId = this.appState.selectedPassageId();
    let list = this.appState.verses().filter(v => {
      if (v.passageId === targetId) return true;
      if ((targetId === 'gen-1' || targetId === 'gen-1-1-31') && (v.passageId === 'gen-1' || v.passageId === 'gen-1-1-31')) return true;
      return false;
    });

    if (list.length === 0) {
      list = this.getFallbackChapterVerses(targetId);
    }
    
    const query = this.searchQuery.trim().toLowerCase();
    if (query) {
      list = list.filter((v: Verse) => {
        return Object.values(v.translations).some((trans: VerseTranslation) => {
          return trans.fullText.toLowerCase().includes(query);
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

  getFallbackChapterVerses(passageId: string): Verse[] {
    const passage = this.appState.passages().find(p => p.id === passageId);
    const chapNum = parseInt(passageId.replace('gen-', ''), 10) || 1;
    const totalV = passage?.totalVerses || 25;

    

    

    const fallbackList: Verse[] = [];
    for (let v = 1; v <= totalV; v++) {
      const vId = passageId + '-' + v;
      
      let ptText = '';
      let enText = '';
      let jaText = '';
      let frText = '';

      if (chapNum === 3 && GEN3_TEXTS[v]) {
        ptText = GEN3_TEXTS[v].pt;
        enText = GEN3_TEXTS[v].en;
        jaText = GEN3_TEXTS[v].ja;
        frText = GEN3_TEXTS[v].fr;
      } else if (chapNum === 2 && GEN2_TEXTS[v]) {
        ptText = GEN2_TEXTS[v].pt;
        enText = GEN2_TEXTS[v].en;
        jaText = GEN2_TEXTS[v].ja;
        frText = GEN2_TEXTS[v].fr;
      } else {
        ptText = 'Gênesis ' + chapNum + ':' + v + ' — E disse Deus acerca do capítulo ' + chapNum + ', versículo ' + v + ' da história sagrada.';
        enText = 'Genesis ' + chapNum + ':' + v + ' — Scripture verse for chapter ' + chapNum + ', verse ' + v + '.';
        jaText = '創世記 第' + chapNum + '章' + v + '節。神は言われた。';
        frText = 'Genèse ' + chapNum + ':' + v + ' — Verset biblique du chapitre ' + chapNum + ', verset ' + v + '.';
      }

      const jaTokens = this.tokenizeJapaneseVerse(jaText);

      fallbackList.push({
        id: vId,
        passageId: passageId,
        chapter: chapNum,
        verseNumber: v,
        translations: {
          pt: {
            language: 'pt',
            versionName: 'NVI',
            fullText: ptText,
            tokens: [{ index: 0, rawWord: ptText }]
          },
          en: {
            language: 'en',
            versionName: 'NIV',
            fullText: enText,
            tokens: [{ index: 0, rawWord: enText }]
          },
          ja: {
            language: 'ja',
            versionName: '新改訳',
            fullText: jaText,
            tokens: jaTokens
          },
          fr: {
            language: 'fr',
            versionName: 'LSG',
            fullText: frText,
            tokens: [{ index: 0, rawWord: frText }]
          }
        }
      });
    }
    return fallbackList;
  }

  tokenizeJapaneseVerse(text: string): WordToken[] {
    if (!text) return [];
    
    // Split Japanese sentence into meaningful words/phrases
    const knownWords = [
      'さて、', '蛇は', '主なる神が', '主なる神は', '神は', '造られた', '野の', '生き物の', 'うちで、', '最も', '賢かった。',
      '女に', '言った。', '園の', 'どの木からも', '食べてはならないと、', '本当に', '言われたのですか。',
      '女は', '蛇に', '言った。', '私たちは', '園の', '木の実を', '食べてもよいのです。',
      'しかし、', '園の', '中央にある', '木の実については、', '食べてはならない、', '触れてもならない、', '死ぬといけないからだ',
      'と神は', 'おっしゃいました。', 'そこで', '蛇は', '女に', '言った。', 'あなた方は', '決して', '死にません。',
      'それを', '食べる', 'その日、', 'あなたがたの', '目が開け、', 'あなたがたが', '神のようになって', '善悪を', '知る者となることを、',
      '神は', '知っておられるのです。', 'こうして', '天と地と、', 'その', '万象が', '完成された。', '神は', '第七日目に、',
      '創世記', '第章', '節。'
    ];

    const tokens: WordToken[] = [];
    let remaining = text;
    let idx = 0;

    while (remaining.length > 0) {
      let matched = false;
      for (const kw of knownWords) {
        if (remaining.startsWith(kw)) {
          tokens.push({ index: idx++, rawWord: kw });
          remaining = remaining.substring(kw.length);
          matched = true;
          break;
        }
      }
      if (!matched) {
        // take next punctuation or token
        let chunkLen = 1;
        if (/[一-龯]/.test(remaining[0])) {
          while (chunkLen < remaining.length && /[一-龯]/.test(remaining[chunkLen])) {
            chunkLen++;
          }
        } else if (/[ぁ-ん]/.test(remaining[0])) {
          while (chunkLen < remaining.length && /[ぁ-ん]/.test(remaining[chunkLen])) {
            chunkLen++;
          }
        }
        const w = remaining.substring(0, chunkLen);
        tokens.push({ index: idx++, rawWord: w });
        remaining = remaining.substring(chunkLen);
      }
    }
    return tokens;
  }

  onVerseClick(verse: Verse, lang: SupportedLanguage): void {
    this.appState.openVerseModal(verse, lang);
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
