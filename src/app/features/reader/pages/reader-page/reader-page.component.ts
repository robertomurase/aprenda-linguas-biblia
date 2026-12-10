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
            <button class="btn-toggle" [class.active]="appState.showRomaji()" (click)="appState.toggleRomaji()">
              あ ROMAJI
            </button>
            <button class="btn-toggle" [class.active]="appState.showFurigana()" (click)="appState.toggleFurigana()">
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
            
            <!-- JAPANESE WORD BOX WITH RUBY FURIGANA ONLY ON KANJI AND CLEAN ROMAJI -->
            <div *ngIf="lang === 'ja'" class="ja-word-box" (click)="onTokenClick(t, lang)">
              <div class="ja-chars-row" [class.has-concept]="t.conceptId">
                <ng-container *ngFor="let seg of getJapaneseSegments(t.rawWord)">
                  <ruby *ngIf="seg.isKanji && appState.showFurigana(); else plainSeg">
                    {{ seg.text }}<rt>{{ seg.furigana }}</rt>
                  </ruby>
                  <ng-template #plainSeg>{{ seg.text }}</ng-template>
                </ng-container>
              </div>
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
      align-items: flex-end;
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
      padding: 0.1rem 0.25rem;
      border-radius: 4px;
      margin: 0.15rem 0.15rem;
      vertical-align: bottom;
    }
    .ja-word-box:hover { background: #fef3c7; }
    .ja-chars-row {
      font-size: 1.05rem;
      font-weight: 700;
      line-height: 1.2;
      display: inline-flex;
      align-items: flex-end;
    }
    .ja-chars-row.has-concept {
      border-bottom: 2px solid #f59e0b;
    }
    ruby {
      display: inline-flex;
      flex-direction: column-reverse;
      align-items: center;
      line-height: 1;
    }
    rt {
      font-size: 0.62rem;
      color: #92400e;
      font-weight: 600;
      line-height: 1;
      margin-bottom: 2px;
    }
    .ja-romaji {
      font-size: 0.72rem;
      color: #475569;
      font-weight: 600;
      line-height: 1.1;
      margin-top: 2px;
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

  getJapaneseSegments(rawWord: string): { text: string; furigana: string; isKanji: boolean }[] {
    if (!rawWord) return [];
    
    const clean = rawWord.replace(/[.,;!?:""''「」。（）]/g, '').trim();
    const punct = rawWord.substring(clean.length);

    const KANJI_DICT: Record<string, string> = {
      '初': 'はじめ', '神': 'かみ', '天': 'てん', '地': 'ち', '創': 'そう', '造': 'ぞう',
      '形': 'かたち', '何': 'なに', '大': 'おお', '水': 'みず', '上': 'うえ', '霊': 'れい',
      '動': 'うご', '仰': 'おお', '光': 'ひかり', '良': 'よ', '見': 'み', '分': 'わけ',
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
      '初めに': ['はじめに', 'Hajimeni'],
      '神は': ['かみは', 'Kamiwa'],
      '神の': ['かみの', 'Kamino'],
      '神が': ['かみが', 'Kamiga'],
      '神を': ['かみを', 'Kamiwo'],
      '神に': ['かみに', 'Kamini'],
      '神と': ['かみと', 'Kamito'],
      '神': ['かみ', 'Kami'],
      '言われた。': ['いわれた。', 'Iwareta.'],
      '言われた': ['いわれた', 'Iwareta'],
      '私は、': ['わたしは、', 'Watashiwa,'],
      '私は': ['わたしは', 'Watashiwa'],
      '私': ['わたし', 'Watashi'],
      '天と': ['てんと', 'Tento'],
      '天の': ['てんの', 'Tenno'],
      '天に': ['てんに', 'Tenni'],
      '天': ['てん', 'Ten'],
      '地を': ['ちを', 'Chiwo'],
      '地は': ['ちは', 'Chiwa'],
      '地に': ['ちに', 'Chini'],
      '地の': ['ちの', 'Chino'],
      '地': ['ち', 'Chi'],
      '全地の': ['ぜんちの', 'Zenchino'],
      '全地': ['ぜんち', 'Zenchi'],
      '創造した': ['そうぞうした', 'Sozoshita'],
      '創造された': ['そうぞうされた', 'Sozosareta'],
      '創造し': ['そうぞうし', 'Sozoshi'],
      '創造': ['そうぞう', 'Sozo'],
      '形がなく': ['かたちがなく', 'Katachiganaku'],
      '形が': ['かたちが', 'Katachiga'],
      '形': ['かたち', 'Katachi'],
      '何もなかった': ['なにもなかった', 'Nanimonakatta'],
      '何も': ['なにも', 'Nanimo'],
      '大水の': ['おおみずの', 'Omizuno'],
      '大水': ['おおみず', 'Omizu'],
      '上を': ['うえを', 'uewo'],
      '上に': ['うえに', 'ueni'],
      '上': ['うえ', 'ue'],
      '霊が': ['れいが', 'Reiga'],
      '霊': ['れい', 'Rei'],
      '水の': ['みずの', 'Mizuno'],
      '水は': ['みずは', 'Mizuwa'],
      '水に': ['みずに', 'Mizuni'],
      '水と': ['みずと', 'Mizuto'],
      '水': ['みず', 'Mizu'],
      '動いていた': ['うごいていた', 'Ugoiteita'],
      '仰せられた': ['おおせられた', 'Oserareta'],
      '光があれ': ['ひかりがあれ', 'Hikarigaare'],
      '光があった': ['ひかりがあった', 'Hikarigaatta'],
      '光を': ['ひかりを', 'Hikariwo'],
      '光と': ['ひかりと', 'Hikarito'],
      '光る': ['ひかる', 'Hikaru'],
      '光': ['ひかり', 'Hikari'],
      '良しと': ['よしと', 'Yoshito'],
      '見られた': ['みられた', 'Mirareta'],
      '分けられた': ['分けられた', 'Wakerareta'],
      '分けよ': ['分けよ', 'Wakeyo'],
      '分けさせられた': ['分けさせられた', 'Wakesaserareta'],
      '分ける': ['わける', 'Wakeru'],
      '昼と': ['ひると', 'Hiruto'],
      '昼を': ['ひるを', 'Hiruwo'],
      '昼': ['ひる', 'Hiru'],
      '名づけられた': ['なづけられた', 'Nadukerareta'],
      '名づけ': ['なづけ', 'Naduke'],
      '夜と': ['よると', 'Yoruto'],
      '夜を': ['よるを', 'Yoruwo'],
      '夜': ['よる', 'Yoru'],
      '夕があり': ['ゆうがあり', 'Yugaari'],
      '夕': ['ゆう', 'Yu'],
      '朝があった': ['あさがあった', 'Asagaatta'],
      '朝': ['あさ', 'Asa'],
      '第一日': ['だいいちにち', 'Daiichinichi'],
      '第二日': ['だいににち', 'Daininichi'],
      '第三日': ['だいさんにち', 'Daisannichi'],
      '第四日': ['だいよんにち', 'Daiyonnichi'],
      '第五日': ['だいごにち', 'Daigonichi'],
      '第六日': ['だいろくにち', 'Dairokunichi'],
      '大空が': ['おおぞらが', 'Ozoraga'],
      '大空を': ['おおぞらを', 'Ozorawo'],
      '大空に': ['おおぞらに', 'Ozorani'],
      '大空の': ['おおぞらの', 'Ozorano'],
      '大空': ['おおぞら', 'Ozora'],
      '間をつくり': ['あいだをつくり', 'Aidawotsukuri'],
      '間を': ['あいだを', 'Aidawo'],
      '下': ['した', 'shita'],
      '一所に': ['いっしょに', 'Isshoni'],
      '集まり': ['あつまり', 'Atsumari'],
      '集まった': ['あつまった', 'Atsumatta'],
      '現れよ': ['あらわれよ', 'Arawareyo'],
      '陸と': ['りくと', 'Rikuto'],
      '所を': ['ところを', 'Tokorowo'],
      '海と': ['うみと', 'Umito'],
      '海の': ['うみの', 'Umino'],
      '海に': ['うみに', 'Umini'],
      '海': ['うみ', 'Umi'],
      '植物を': ['しょくぶつを', 'Shokubutsuwo'],
      '植物': ['しょくぶつ', 'Shokubutsu'],
      '種を': ['たねを', 'Tanewo'],
      '種のある': ['たねのある', 'Tanenoaru'],
      '種': ['たね', 'Tane'],
      '生じる': ['しょうじる', 'Shojiru'],
      '草': ['くさ', 'Kusa'],
      '実を結ぶ': ['みをむすぶ', 'Miwomusubu'],
      '実を': ['みを', 'Miwo'],
      '果樹を': ['かじゅを', 'Kajuwo'],
      '果樹': ['かじゅ', 'Kaju'],
      '種類に': ['しゅるいに', 'Shuruini'],
      '生ぜよ': ['しょうぜよ', 'Shozeyo'],
      '生じさせた': ['しょうじさせた', 'Shojisaseta'],
      '木を': ['きを', 'Kiwo'],
      '木': ['き', 'Ki'],
      '物があって': ['ものがあって', 'Monogaatte'],
      '物となり': ['ものとなり', 'Monotonari'],
      '物を': ['ものを', 'Monowo'],
      '物には': ['ものには', 'Mononiwa'],
      '物': ['もの', 'Mono'],
      '季節': ['きせつ', 'Kisetsu'],
      '年の': ['としの', 'Toshino'],
      '日': ['ひ', 'Hi'],
      '照らせ': ['てらせ', 'Terase'],
      '照らさせ': ['てらさせ', 'Terasase'],
      '二つの': ['ふたつの', 'Futatsuno'],
      '大きな': ['おおきな', 'Okina'],
      '造られた': ['つくられた', 'Tsukurareta'],
      '造ろう': ['つくろう', 'Tsukuro'],
      '司らせ': ['つかさどらせ', 'Tsukasadorase'],
      '司らせられた': ['つかさどらせられた', 'Tsukasadorasereata'],
      '小さい': ['ちいさい', 'Chiisai'],
      'ほうの': ['ほうの', 'hono'],
      '星を': ['ほしを', 'Hoshiwo'],
      '星': ['ほし', 'Hoshi'],
      '置き': ['おき', 'Oki'],
      '生き物の': ['いきものの', 'Ikimonono'],
      '生き物を': ['いきものを', 'Ikimonowo'],
      '生き物': ['いきもの', 'Ikimono'],
      '群れを': ['むれを', 'Murewo'],
      '群がり': ['むらがり', 'Muragari'],
      '群がる': ['むらがる', 'Muragaru'],
      '鳥は': ['とりは', 'Toriwa'],
      '鳥': ['とり', 'Tori'],
      '飛べ': ['とべ', 'Tobe'],
      '獣と': ['けものと', 'Kemonoto'],
      '獣を': ['けものを', 'Kemonowo'],
      '獣': ['けもの', 'Kemono'],
      '動く': ['うごく', 'Ugoku'],
      '翼のある': ['つばさのある', 'Tsubasanoaru'],
      '祝福して': ['しゅくふくして', 'Shukufukushite'],
      '祝福された': ['しゅくふくされた', 'Shukufukusareta'],
      '生めよ': ['うめよ', 'Umeyo'],
      '増えよ': ['ふえよ', 'Fueyo'],
      '満ちよ': ['みちよ', 'Michiyo'],
      '家畜や': ['かちくや', 'Kachikuya'],
      '家畜を': ['かちくを', 'Kachikuwo'],
      '家畜': ['かちく', 'Kachiku'],
      '従えよ': ['したがえよ', 'Shitagaeyo'],
      '人': ['ひと', 'Hito'],
      '男と女': ['おとことおんな', 'Otokotoonna'],
      'ご自身': ['ごじしん', 'Gojishin'],
      '全体': ['ぜんたい', 'Zentai'],
      '治めさせよう': ['おさめさせよう', 'Osamesaseyo'],
      '治めよ': ['おさめよ', 'Osameyo'],
      '与える': ['あたえる', 'Ataeru'],
      '食物': ['しょくもつ', 'Shokumotsu'],
      '緑の': ['みどりの', 'Midorino'],
      '非常に': ['ひじょうに', 'Hijoni'],
      '良かった': ['よかった', 'Yokatta'],
      'すべて': ['すべて', 'Subete'],
      'やみが': ['やみが', 'Yamiga'],
      'やみ': ['やみ', 'Yami'],
      'すると': ['すると', 'suruto'],
      'それらは': ['それらは', 'sorerawa'],
      'そのようになった': ['そのようになった', 'sonoyoninatta']
    };

    if (JA_DICT[clean]) return JA_DICT[clean];

    for (const [k, v] of Object.entries(JA_DICT)) {
      if (clean.includes(k)) {
        const furigana = clean.replace(k, v[0]);
        const romaji = clean.replace(k, v[1]).trim();
        return [furigana, romaji];
      }
    }

    const KANJI_CHAR_MAP: Record<string, [string, string]> = {
      '初': ['はじめ', 'Hajime'], '神': ['かみ', 'Kami'], '天': ['てん', 'Ten'],
      '地': ['ち', 'Chi'], '創': ['そう', 'So'], '造': ['ぞう', 'zo'],
      '形': ['かたち', 'Katachi'], '何': ['なに', 'Nani'], '大': ['おお', 'O'],
      '水': ['みず', 'Mizu'], '上': ['うえ', 'ue'], '霊': ['れい', 'Rei'],
      '動': ['うご', 'Ugo'], '仰': ['おお', 'O'], '光': ['ひかり', 'Hikari'],
      '良': ['よ', 'Yo'], '見': ['み', 'Mi'], '分': ['わけ', 'Wake'],
      '昼': ['ひる', 'Hiru'], '名': ['な', 'Na'], '夜': ['よる', 'Yoru'],
      '夕': ['ゆう', 'Yu'], '朝': ['あさ', 'Asa'], '日': ['にち', 'nichi'],
      '空': ['ぞら', 'zora'], '間': ['あいだ', 'aida'], '下': ['した', 'shita'],
      '一': ['いっ', 'is'], '所': ['しょ', 'sho'], '集': ['あつ', 'Atsu'],
      '現': ['あらわ', 'Arawa'], '陸': ['りく', 'Riku'], '海': ['うみ', 'Umi'],
      '植': ['しょく', 'Shoku'], '物': ['ぶつ', 'butsu'], '種': ['たね', 'Tane'],
      '生': ['しょう', 'Sho'], '草': ['くさ', 'Kusa'], '実': ['み', 'Mi'],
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
      '常': ['じょう', 'jo']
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
    rReading = rReading.replace(/[　-龯]/g, '').trim();

    return [fReading || clean, rReading || ''];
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

    let tokens: WordToken[] = [];
    if (trans.tokens && trans.tokens.length > 1 && !trans.tokens.some(t => t.rawWord.length > 12)) {
      tokens = trans.tokens;
    } else {
      tokens = this.splitTextToTokens(trans.fullText, lang);
    }

    if (lang !== 'ja') {
      const singleWordTokens: WordToken[] = [];
      let idx = 0;
      for (const tok of tokens) {
        const parts = tok.rawWord.split(/\s+/).filter(p => p.trim().length > 0);
        for (const p of parts) {
          singleWordTokens.push({
            index: idx++,
            rawWord: p,
            conceptId: tok.conceptId ? tok.conceptId : this.detectConcept(p, lang)
          });
        }
      }
      tokens = singleWordTokens;
    } else {
      tokens.forEach(t => {
        const [f, r] = this.getJapaneseReadings(t.rawWord);
        if (f) t.furiganaReading = f;
        if (r) t.romajiReading = r;
      });
    }

    return tokens;
  }

  splitTextToTokens(trans.fullText, lang);
    }

    if (lang === 'ja') {
      tokens.forEach(t => {
        const [f, r] = this.getJapaneseReadings(t.rawWord);
        if (f) t.furiganaReading = f;
        if (r) t.romajiReading = r;
      });
    }

    return tokens;
  }

  splitTextToTokens(fullText: string, lang: SupportedLanguage): WordToken[] {
    if (!fullText) return [];

    if (lang === 'ja') {
      const pattern = new RegExp(
        '(' +
        '初めに|神は|神の|神が|神を|神に|神と|神|' +
        '言われた。|言われた|私は、|私は|私|' +
        '天と|天の|天に|天|全地の|全地|' +
        '面にある|面|果実を|果実|結ぶすべての|結ぶ|' +
        '地を|地は|地に|地の|地|' +
        '創造した|創造された|創造し|創造|' +
        '形がなく|形が|形|何もなかった|何も|なかった|' +
        'やみが|やみ|大水の|大水|' +
        '水の|水は|水に|水と|水|' +
        '上を|上に|上|下|' +
        '霊が|霊|動いていた|あり|' +
        '仰せられた|光があれ|光があった|光を|光と|光る|光|' +
        '良しと|見られた|見よ。|見よ|分けられた|分けよ|分けさせられた|分ける|' +
        '昼と|昼を|昼|名づけられた|名づけ|夜と|夜を|夜|' +
        '夕があり|夕|朝があった|朝|' +
        '第一日|第二日|第三日|第四日|第五日|第六日|' +
        '大空が|大空を|大空に|大空の|大空|' +
        '間をつくり|間を|一所に|集まり|集まった|現れよ|陸と|所を|海と|海の|海に|海|' +
        '植物を|植物|種を|種のある|種|生じる|草|実を結ぶ|実を|果樹を|果樹|種類に|生ぜよ|生じさせた|木を|木|' +
        '物があって|物となり|物を|物には|物|季節|年の|日|照らせ|照らさせ|二つの|大きな|造られた|造ろう|司らせ|司らせられた|小さい|ほうの|星を|星|置き|' +
        '生き物の|生き物を|生き物|群れを|群がり|群がる|鳥は|鳥|飛べ|獣と|獣を|獣|動く|翼のある|祝福して|祝福された|生めよ|増えよ|満ちよ|家畜や|家畜を|家畜|従えよ|人|男と女|ご自身|全体|治めさせよう|治めよ|与える|与えた。|与えた|食物|緑の|非常に|良かった|すべて|' +
        'すると|それらは|そのようになった|' +
        'となる。|となる|あなたがたの|あなた|方に|方|' +
        '[\\u4e00-\\u9faf]+[\\u3040-\\u309f]*[はがのちにをとでやへ]?|' +
        '[\\u3040-\\u309f]+|' +
        '[「」『』。、！？]' +
        ')[「」『』。、！？]?', 'g'
      );

      const matches = fullText.match(pattern);
      if (matches && matches.length > 0) {
        return matches.map((w, idx) => ({
          index: idx,
          rawWord: w,
          conceptId: this.detectConcept(w, 'ja')
        }));
      }

      const parts = fullText.split(/([。、\\s]+)/).filter(p => p.trim().length > 0);
      return parts.map((w, idx) => ({
        index: idx,
        rawWord: w,
        conceptId: this.detectConcept(w, 'ja')
      }));
    }

    const words = fullText.split(/\\s+/).filter(w => w.trim().length > 0);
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
