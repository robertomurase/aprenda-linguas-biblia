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
      
      <!-- TOP CONTROL PANEL -->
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

      <!-- VERSES LIST RENDERING -->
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
              🔊 Ouvir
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
                    <ng-template #plainSeg>{{ seg.text }}</ng-template>
                  </ng-container>
                </div>
                <div *ngIf="appState.showRomaji() && t.romajiReading" class="ja-romaji-below">
                  {{ t.romajiReading }}
                </div>
              </div>
            </ng-container>
          </div>

          <!-- OTHER LANGUAGES: FULL TEXT SENTENCE WITH PHONETIC PRONUNCIATION BELOW -->
          <div *ngIf="lang !== 'ja'" class="verse-non-ja-container">
            <div class="verse-full-text" [attr.lang]="lang">
              {{ getVerseText(verse, lang) }}
            </div>
            <div class="verse-pronunciation-card">
              <div class="pron-row phonetic-row">
                <span class="pron-tag tag-ipa">Pronúncia</span>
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
      gap: 0.4rem 0.35rem;
      line-height: 1.3;
    }

    .ja-word-box {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      padding: 0.15rem 0.25rem;
      border-radius: 6px;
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
    }

    ruby {
      display: inline-flex;
      flex-direction: column-reverse;
      align-items: center;
      line-height: 1;
    }

    rt {
      font-size: 0.65rem;
      color: #92400e;
      font-weight: 700;
      line-height: 1;
      margin-bottom: 2px;
    }

    .ja-romaji-below {
      font-size: 0.75rem;
      font-weight: 700;
      color: #2563eb;
      line-height: 1.1;
      margin-top: 3px;
      font-family: system-ui, -apple-system, sans-serif;
    }

    /* NON-JAPANESE FULL VERSE TYPOGRAPHY */
    .verse-non-ja-container {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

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
      padding: 0.5rem 0.75rem;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }

    .pron-row {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
    }

    .pron-tag {
      font-size: 0.65rem;
      font-weight: 800;
      padding: 0.15rem 0.4rem;
      border-radius: 4px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      white-space: nowrap;
      margin-top: 0.1rem;
    }
    .tag-ipa { background: #f1f5f9; color: #334155; }

    .pron-val {
      font-size: 0.88rem;
      font-weight: 600;
      line-height: 1.45;
    }
    .ipa-val {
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
    const trans = verse?.translations?.[lang] || verse?.translations?.['pt'];
    return trans?.fullText || '';
  }

  getVerseTokens(verse: Verse, lang: SupportedLanguage): WordToken[] {
    const trans = verse?.translations?.[lang] || verse?.translations?.['pt'];
    if (!trans) return [];

    const rawTokens = trans.tokens || [];
    if (lang === 'ja') {
      return rawTokens.map(t => {
        const [f, r] = this.getJapaneseReadings(t.rawWord);
        return {
          ...t,
          furiganaReading: f,
          romajiReading: r
        };
      });
    }
    return rawTokens;
  }

  getJapaneseSegments(rawWord: string): { text: string; furigana: string; isKanji: boolean }[] {
    if (!rawWord) return [];
    
    const clean = rawWord.replace(/[.,;!?:""''「」。（）]/g, '').trim();
    const punct = rawWord.substring(clean.length);

    const KANJI_DICT: Record<string, string> = {
      '初': 'はじめ', '神': 'かみ', '天': 'てん', '地': 'ち', '創': 'そう', '造': 'ぞう',
      '形': 'かたち', '何': 'なに', '大': 'おお', '水': 'みず', '上': 'うえ', '霊': 'れい',
      '動': 'うご', '仰': 'おお', '光': 'ひかり', '良': 'よ', '見': 'み', '分': '分け',
      '昼': 'ひる', '名': 'な', '夜': 'よる', '夕': 'ゆう', '朝': 'あさ', '日': 'にち',
      '空': 'ぞら', '間': 'あいだ', '下': 'した', '一': 'いっ', '所': 'しょ', '集': 'あつ',
      '現': 'あらわ', '陸': 'りく', '海': 'うみ', '植': 'しょく', '物': 'ぶつ', '種': 'たね',
      '生': 'しょう', '草': 'くさ', '実': 'み', '結': 'むす', '果': 'か', '樹': 'じゅ',
      '類': 'るい', '木': 'き', '年': 'とし', '照': 'てら', '二': 'ふた', '司': 'つかさ',
      '小': 'ちい', '星': 'ほし', '置': 'お', '群': 'むれ', '鳥': 'とり', '飛': 'と',
      '獣': 'けもの', '翼': 'つばさ', '祝': 'しゅく', '福': 'ふく', '満': 'み', '家': 'か',
      '畜': 'ちく', '従': 'したが', '人': 'ひと', '男': 'おとこ', '女': 'おんな', '身': 'じしん',
      '治': 'おさ', '与': 'あた', '食': 'しょく', '緑': 'みどり', '全': 'ぜん', '非': 'ひ',
      '常': 'じょう', '私': 'わたし', '言': 'い', '面': 'おもて'
    };

    const COMPOUND_DICT: Record<string, [string, string][]> = {
      '第一日': [['第', 'だい'], ['一', 'いち'], ['日', 'にち']],
      '第二日': [['第', 'だい'], ['二', 'に'], ['日', 'にち']],
      '第三日': [['第', 'だい'], ['三', 'さん'], ['日', 'にち']],
      '第四日': [['第', 'だい'], ['四', 'よん'], ['日', 'にち']],
      '第五日': [['第', 'だい'], ['五', 'ご'], ['日', 'にち']],
      '第六日': [['第', 'だい'], ['六', 'ろく'], ['日', 'にち']],
      '大空': [['大', 'おお'], ['空', 'ぞら']],
      '一所': [['一', 'いっ'], ['所', 'しょ']],
      '植物': [['植', 'しょく'], ['物', 'ぶつ']],
      '果樹': [['果', 'か'], ['樹', 'じゅ']],
      '種類': [['種', 'しゅ'], ['類', 'るい']],
      '季節': [['季', 'き'], ['節', 'せつ']],
      '二つ': [['二', 'ふた'], ['つ', '']],
      '生き物': [['生', 'い'], ['き', ''], ['物', 'もの']],
      '祝福': [['祝', 'しゅく'], ['福', 'ふく']],
      '家畜': [['家', 'か'], ['畜', 'ちく']],
      'ご自身': [['ご', ''], ['自', 'じ'], ['身', 'しん']],
      '全体': [['全', 'ぜん'], ['体', 'たい']],
      '食物': [['食', 'しょく'], ['物', 'もつ']],
      '全地': [['全', 'ぜん'], ['地', 'ち']],
      '非常': [['非', 'ひ'], ['常', 'じょう']],
      '大水': [['大', 'おお'], ['水', 'みず']],
      '創造': [['創', 'そう'], ['造', 'ぞう']],
      '男と女': [['男', 'おとこ'], ['と', ''], ['女', 'おんな']]
    };

    const segments: { text: string; furigana: string; isKanji: boolean }[] = [];
    let i = 0;
    while (i < clean.length) {
      let foundCompound = false;
      for (const comp in COMPOUND_DICT) {
        if (clean.substring(i).startsWith(comp)) {
          for (const [ch, f] of COMPOUND_DICT[comp]) {
            const isK = /[一-龯]/.test(ch);
            segments.push({ text: ch, furigana: isK ? f : '', isKanji: isK });
          }
          i += comp.length;
          foundCompound = true;
          break;
        }
      }
      if (foundCompound) continue;

      const ch = clean[i];
      if (/[一-龯]/.test(ch)) {
        const f = KANJI_DICT[ch] || '';
        segments.push({ text: ch, furigana: f, isKanji: true });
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

  private getJapaneseReadings(rawWord: string): [string, string] {
    if (!rawWord) return ['', ''];
    const clean = rawWord.replace(/[.,;!?:""''「」。（）]/g, '').trim();
    if (!clean) return ['', ''];

    const JA_DICT: Record<string, [string, string]> = {
      '初めに': ['はじめに', 'Hajime ni'],
      '神は': ['かみは', 'Kami wa'],
      '神の': ['かみの', 'Kami no'],
      '神が': ['かみが', 'Kami ga'],
      '神を': ['かみを', 'Kami wo'],
      '神に': ['かみに', 'Kami ni'],
      '神と': ['かみと', 'Kami to'],
      '神': ['かみ', 'Kami'],
      '言われた。': ['いわれた。', 'Iwareta.'],
      '言われた': ['いわれた', 'Iwareta'],
      '天と': ['てんと', 'Ten to'],
      '天の': ['てんの', 'Ten no'],
      '天に': ['てんに', 'Ten ni'],
      '天': ['てん', 'Ten'],
      '地を': ['ちを', 'Chi wo'],
      '地は': ['ちは', 'Chi wa'],
      '地に': ['ちに', 'Chi ni'],
      '地の': ['ちの', 'Chi no'],
      '地': ['ち', 'Chi'],
      '全地の': ['ぜんちの', 'Zenchi no'],
      '全地': ['ぜんち', 'Zenchi'],
      '創造した': ['そうぞうした', 'Sōzō shita'],
      '創造された': ['そうぞうされた', 'Sōzō sareta'],
      '創造': ['そうぞう', 'Sōzō'],
      '形がなく': ['かたちがなく', 'Katachi ga naku'],
      '何もなかった': ['なにもなかった', 'Nani mo nakatta'],
      '大水の': ['おおみずの', 'Ōmizu no'],
      '上を': ['うえを', 'ue wo'],
      '上に': ['うえに', 'ue ni'],
      '霊が': ['れいが', 'Rei ga'],
      '水の': ['みずの', 'Mizu no'],
      '水の上に': ['みずのうえに', 'Mizu no ue ni'],
      '水の上を': ['みずのうえを', 'Mizu no ue wo'],
      '動いていた': ['うごいていた', 'Ugokite ita'],
      '仰せられた': ['おおせられた', 'Ōserareta'],
      '光があれ': ['ひかりがあれ', 'Hikari ga are'],
      '光があった': ['ひかりがあった', 'Hikari ga atta'],
      '光を': ['ひかりを', 'Hikari wo'],
      '光と': ['ひかりと', 'Hikari to'],
      '光る': ['ひかる', 'Hikaru'],
      '良しと': ['よしと', 'Yoshi to'],
      '見られた': ['みられた', 'Mirareta'],
      '分けられた': ['わけられた', 'Wakerareta'],
      '分けよ': ['わけよ', 'Wakeyo'],
      '昼と': ['ひると', 'Hiru to'],
      '昼を': ['ひるを', 'Hiru wo'],
      '名づけられた': ['なづけられた', 'Nadukerareta'],
      '夜と': ['よると', 'Yoru to'],
      '夜を': ['よるを', 'Yoru wo'],
      '夕があり': ['ゆうがあり', 'Yū ga ari'],
      '朝があった': ['あさがあった', 'Asa ga atta'],
      '第一日': ['だいいちにち', 'Dai-ichi nichi'],
      '第二日': ['だいににち', 'Dai-ni nichi'],
      '第三日': ['だいさんにち', 'Dai-san nichi'],
      '第四日': ['だいよんにち', 'Dai-yon nichi'],
      '第五日': ['だいごにち', 'Dai-go nichi'],
      '第六日': ['だいろくにち', 'Dai-roku nichi'],
      '大空が': ['おおぞらが', 'Ōzora ga'],
      '大空を': ['おおぞらを', 'Ōzora wo'],
      '大空の': ['おおぞらの', 'Ōzora no'],
      '大空': ['おおぞら', 'Ōzora'],
      '一所に': ['いっしょに', 'Issho ni'],
      '集まった': ['あつまった', 'Atsumatta'],
      '現れよ': ['あらわれよ', 'Arawareyo'],
      '陸と': ['りくと', 'Riku to'],
      '海と': ['うみと', 'Umi to'],
      '海の': ['うみの', 'Umi no'],
      '海': ['うみ', 'Umi'],
      '植物を': ['しょくぶつを', 'Shokubutsu wo'],
      '種のある': ['たねのある', 'Tane no aru'],
      '実を結ぶ': ['みをむすぶ', 'Mi wo musubu'],
      '果樹を': ['かじゅを', 'Kaju wo'],
      '木を': ['きを', 'Ki wo'],
      '物には': ['ものには', 'Mono ni wa'],
      '物を': ['ものを', 'Mono wo'],
      '物': ['もの', 'Mono'],
      '二つの': ['ふたつの', 'Futatsu no'],
      '大きな': ['おおきな', 'Ōkina'],
      '造られた': ['つくられた', 'Tsukurareta'],
      '造ろう': ['つくろう', 'Tsukurō'],
      '司らせ': ['つかさどらせ', 'Tsukasadorase'],
      '小さい': ['ちいさい', 'Chiisai'],
      'ほうの': ['ほうの', 'hō no'],
      '星を': ['ほしを', 'Hoshi wo'],
      '生き物を': ['いきものを', 'Ikimono wo'],
      '鳥は': ['とりは', 'Tori wa'],
      '獣と': ['けものと', 'Kemono to'],
      '祝福して': ['しゅくふくして', 'Shukufuku shite'],
      '生めよ': ['うめよ', 'Umeyo'],
      '増えよ': ['ふえよ', 'Fueyo'],
      '満ちよ': ['みちよ', 'Michiyo'],
      '家畜': ['かちく', 'Kachiku'],
      '従えよ': ['したがえよ', 'Shitagaeyo'],
      '人': ['ひと', 'Hito'],
      '男と女': ['おとことおんな', 'Otoko to onna'],
      '食物': ['しょくもつ', 'Shokumotsu'],
      '非常に': ['ひじょうに', 'Hijō ni'],
      '良かった': ['よかった', 'Yokatta'],
      'すべて': ['すべて', 'Subete'],
      'やみが': ['やみが', 'Yami ga'],
      'すると': ['すると', 'suruto']
    };

    if (JA_DICT[clean]) return JA_DICT[clean];

    const KANJI_CHAR_MAP: Record<string, [string, string]> = {
      '初': ['はじめ', 'Hajime'], '神': ['かみ', 'Kami'], '天': ['てん', 'Ten'],
      '地': ['ち', 'Chi'], '創': ['そう', 'Sō'], '造': ['ぞう', 'zō'],
      '形': ['かたち', 'Katachi'], '何': ['なに', 'Nani'], '大': ['おお', 'Ō'],
      '水': ['みず', 'Mizu'], '上': ['うえ', 'ue'], '霊': ['れい', 'Rei'],
      '動': ['うご', 'Ugo'], '仰': ['おお', 'Ō'], '光': ['ひかり', 'Hikari'],
      '良': ['よ', 'Yo'], '見': ['み', 'Mi'], '分': ['わけ', 'Wake'],
      '昼': ['ひる', 'Hiru'], '名': ['な', 'Na'], '夜': ['よる', 'Yoru'],
      '夕': ['ゆう', 'Yū'], '朝': ['あさ', 'Asa'], '日': ['にち', 'nichi'],
      '空': ['ぞら', 'zora'], '間': ['あいだ', 'aida'], '下': ['した', 'shita'],
      '一': ['いっ', 'is'], '所': ['しょ', 'sho'], '集': ['あつ', 'Atsu'],
      '現': ['あらわ', 'Arawa'], '陸': ['りく', 'Riku'], '海': ['うみ', 'Umi'],
      '植': ['しょく', 'Shoku'], '物': ['ぶつ', 'butsu'], '種': ['たね', 'Tane'],
      '生': ['しょう', 'Shō'], '草': ['くさ', 'Kusa'], '実': ['み', 'Mi'],
      '結': ['むす', 'musu'], '果': ['か', 'Ka'], '樹': ['じゅ', 'ju'],
      '類': ['るい', 'rui'], '木': ['き', 'Ki'], '年': ['とし', 'Toshi'],
      '照': ['てら', 'Tera'], '二': ['ふた', 'Futa'], '司': ['つかさ', 'Tsukasa'],
      '小': ['ちい', 'Chii'], '星': ['ほし', 'Hoshi'], '置': ['お', 'O'],
      '群': ['むれ', 'Mure'], '鳥': ['とり', 'Tori'], '飛': ['と', 'To'],
      '獣': ['けもの', 'Kemono'], '翼': ['つばさ', 'Tsubasa'], '祝': ['しゅく', 'Shuku'],
      '福': ['ふく', 'fuku'], '満': ['み', 'Mi'], '家': ['か', 'Ka'],
      '畜': ['ちく', 'chiku'], '従': ['したが', 'Shitaga'], '人': ['ひと', 'Hito'],
      '男': ['おとこ', 'Otoko'], '女': ['おんな', 'Onna'], '身': ['しん', 'shin'],
      '治': ['おさ', 'Osa'], '与': ['あた', 'Ata'], '食': ['しょく', 'Shoku'],
      '緑': ['みどり', 'Midori'], '全': ['ぜん', 'Zen'], '非': ['ひ', 'Hi'],
      '常': ['じょう', 'jō']
    };

    const KANA_MAP: Record<string, string> = {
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
      'ぱ':'pa','ぴ':'pi','ぷ':'pu','ぺ':'pe','ぽ':'po',
      'っ':'','ー':''
    };

    let fReading = '';
    let rReading = '';

    for (const ch of clean) {
      if (KANJI_CHAR_MAP[ch]) {
        fReading += KANJI_CHAR_MAP[ch][0];
        rReading += KANJI_CHAR_MAP[ch][1];
      } else if (KANA_MAP[ch]) {
        fReading += ch;
        rReading += KANA_MAP[ch];
      }
    }

    rReading = rReading.replace(/\s+/g, ' ').trim();
    return [fReading || clean, rReading || ''];
  }

  getVersePhonetic(verse: Verse, lang: SupportedLanguage): string {
    const text = this.getVerseText(verse, lang);
    if (!text) return '—';

    const cleanText = text.replace(/[.,;:!?()"''«»「」『』\u3001\u3002、。]/g, '').trim().toLowerCase();
    return `/${cleanText}/`;
  }

  filteredVerses = computed(() => {
    let list = this.appState.verses().filter(v => v.passageId === this.appState.selectedPassageId());
    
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
