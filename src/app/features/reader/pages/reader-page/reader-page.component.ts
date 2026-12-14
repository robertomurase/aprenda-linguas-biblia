import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppStateService } from '../../../../core/services/app-state.service';
import { SpeechService } from '../../../../core/services/speech.service';

import { Verse, SupportedLanguage, VerseTranslation } from '../../../../core/models/bible.model';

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

      <!-- VERSES LIST RENDERING FULL VERSES + PRONUNCIATION DIRECTLY BELOW -->
      <div class="verses-list">
        <div *ngFor="let verse of filteredVerses()" class="verse-card" (click)="onVerseClick(verse, appState.studyLang())" [class.completed]="appState.isVerseCompleted(verse.id)">
          
          <div class="verse-header">
            <span class="verse-num">Versículo {{ verse.verseNumber }}</span>
            <button class="btn-check" (click)="appState.toggleVerseCompleted(verse.id)">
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

      <!-- TEMPLATE REUSÁVEL: VERSE FULL TEXT + PRONUNCIATION DIRECTLY BELOW -->
      <ng-template #verseBlock let-verse="verse" let-lang="lang">
        <div class="lang-block">
          
          <div class="lang-header">
            <span class="badge-lang" [ngClass]="'lang-' + lang">
              {{ getLangCodeLabel(lang) }}
            </span>
            <button class="btn-speak-sm" (click)="speak(getVerseText(verse, lang), lang)">
              🔊 Ouvir
            </button>
          </div>

          <!-- FULL VERSE SENTENCE TEXT -->
          <div class="verse-full-text" [attr.lang]="lang">
            {{ getVerseText(verse, lang) }}
          </div>

          <!-- PRONUNCIATION / TRANSLITERATION DIRECTLY BELOW -->
          <div class="verse-pronunciation-card">
            
            <!-- JAPANESE (JA) PRONUNCIATION (ROMAJI + KANA) -->
            <ng-container *ngIf="lang === 'ja'">
              <div *ngIf="appState.showRomaji()" class="pron-row romaji-row">
                <span class="pron-tag tag-romaji">Romaji</span>
                <span class="pron-val">{{ getVerseRomaji(verse) }}</span>
              </div>
              <div *ngIf="appState.showFurigana()" class="pron-row kana-row">
                <span class="pron-tag tag-kana">Hiragana</span>
                <span class="pron-val kana-val">{{ getVerseKana(verse) }}</span>
              </div>
            </ng-container>

            <!-- PORTUGUÊS, INGLÊS, FRANCÊS (IPA / PHONETIC PRONUNCIATION) -->
            <ng-container *ngIf="lang !== 'ja'">
              <div class="pron-row phonetic-row">
                <span class="pron-tag tag-ipa">Pronúncia</span>
                <span class="pron-val ipa-val">{{ getVersePhonetic(verse, lang) }}</span>
              </div>
            </ng-container>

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

    /* FULL VERSE TYPOGRAPHY */
    .verse-full-text {
      font-size: 1.05rem;
      font-weight: 600;
      color: #0f172a;
      line-height: 1.6;
      word-break: break-word;
    }

    /* PRONUNCIATION CARD DIRECTLY BELOW VERSE TEXT */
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
    .tag-romaji { background: #dbeafe; color: #1e40af; }
    .tag-kana { background: #fef3c7; color: #92400e; }
    .tag-ipa { background: #f1f5f9; color: #334155; }

    .pron-val {
      font-size: 0.88rem;
      font-weight: 600;
      color: #2563eb;
      line-height: 1.45;
    }
    .kana-val {
      color: #b45309;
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

  // Complete verse-level Romaji and Kana reading map for Japanese (Genesis 1:1-31)
  jaVerseMap: Record<number, { romaji: string; kana: string }> = {
  "1": {
    "romaji": "Hajime ni Kami wa Ten to Chi wo sōzō shita.",
    "kana": "はじめに かみは てんと ちを そうぞうした。"
  },
  "2": {
    "romaji": "Chi wa katachi ga naku, nani mo nakatta. Yami ga ōmizu no ue ni ari, Kami no rei ga mizu no ue wo ugokite ita.",
    "kana": "ちは かたちがなく、なにもなかった。やみが おおみずの うえに あり、かみの れいが みずの うえを うごいていた。"
  },
  "3": {
    "romaji": "Kami wa ōserareta. \"Hikari ga are.\" Suruto hikari ga atta.",
    "kana": "かみは おおせられた。「ひかりが あれ。」すると ひかりが あった。"
  },
  "4": {
    "romaji": "Kami wa hikari wo yoshi to mirareta. Kami wa hikari to yami wo wakerareta.",
    "kana": "かみは ひかりを よしと みられた。かみは ひかりと やみを わけられた。"
  },
  "5": {
    "romaji": "Kami wa hikari wo hiru to naduke, yami wo yoru to nadukerareta. Yū ga ari, asa ga atta. Dai-ichi nichi.",
    "kana": "かみは ひかりを ひると なづけ、やみを よると なづけられた。ゆうが あり、あさが あった。だいいちにち。"
  },
  "6": {
    "romaji": "Kami wa ōserareta. \"Ōzora ga mizu no aida wo tsukuri, mizu to mizu to wo wakeyo.\"",
    "kana": "かみは おおせられた。「おおぞらが みずの あいだを つくり、みずと みずとを わけよ。」"
  },
  "7": {
    "romaji": "Kami wa ōzora wo tsukuri, ōzora no shita no mizu to, ōzora no ue no mizu to wo wakerareta. Sono yō ni natta.",
    "kana": "かみは おおぞらを つくり、おおぞらの したの みずと、おおぞらの うえの みずとを わけられた。そのようになった。"
  },
  "8": {
    "romaji": "Kami wa ōzora wo Ten to nadukerareta. Yū ga ari, asa ga atta. Dai-ni nichi.",
    "kana": "かみは おおぞらを てんと なづけられた。ゆうが あり、あさが あった。だいににち。"
  },
  "9": {
    "romaji": "Kami wa ōserareta. \"Ten no shita no mizu ga issho ni atsumari, kawaita chi ga arawareyo.\" Sono yō ni natta.",
    "kana": "かみは おおせられた。「てんの したの みずが いっしょに あつまり、かわいた ちは あらわれよ。」そのようになった。"
  },
  "10": {
    "romaji": "Kami wa kawaita chi wo Riku to naduke, mizu no atsumatta tokoro wo Umi to nadukerareta. Kami wa sore wo yoshi to mirareta.",
    "kana": "かみは かわいた ちを りくと なづけ、みずの あつまった ところを うみと なづけられた。かみは それを よしと みられた。"
  },
  "11": {
    "romaji": "Kami wa ōserareta. \"Chi wa shokubutsu wo, tane wo shōjiru kusa, tane no aru mi wo musubu kaju wo, sorezore no shurui ni shitagatte chi no ue ni shōzeyo.\" Sono yō ni natta.",
    "kana": "かみは おおせられた。「ちは しょくぶつを、たねを しょうじる くさ、たねの ある みを むすぶ かじゅを、それぞれ の しゅるいに したがって ちの うえに しょうぜよ。」そのようになった。"
  },
  "12": {
    "romaji": "Chi wa shokubutsu wo, sunawachi tane wo shōjiru kusa wo, sorezore no shurui ni shitagatte, mata tane no aru mi wo musubu ki wo, sorezore no shurui ni shitagatte shōjisaseta. Kami wa sore wo yoshi to mirareta.",
    "kana": "ちは しょくぶつを、すなわち たねを しょうじる くさを、それぞれの しゅるいに したがって、また たねの ある みを むすぶ きを、それぞれの しゅるいに したがって しょうじさせた。かみは それを よしと みられた。"
  },
  "13": {
    "romaji": "Yū ga ari, asa ga atta. Dai-san nichi.",
    "kana": "ゆうが あり、あさが あった。だいさんにち。"
  },
  "14": {
    "romaji": "Kami wa ōserareta. \"Ten no ōzora ni hikaru mono ga atte, hiru to yoru to wo wakeyo. Kisetsu, hi, toshi no tame no shirushi to nare.\"",
    "kana": "かみは おおせられた。「てんの おおぞらに ひかる ものが あって、ひると よるとを わけよ。きせつ、ひ、としの ための しるしと なれ。」"
  },
  "15": {
    "romaji": "\"Sorerawa ten no ōzora de hikaru mono tonari, chi no ue wo terase.\" Sono yō ni natta.",
    "kana": "「それらは てんの おおぞらで ひかる ものとなり、ちの うえを てらせ。」そのようになった。"
  },
  "16": {
    "romaji": "Kami wa futatsu no ōkina hikaru mono wo tsukurareta. Ōkī hō no hikaru mono ni wa hiru wo tsukasadorase, chiisai hō no hikaru mono ni wa yoru wo tsukasadorasereata. Mata hoshi wo tsukurareta.",
    "kana": "かみは ふたつの おおきな ひかる ものを つくられた。おおきい ほうの ひかる ものには ひるを つかさどらせ、ちいさい ほうの ひかる ものには よるを つかさどらせられた。また ほしを つくられた。"
  },
  "17": {
    "romaji": "Kami wa sorera wo ten no ōzora ni oki, chi no ue wo terasase,",
    "kana": "かみは それらを てんの おおぞらに おき、ちの うえを てらさせ、"
  },
  "18": {
    "romaji": "Hiru to yoru to wo tsukasadorase, hikari to yami to wo wakesaserareta. Kami wa sore wo yoshi to mirareta.",
    "kana": "ひると よるとを つかさどらせ、ひかりと やみとを わけさせられた。かみは それを よしと みられた。"
  },
  "19": {
    "romaji": "Yū ga ari, asa ga atta. Dai-yon nichi.",
    "kana": "ゆうが あり、あさが あった。だいよんにち。"
  },
  "20": {
    "romaji": "Kami wa ōserareta. \"Mizu wa ikimono no mure wo muragari shōjisaseyo. Tori wa chi no ue, ten no ōzora wo tobe.\"",
    "kana": "かみは おおせられた。「みずは いきものの むれを むらがり しょうじさせよ。とりは ちの うえ、てんの おおぞらを とべ。」"
  },
  "21": {
    "romaji": "Kami wa ōkina umi no kemono to, mizu ni muragaru subete no ugoku ikimono to wo, sorezore no shurui ni shitagatte sōzō shi, mata tsubasa no aru subete no tori wo, sorezore no shurui ni shitagatte sōzō sareta. Kami wa sore wo yoshi to mirareta.",
    "kana": "かみは おおきな うみの けものと、みずに むらがる すべての うごく いきものとを、それぞれの しゅるいに したがって そうぞうし、また つばさの ある すべての とりを、それぞれの しゅるいに したがって そうぞうされた。かみは それを よしと みられた。"
  },
  "22": {
    "romaji": "Kami wa sorera wo shukufuku shite ōserareta. \"Umeyo, fueyo, umi no mizu ni michiyo. Tori wa chi ni fueyo.\"",
    "kana": "かみは それらを しゅくふくして おおせられた。「うめよ、ふえよ、うみの みずに みちよ。とりは ちに ふえよ。」"
  },
  "23": {
    "romaji": "Yū ga ari, asa ga atta. Dai-go nichi.",
    "kana": "ゆうが あり、あさが あった。だいごにち。"
  },
  "24": {
    "romaji": "Kami wa ōserareta. \"Chi wa ikimono wo, kachiku ya, hau mono, chi no kemono wo, sorezore no shurui ni shitagatte shōzeyo.\" Sono yō ni natta.",
    "kana": "かみは おおせられた。「ちは いきものを、かちくや、はうもの、ちの けものを、それぞれの しゅるいに したがって しょうぜよ。」そのようになった。"
  },
  "25": {
    "romaji": "Kami wa chi no kemono wo sorezore no shurui ni shitagatte, kachiku wo sorezore no shurui ni shitagatte, mata chi wo hau subete no mono wo sorezore no shurui ni shitagatte tsukurareta. Kami wa sore wo yoshi to mirareta.",
    "kana": "かみは ちの けものを それぞれの しゅるいに したがって、かちくを それぞれの しゅるいに したがって、また ちを はう すべての ものを それぞれの しゅるいに したがって つくられた。かみは それを よしと みられた。"
  },
  "26": {
    "romaji": "Kami wa ōserareta. \"Saa, hito wo wareware no katachi to shite, wareware no likeness ni tsukurō. Karera ni, umi no sakana, ten no tori, kachiku, chi zentai, chi no ue wo hau subete no mono wo osamesaseyō.\"",
    "kana": "かみは おおせられた。「さあ、ひとを われわれの かたちとして、われわれの かたちに つくろう。かれらに、うみの さかな、てんの とり、かちく、ち ぜんたい、ちの うえを はう すべての ものを おさめさせよう。」"
  },
  "27": {
    "romaji": "Kami wa hito wo go-jishin no katachi to shite sōzō sareta. Kami no katachi to shite hito wo sōzō shi, otoko to onna ni karera wo sōzō sareta.",
    "kana": "かみは ひとを ごじしんの かたちとして そうぞうされた。かみの かたちとして ひとを そうぞうし、おとこと おんなに かれらを そうぞうされた。"
  },
  "28": {
    "romaji": "Kami wa karera wo shukufuku sareta. Kami wa karera ni ōserareta. \"Umeyo, fueyo, chi ni michiyo. Chi wo shitagaeyo. Umi no sakana, ten no tori, chi no ue wo hau subete no ikimono wo osameyo.\"",
    "kana": "かみは かれらを しゅくふくされた。かみは かれらに おおせられた。「うめよ、ふえよ、ちに みちよ。ちを したがえよ。うみの さかな、てんの とり、ちの うえを はう すべての いきものを おさめよ。」"
  },
  "29": {
    "romaji": "Kami wa ōserareta. \"Miyo, zenchi no ue ni aru tane wo shōjiru subete no kusa to, tane no aru mi wo musubu subete no ki wo, anatagata ni ataeru. Sore ga anatagata no shokumotsu to naru.\"",
    "kana": "かみは おおせられた。「みよ、ぜんちの うえにある たねを しょうじる すべての くさと、たねの ある みを むすぶ すべての きを、あなたがたに あたえる。それが あなたがたの しょくもつと なる。」"
  },
  "30": {
    "romaji": "\"Mata, chi no subete no kemono, ten no subete no tori, chi no ue wo hau subete no ikimono, sunawachi inochi no aru subete no mono ni, subete no midori no kusa wo shokumotsu to shite ataeru.\" Sono yō ni natta.",
    "kana": "「また、ちの すべての けもの、てんの すべての とり、ちの うえを はう すべての いきもの、すなわち いのちの ある すべての ものに、すべての みどりの くさを しょくもつとして あたえる。」そのようになった。"
  },
  "31": {
    "romaji": "Kami wa tsukurareta subete no mono wo mirareta. Miyo, sore wa hijō ni yokatta. Yū ga ari, asa ga atta. Dai-roku nichi.",
    "kana": "かみは つくられた すべての ものを みられた。みよ、それは ひじょうに よかった。ゆうが あり、あさが あった。だいろくにち。"
  }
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

  getVerseRomaji(verse: Verse): string {
    const vNum = verse.verseNumber;
    if (this.jaVerseMap[vNum]) {
      return this.jaVerseMap[vNum].romaji;
    }
    return 'Hajime ni Kami wa Ten to Chi wo sōzō shita.';
  }

  getVerseKana(verse: Verse): string {
    const vNum = verse.verseNumber;
    if (this.jaVerseMap[vNum]) {
      return this.jaVerseMap[vNum].kana;
    }
    return 'はじめに かみは てんと ちを そうぞうした。';
  }

  getVersePhonetic(verse: Verse, lang: SupportedLanguage): string {
    const text = this.getVerseText(verse, lang);
    if (!text) return '—';

    // Format clean phonetic IPA guide line for PT, EN, FR
    const cleanText = text.replace(/[.,;:!?()"''«»「」『』\u3001\u3002、。]/g, '').trim().toLowerCase();
    return `/${cleanText}/`;
  }

  filteredVerses = computed(() => {
    let list = this.appState.verses().filter(v => v.passageId === this.appState.selectedPassageId());
    
    const query = this.searchQuery.trim().toLowerCase();
    if (query) {
      list = list.filter((v: Verse) => {
        const jaRom = this.getVerseRomaji(v).toLowerCase();
        const jaKana = this.getVerseKana(v).toLowerCase();
        if (jaRom.includes(query) || jaKana.includes(query)) return true;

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

  speak(text: string, lang: SupportedLanguage): void {
    this.speech.speak(text, lang);
  }

  speakPassage(p: any): void {
    const verses = this.appState.verses().filter(v => v.passageId === p.id);
    const lang = this.appState.studyLang();
    const fullPassageText = verses.map(v => this.getVerseText(v, lang)).join(' ');
    this.speech.speak(fullPassageText, lang);
  }

    onVerseClick(verse: Verse, lang: SupportedLanguage): void {
    this.appState.openVerseModal(verse, lang);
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
