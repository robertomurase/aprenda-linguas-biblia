import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppStateService } from '../../../../core/services/app-state.service';
import { SpeechService } from '../../../../core/services/speech.service';

import { Verse, SupportedLanguage, VerseTranslation, WordToken } from '../../../../core/models/bible.model';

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
              placeholder="Buscar versículo por texto ou pronúncia..."
              class="input-search">
          </div>

          <div class="toggles-group">
            <button class="btn-toggle" [class.active]="appState.showRomaji()" (click)="appState.toggleRomaji()">
              あ ROMAJI
            </button>
            <button class="btn-toggle" [class.active]="appState.showFurigana()" (click)="appState.toggleFurigana()">
              ふりがな FURIGANA
            </button>

            <!-- QUICK AUDIO SPEED PILLS IN TOOLBAR -->
            <div class="speed-pills-bar">
              <span class="speed-bar-label">🔊 Áudio:</span>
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

      <!-- TEMPLATE REUSÁVEL: VERSE RENDERING -->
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
            <div *ngIf="lang !== 'pt' && getVersePhonetic(verse, lang)" class="verse-pronunciation-card">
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

    .speed-pills-bar {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      padding: 0.25rem 0.5rem;
      border-radius: 8px;
    }
    .speed-bar-label {
      font-size: 0.72rem;
      font-weight: 800;
      color: #475569;
      margin-right: 0.25rem;
    }
    .btn-speed-pill {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 4px;
      padding: 0.15rem 0.4rem;
      font-size: 0.7rem;
      font-weight: 700;
      color: #334155;
      cursor: pointer;
    }
    .btn-speed-pill.active {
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
      border-color: #cbd5e1;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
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

    .plain-seg {
      line-height: 1;
      display: inline-block;
    }

    .ja-romaji-below {
      font-size: 0.75rem;
      font-weight: 700;
      color: #2563eb;
      margin-top: 2px;
      line-height: 1;
      white-space: nowrap;
    }

    /* OTHER LANGUAGES TYPOGRAPHY */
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
      gap: 0.25rem;
    }

    .pron-row {
      display: flex;
      align-items: center;
    }

    .ipa-val {
      color: #334155;
      font-size: 0.85rem;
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

  getJapaneseSegments(rawWord: string): { text: string; furigana: string; isKanji: boolean }[] {
    if (!rawWord) return [];
    
    const clean = rawWord.replace(/[.,;!?:""''「」。（）]/g, '').trim();
    const punct = rawWord.substring(clean.length);

    // KANJI_DICT with precise okurigana-aware furigana readings
    const KANJI_DICT: Record<string, string> = {
      '初': 'はじ', '神': 'かみ', '天': 'てん', '地': 'ち', '創': 'そう', '造': 'つく',
      '形': 'かたち', '何': 'なに', '大': 'おお', '水': 'みず', '上': 'うえ', '霊': 'れい',
      '動': 'うご', '仰': 'おお', '光': 'ひかり', '良': 'よ', '見': 'み', '分': 'わ',
      '昼': 'ひる', '名': 'な', '夜': 'よる', '夕': 'ゆう', '朝': 'あさ', '日': 'にち',
      '空': 'ぞら', '間': 'あいだ', '下': 'した', '一': 'いっ', '所': 'しょ', '集': 'あつ',
      '現': 'あらわ', '陸': 'りく', '海': 'うみ', '植': 'しょく', '物': 'もの', '種': 'たね',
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
      '創造': [['創', 'そう'], ['造', 'ぞう']],
      '大空': [['大', 'おお'], ['空', 'ぞら']],
      '一所': [['一', 'いっ'], ['所', 'しょ']],
      '植物': [['植', 'しょく'], ['物', 'ぶつ']],
      '果樹': [['果', 'か'], ['樹', 'じゅ']],
      '種類': [['種', 'しゅ'], ['類', 'るい']],
      '季節': [['季', 'き'], ['節', 'せつ']],
      '祝福': [['祝', 'しゅく'], ['福', 'ふく']],
      '家畜': [['家', 'か'], ['畜', 'ちく']],
      'ご自身': [['ご', ''], ['自', 'じ'], ['身', 'しん']],
      '全体': [['全', 'ぜん'], ['体', 'たい']],
      '食物': [['食', 'しょく'], ['物', 'もつ']],
      '全地': [['全', 'ぜん'], ['地', 'ち']],
      '非常': [['非', 'ひ'], ['常', 'じょう']],
      '大水': [['大', 'おお'], ['水', 'みず']],
      '男と女': [['男', 'おとこ'], ['と', ''], ['女', 'おんな']]
    };

    const segments: { text: string; furigana: string; isKanji: boolean }[] = [];
    let i = 0;
    while (i < clean.length) {
      let foundComp = false;
      for (const comp in COMPOUND_DICT) {
        if (clean.substring(i).startsWith(comp)) {
          for (const [ch, f] of COMPOUND_DICT[comp]) {
            const isK = /[一-龯]/.test(ch);
            segments.push({ text: ch, furigana: isK ? f : '', isKanji: isK });
          }
          i += comp.length;
          foundComp = true;
          break;
        }
      }
      if (foundComp) continue;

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

  getJapaneseWordRomaji(rawWord: string): string {
    if (!rawWord) return '';
    const clean = rawWord.replace(/[.,;!?:""''「」。（）]/g, '').trim();
    if (!clean) return '';

    const DICT: Record<string, string> = {
      '初めに': 'Hajime ni',
      '神は': 'Kami wa',
      '神の': 'Kami no',
      '神が': 'Kami ga',
      '神を': 'Kami wo',
      '神に': 'Kami ni',
      '神と': 'Kami to',
      '神': 'Kami',
      '言われた。': 'Iwareta.',
      '言われた': 'Iwareta',
      '私は、': 'Watashi wa,',
      '私は': 'Watashi wa',
      '私': 'Watashi',
      '天と': 'Ten to',
      '天の': 'Ten no',
      '天に': 'Ten ni',
      '天': 'Ten',
      '地を': 'Chi wo',
      '地は': 'Chi wa',
      '地に': 'Chi ni',
      '地の': 'Chi no',
      '地': 'Chi',
      '全地の': 'Zenchi no',
      '全地': 'Zenchi',
      '創造した': 'Sōzō shita',
      '創造された': 'Sōzō sareta',
      '創造し': 'Sōzō shi',
      '創造': 'Sōzō',
      '形がなく': 'Katachi ga naku',
      '形が': 'Katachi ga',
      '形': 'Katachi',
      '<ctrl42>mo nakatta': 'Nani mo nakatta',
      '何もなかった': 'Nani mo nakatta',
      '何も': 'Nani mo',
      '大水の': 'Ōmizu no',
      '大水': 'Ōmizu',
      '上を': 'ue wo',
      '上に': 'ue ni',
      '上': 'ue',
      '霊が': 'rei ga',
      '霊': 'rei',
      '水の': 'mizu no',
      '水は': 'mizu wa',
      '水に': 'mizu ni',
      '水と': 'mizu to',
      '水': 'mizu',
      '動いていた': 'ugokite ita',
      '仰せられた': 'ōserareta',
      '光があれ': 'hikari ga are',
      '光があった': 'hikari ga atta',
      '光を': 'hikari wo',
      '光と': 'hikari to',
      '光る': 'hikaru',
      '光': 'hikari',
      '良しと': 'yoshi to',
      '見られた': 'mirareta',
      '分けられた': 'wakerareta',
      '分けよ': 'wakeyo',
      '分けさせられた': 'wakesaserareta',
      '分ける': 'wakeru',
      '昼と': 'hiru to',
      '昼を': 'hiru wo',
      '昼': 'hiru',
      '名づけられた': 'nadukerareta',
      '名づけ': 'naduke',
      '夜と': 'yoru to',
      '夜を': 'yoru wo',
      '夜': 'yoru',
      '夕があり': 'yū ga ari',
      '夕': 'yū',
      '朝があった': 'asa ga atta',
      '朝': 'asa',
      '第一日': 'Dai-ichi nichi',
      '第二日': 'Dai-ni nichi',
      '第三日': 'Dai-san nichi',
      '第四日': 'Dai-yon nichi',
      '第五日': 'Dai-go nichi',
      '第六日': 'Dai-roku nichi',
      '大空が': 'ōzora ga',
      '大空を': 'ōzora wo',
      '大空に': 'ōzora ni',
      '大空の': 'ōzora no',
      '大空': 'ōzora',
      '間をつくり': 'aida wo tsukuri',
      '間を': 'aida wo',
      '下': 'shita',
      '一所に': 'issho ni',
      '集まり': 'atsumari',
      '集まった': 'atsumatta',
      '現れよ': 'arawareyo',
      '陸と': 'riku to',
      '所を': 'tokoro wo',
      '海と': 'umi to',
      '海の': 'umi no',
      '海に': 'umi ni',
      '海': 'umi',
      '植物を': 'shokubutsu wo',
      '植物': 'shokubutsu',
      '種を': 'tane wo',
      '種のある': 'tane no aru',
      '種': 'tane',
      '生じる': 'shōjiru',
      '草': 'kusa',
      '実を結ぶ': 'mi wo musubu',
      '実を': 'mi wo',
      '果樹を': 'kaju wo',
      '果樹': 'kaju',
      '種類に': 'shurui ni',
      '生ぜよ': 'shōzeyo',
      '生じさせた': 'shōjisaseta',
      '木を': 'ki wo',
      '木': 'ki',
      '物があって': 'mono ga atte',
      '物となり': 'mono tonari',
      '物を': 'mono wo',
      '物에는': 'mono ni wa',
      '物には': 'mono ni wa',
      '物': 'mono',
      '季節': 'kisetsu',
      '年の': 'toshi no',
      '日': 'hi',
      '照らせ': 'terase',
      '照らさせ': 'terasase',
      '二つの': 'futatsu no',
      '大きな': 'ōkina',
      '造られた': 'tsukurareta',
      '造ろう': 'tsukurō',
      '司らせ': 'tsukasadorase',
      '司らせられた': 'tsukasadorasereata',
      '小さい': 'chiisai',
      'ほうの': 'hō no',
      '星を': 'hoshi wo',
      '星': 'hoshi',
      '置き': 'oki',
      '生き物の': 'ikimono no',
      '生き物を': 'ikimono wo',
      '生き物': 'ikimono',
      '群れを': 'mure wo',
      '群がり': 'muragari',
      '群がる': 'muragaru',
      '鳥は': 'tori wa',
      '鳥': 'tori',
      '飛べ': 'tobe',
      '獣と': 'kemono to',
      '獣を': 'kemono wo',
      '獣': 'kemono',
      '動く': 'ugoku',
      '翼のある': 'tsubasa no aru',
      '祝福して': 'shukufuku shite',
      '祝福された': 'shukufuku sareta',
      '生めよ': 'umeyo',
      '増えよ': 'fueyo',
      '満ちよ': 'michiyo',
      '家畜や': 'kachiku ya',
      '家畜を': 'kachiku wo',
      '家畜': 'kachiku',
      '従えよ': 'shitagaeyo',
      '人': 'hito',
      '男と女': 'otoko to onna',
      'ご自身': 'go-jishin',
      '全体': 'zentai',
      '治めさせよう': 'osamesaseyō',
      '治めよ': 'osameyo',
      '与える': 'ataeru',
      '食物': 'shokumotsu',
      '緑の': 'midori no',
      '非常に': 'hijō ni',
      '良かった': 'yokatta',
      'すべて': 'subete',
      'やみが': 'yami ga',
      'やみ': 'yami',
      'すると': 'suruto',
      'それらは': 'sorera wa',
      ' battlefield ': '',
      'そのようになった': 'sono yō ni natta'
    };

    if (DICT[clean]) return DICT[clean];
    return clean;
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

  getVersePhonetic(verse: Verse, lang: SupportedLanguage): string {
    if (lang === 'pt') return '';
    const vNum = verse?.verseNumber || 1;
    const enIpaMap: Record<number, string> = {
      1: "[ɪn ðə bɪˈɡɪn.ɪŋ ɡɒd kɹiːˈeɪ.tɪd ðə ˈhɛv.ənz ænd ði ɜːθ]",
      2: "[naʊ ði ɜːθ wɒz ˈfɔːm.ləs ænd ˈɛm.pti, ˈdɑːk.nəs wɒz ˈəʊ.və ðə ˈsɜː.fɪs əv ðə diːp]",
      3: "[ænd ɡɒd sɛd, lɛt ðɛə biː laɪt, ænd ðɛə wɒz laɪt]",
      4: "[ɡɒd sɔː ðæt ðə laɪt wɒz ɡʊd, ænd hiː se.pə.ɹeɪ.tɪd ðə laɪt frɒm ðə ˈdɑːk.nəs]",
      5: "[ɡɒd kɔːld ðə laɪt deɪ, ænd ðə ˈdɑːk.nəs hiː kɔːld naɪt. ænd ðɛə wɒz ˈiːv.nɪŋ, ænd ðɛə wɒz ˈmɔː.nɪŋ]",
      6: "[ænd ɡɒd sɛd, lɛt ðɛə biː ə vaʊlt bɪˈtwiːn ðə ˈwɔː.təz tʊ se.pə.ɹeɪt ˈwɔː.tə frɒm ˈwɔː.tə]",
      7: "[səʊ ɡɒd meɪd ðə vaʊlt ænd se.pə.ɹeɪ.tɪd ðə ˈwɔː.tə ˈʌn.də ðə vaʊlt frɒm ðə ˈwɔː.tə əˈbʌv ɪt]",
      8: "[ɡɒd kɔːld ðə vaʊlt skaɪ. ænd ðɛə wɒz ˈiːv.nɪŋ, ænd ðɛə wɒz ˈmɔː.nɪŋ—ðə sɛk.ənd deɪ]",
      9: "[ænd ɡɒd sɛd, lɛt ðə ˈwɔː.tə ˈʌn.də ðə skaɪ biː ɡæð.əd tʊ wʌn pleɪs, ænd lɛt dry ɡraʊnd əˈpɪə]",
      10: "[ɡɒd kɔːld ðə dry ɡraʊnd lænd, ænd ðə ɡæð.əd ˈwɔː.təz hiː kɔːld siːz. ænd ɡɒd sɔː ðæt ɪt wɒz ɡʊd]"
    };
    const frIpaMap: Record<number, string> = {
      1: "[o kɔ.mɑ̃s.mɑ̃, djø kʁe.a le sjø e la tɛʁ]",
      2: "[la tɛʁ etɛ ɛ̃.fɔʁm e vid; il i avɛ dɛ te.nɛbʁ a la syʁ.fas də l‿a.bim]",
      3: "[djø di: kə la ly.mjɛʁ swa! e la ly.mjɛʁ fy]",
      4: "[djø vi kə la ly.mjɛʁ etɛ bɔn; e djø se.pa.ʁa la ly.mjɛʁ d‿avɛk le te.nɛbʁ]",
      5: "[djø a.pə.la la ly.mjɛʁ ʒuʁ, e il a.pə.la le te.nɛbʁ nyi. e il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃]",
      6: "[djø di: k‿il j aje œ̃ fɛʁ.ma.mɑ̃ ɑ̃.tʁə le z.o, e qu‿il se.pa.ʁa le z.o d‿avɛk le z.o]",
      7: "[e djø fi le fɛʁ.ma.mɑ̃, e il se.pa.ʁa le z.o ki sɔ̃t au-də.su dy fɛʁ.ma.mɑ̃]",
      8: "[djø a.pə.la le fɛʁ.ma.mɑ̃ sjɛl. e il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: sə fy le se.kɔ̃ ʒuʁ]",
      9: "[djø di: kə le z.o ki sɔ̃t au-də.su dy sjɛl se ʁas.sɑ̃blɛ̃t ɑ̃ œ̃ sœl ly, e kə le sɛk pa.ʁɛs]",
      10: "[djø a.pə.la le sɛk tɛʁ, e il a.pə.la le ʁas.sɛm.blə.mɑ̃ des z.o mɛʁ. djø vi kə s‿etɛ bɔ̃]"
    };

    if (lang === 'en') return enIpaMap[vNum] || '[ɪn ðə bɪˈɡɪn.ɪŋ ɡɒd kɹiːˈeɪ.tɪd ðə ˈhɛv.ənz ænd ði ɜːθ]';
    if (lang === 'fr') return frIpaMap[vNum] || '[o kɔ.mɑ̃s.mɑ̃, djø kʁe.a le sjø e la tɛʁ]';
    return '';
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
