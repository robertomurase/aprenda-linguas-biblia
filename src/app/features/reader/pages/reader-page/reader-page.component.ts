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
              placeholder="Buscar versículo por texto nos 4 idiomas..."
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
              🔊 Ouvir capítulo ({{ appState.playbackSpeed() }}x)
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

      <!-- TEMPLATE REUSÁVEL DE BLOCOS DE VERSÍCULO -->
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
                    <ng-template #plainSeg><span class="plain-seg">{{ seg.text }}</span></ng-template>
                  </ng-container>
                </div>
                <div *ngIf="appState.showRomaji()" class="ja-romaji-below">
                  {{ getJapaneseWordRomaji(t.rawWord) }}
                </div>
              </div>
            </ng-container>
          </div>

          <!-- OTHER LANGUAGES: FULL TEXT SENTENCE WITH PHONETIC PRONUNCIATION BELOW (EXCEPT PT) -->
          <div *ngIf="lang !== 'ja'" class="verse-non-ja-container">
            <div class="verse-full-text" [attr.lang]="lang">
              {{ getVerseText(verse, lang) }}
            </div>
            <!-- SEM PRONÚNCIA PARA PORTUGUÊS -->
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
      border-color: #3b82f6;
      box-shadow: 0 4px 12px rgba(59,130,246,0.08);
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
      justify-content: flex-end;
      vertical-align: bottom;
      padding: 0.1rem 0.25rem;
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
      vertical-align: bottom;
      line-height: 1;
    }

    ruby {
      display: inline-flex;
      flex-direction: column-reverse;
      align-items: center;
      justify-content: flex-end;
      line-height: 1;
    }

    rt {
      font-size: 0.65rem;
      color: #92400e;
      font-weight: 700;
      line-height: 1;
      margin-bottom: 2px;
      height: 0.75rem;
    }

    .plain-seg {
      display: inline-block;
      line-height: 1;
    }

    .ja-romaji-below {
      font-size: 0.75rem;
      font-weight: 700;
      color: #2563eb;
      line-height: 1.1;
      margin-top: 3px;
      white-space: nowrap;
    }

    /* FULL VERSE TYPOGRAPHY FOR OTHER LANGS */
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
      color: #334155;
      font-size: 0.88rem;
      font-weight: 600;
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

  enIpaMap: Record<number, string> = {
    1: "[ɪn ðə bɪˈɡɪn.ɪŋ ɡɒd kɹiːˈeɪ.tɪd ðə ˈhɛv.ənz ænd ði ɜːθ]",
    2: "[naʊ ði ɜːθ wɒz ˈfɔːm.lɪs ænd ˈɛm.pti ˈdɑːk.nəs wɒz ˈəʊ.və ðə ˈsɜː.fɪs əv ðə diːp]",
    3: "[ænd ɡɒd sɛd lɛt ðɛə biː laɪt ænd ðɛə wɒz laɪt]",
    4: "[ɡɒd sɔː ðæt ðə laɪt wɒz ɡʊd ænd hiː sɛp.ə.ɹeɪ.tɪd ðə laɪt frəm ðə ˈdɑːk.nəs]",
    5: "[ɡɒd kɔːld ðə laɪt deɪ ænd ðə ˈdɑːk.nəs hiː kɔːld naɪt]",
    6: "[ænd ɡɒd sɛd lɛt ðɛə biː ən ɛkˈspæn.ʃən ɪn ðə mɪdst əv ðə ˈwɔː.təz]",
    7: "[səʊ ɡɒd meɪd ðə vault ænd sɛp.ə.ɹeɪ.tɪd ðə ˈwɔː.təz ˈun.də ðə vault]",
    8: "[ɡɒd kɔːld ðə vault skaɪ ænd ðɛə wɒz ˈiːv.nɪŋ ænd ðɛə wɒz ˈmɔː.nɪŋ]",
    9: "[ænd ɡɒd sɛd lɛt ðə ˈwɔː.təz ˈun.də ðə skaɪ biː ˈɡæð.əd tuː wʌn pleɪs]",
    10: "[ɡɒd kɔːld ðə dɹaɪ ɡɹaʊnd lænd ænd ðə ˈɡæð.ə.dɪŋ əv ˈwɔː.təz hiː kɔːld siːz]",
    11: "[ðɛn ɡɒd sɛd lɛt ðə lænd pɹəˈdjuːs vɛdʒ.ɪˈteɪ.ʃən sɪːd-bɛə.ɹɪŋ plɑːnts]",
    12: "[ðə lænd pɹəˈdjuːst vɛdʒ.ɪˈteɪ.ʃən plɑːnts bɛə.ɹɪŋ sɪːd əˈkɔː.dɪŋ tuː ðɛə kaɪndz]",
    13: "[ænd ðɛə wɒz ˈiːv.nɪŋ ænd ðɛə wɒz ˈmɔː.nɪŋ ðə θɜːd deɪ]",
    14: "[ænd ɡɒd sɛd lɛt ðɛə biː laɪts ɪn ðə vault əv ðə skaɪ tuː sɛp.ə.ɹeɪt ðə deɪ frəm ðə naɪt]",
    15: "[ænd lɛt ðɛm biː laɪts ɪn ðə vault əv ðə skaɪ tuː ɡɪv laɪt ɒn ðe ɜːθ]",
    16: "[ɡɒd meɪd tuː ɡɹeɪt laɪts ðə ɡɹeɪ.tə laɪt tuː ɡʌv.ən ðə deɪ ænd ðə lɪs.ə laɪt tuː ɡʌv.ən ðə naɪt]",
    17: "[ɡɒd sɛt ðɛm ɪn ðə vault əv ðə skaɪ tuː ɡɪv laɪt ɒn ðe ɜːθ]",
    18: "[tuː ɡʌv.ən ðə deɪ ænd ðə naɪt ænd tuː sɛp.ə.ɹeɪt laɪt frəm ˈdɑːk.nəs]",
    19: "[ænd ðɛə wɒz ˈiːv.nɪŋ ænd ðɛə wɒz ˈmɔː.nɪŋ ðə fɔːθ deɪ]",
    20: "[ænd ɡɒd sɛd lɛt ðə ˈwɔː.təz tiːm wɪð lɪv.ɪŋ krɪː.tʃəz ænd lɛt bɜːdz flaɪ əˈbv ðe ɜːθ]",
    21: "[səʊ ɡɒd krɪːˈeɪ.tɪd ðə ɡɹeɪt krɪː.tʃəz əv ðə siː ænd ˈev.ɹi lɪv.ɪŋ θɪŋ wɪð wɪ tɪːmz]",
    22: "[ɡɒd blɛst ðɛm ænd sɛd biː fɹuːt.fʊl ænd ɪn.krɪːs ɪn nʌm.bə]",
    23: "[ænd ðɛə wɒz ˈiːv.nɪŋ ænd ðɛə wɒz ˈmɔː.nɪŋ ðə fɪfθ deɪ]",
    24: "[ænd ɡɒd sɛd lɛt ðe ɜːθ pɹəˈdjuːs lɪv.ɪŋ krɪː.tʃəz əˈkɔː.dɪŋ tuː ðɛə kaɪndz]",
    25: "[ɡɒd meɪd ðə waɪld æn.ɪ.məlz əˈkɔː.dɪŋ tuː ðɛə kaɪndz ðə lɪv.stɒk əˈkɔː.dɪŋ tuː ðɛə kaɪndz]",
    26: "[ðɛn ɡɒd sɛd lɛt ʌs meɪk mæn ɪn aʊə ˈɪm.ɪdʒ ɪn aʊə laɪk.nəs]",
    27: "[səʊ ɡɒd krɪːˈeɪ.tɪd mæn ɪn hɪz əʊn ˈɪm.ɪdʒ ɪn ðə ˈɪm.ɪdʒ əv ɡɒd hiː krɪːˈeɪ.tɪd hɪm]",
    28: "[ɡɒd blɛst ðɛm ænd sɛd tuː ðɛm biː fɹuːt.fʊl ænd ɪn.krɪːs ɪn nʌm.bə]",
    29: "[ðɛn ɡɒd sɛd I ɡɪv juː ˈev.ɹi sɪːd-bɛə.ɹɪŋ plɑːnt ɒn ðe feɪs əv ðə whəʊl ɜːθ]",
    30: "[ænd tuː ɔːl ðə biːsts əv ðe ɜːθ ænd ɔːl ðə bɜːdz ɪn ðə skaɪ I ɡɪv ˈev.ɹi ɡɹɪːn plɑːnt]",
    31: "[ɡɒd sɔː ɔːl ðæt hiː hæd meɪd ænd ɪt wɒz ˈvɛɹ.i ɡʊd. ðə sɪksθ deɪ]"
  };

  frIpaMap: Record<number, string> = {
    1: "[o kɔ.mɑ̃s.mɑ̃, djø kʁe.a le sjø e la tɛʁ]",
    2: "[la tɛʁ etɛ ɛ̃.fɔʁm e vid; il i avɛ dɛ te.nɛbʁ a la syʁ.fas də l‿a.bim]",
    3: "[djø di: kə la ly.mjɛʁ swa! e la ly.mjɛʁ fy]",
    4: "[djø vi kə la ly.mjɛʁ etɛ bɔn; e djø se.pa.ʁa la ly.mjɛʁ d‿avɛk le te.nɛbʁ]",
    5: "[djø a.pə.la la ly.mjɛʁ ʒuʁ, e il a.pə.la le te.nɛbʁ nyi]",
    6: "[djø di: k‿il j a.j œ̃ fɛʁ.ma.mɑ̃ ɑ̃.tʁə le zo, e k‿il se.pa.ʁə le zo d‿avɛk le zo]",
    7: "[e djø fi le fɛʁ.ma.mɑ̃, e il se.pa.ʁa le zo ki sɔ̃ au-dessous du fɛʁ.ma.mɑ̃]",
    8: "[djø a.pə.la le fɛʁ.ma.mɑ̃ sjø. ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: ce fut le second jour]",
    9: "[djø di: kə le zo ki sɔ̃ au-dessous du sjəl se ʁe.y.nis ɑ̃ œ̃ sœl lyɛ]",
    10: "[djø a.pə.la le sɛk tɛʁ, e il a.pə.la l‿a.sɑ̃.blɑʒ dɛ zo mɛʁ]",
    11: "[pyi djø di: kə la tɛʁ pʁo.dɥiz də la ve.ʒe.ta.sjɔ̃, də l‿eʁb poʁ.tɑ̃ də la sa.mɑ̃s]",
    12: "[la tɛʁ pʁo.dui.si də la ve.ʒe.ta.sjɔ̃, də l‿eʁb poʁ.tɑ̃ də la sa.mɑ̃s se.lɔ̃ sɔ̃ e.spɛs]",
    13: "[ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: ce fut le troisième jour]",
    14: "[djø di: k‿il j a.j dɛ ly.mi.nɛʁ dɑ̃ le fɛʁ.ma.mɑ̃ du sjəl, pouʁ se.pa.ʁɛʁ le ʒuʁ d‿avɛk la nyi]",
    15: "[e k‿il se.ʁv də ly.mi.nɛʁ dɑ̃ le fɛʁ.ma.mɑ̃ du sjəl pouʁ e.klɛ.ʁɛʁ la tɛʁ]",
    16: "[djø fi le dø ɡʁɑ̃ ly.mi.nɛʁ, le ply ɡʁɑ̃ ly.mi.nɛʁ pouʁ pʁe.si.dɛʁ au ʒuʁ]",
    17: "[djø le pla.sa dɑ̃ le fɛʁ.ma.mɑ̃ du sjəl, pouʁ e.klɛ.ʁɛʁ la tɛʁ]",
    18: "[pouʁ pʁe.si.dɛʁ au ʒuʁ e a la nyi, e pouʁ se.pa.ʁɛʁ la ly.mjɛʁ d‿avɛk le te.nɛbʁ]",
    19: "[ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: ce fut le quatrième jour]",
    20: "[djø di: kə le zo pʁo.dɥiz ɑ̃ a.bɔ̃.dɑ̃s dɛz a.ni.mo vi.vɑ̃, e kə dɛz oi.so vɔl au-dessus de la tɛʁ]",
    21: "[djø kʁe.a le ɡʁɑ̃ po.i.sɔ̃ e tous les e.tʁə vi.vɑ̃ ki mœv e ki fwa.sɔn dɑ̃ le zo]",
    22: "[djø le be.ni, ɑ̃ di.sɑ̃: so.je fɛ.kɔ̃, myl.ti.pli.je, e ʁe.mpli.se le zo dɛ mɛʁ]",
    23: "[ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: ce fut le cinquième jour]",
    24: "[djø di: kə la tɛʁ pʁo.dui.sə dɛz e.tʁə vi.vɑ̃ se.lɔ̃ leuʁ e.spɛs, du bɛ.taj, dɛ ʁe.pti.lɛ]",
    25: "[djø fi le ɡʁɑ̃z a.ni.mo də la tɛʁ se.lɔ̃ leuʁ e.spɛs, le bɛ.taj se.lɔ̃ sɔ̃ e.spɛs]",
    26: "[pyi djø di: fa.sɔ̃ l‿ɔm a no.tʁə i.maʒ, se.lɔ̃ no.tʁə ʁe.sɑ̃.blɑ̃s]",
    27: "[djø kʁe.a l‿ɔm a sɔ̃ i.maʒ, il le kʁe.a a l‿i.maʒ də djø, il kʁe.a l‿ɔm e la fam]",
    28: "[djø le be.ni, e djø leuʁ di: so.je fɛ.kɔ̃, myl.ti.pli.je, ʁe.mpli.se la tɛʁ]",
    29: "[e djø di: vo.i.si, ʒə vu dɔn tou.tə eʁb poʁ.tɑ̃ də la sa.mɑ̃s e ki est a la syʁ.fas də tou.tə la tɛʁ]",
    30: "[e a tout a.ni.mal də la tɛʁ, a tout oi.seau du sjəl, e a tout ce ki mœv syʁ la tɛʁ]",
    31: "[djø vi tout ce k‿il a.vɛ fai; e vo.i.si, c‿etɛ tʁɛ bɔ̃. ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: sə fy lə si.zi.jɛm ʒuʁ]"
  };

  jaWordRomajiMap: Record<string, string> = {
    "初めに": "Hajime ni",
    "神は": "Kami wa",
    "神の": "Kami no",
    "神が": "Kami ga",
    "神を": "Kami wo",
    "神に": "Kami ni",
    "神と": "Kami to",
    "神": "Kami",
    "言われた。": "Iwareta.",
    "言われた": "Iwareta",
    "天と": "Ten to",
    "天の": "Ten no",
    "天に": "Ten ni",
    "天": "Ten",
    "地を": "Chi wo",
    "地は": "Chi wa",
    "地に": "Chi ni",
    "地の": "Chi no",
    "地": "Chi",
    "全地の": "Zenchi no",
    "全地": "Zenchi",
    "創造した": "Sōzō shita",
    "創造された": "Sōzō sareta",
    "創造し": "Sōzō shi",
    "創造": "Sōzō",
    "形がなく": "Katachi ga naku",
    "形が": "Katachi ga",
    "何もなかった": "Nani mo nakatta",
    "何も": "Nani mo",
    "大水の": "Ōmizu no",
    "大水": "Ōmizu",
    "上を": "Ue wo",
    "上に": "Ue ni",
    "霊が": "Rei ga",
    "霊": "Rei",
    "水の": "Mizu no",
    "水は": "Mizu wa",
    "水に": "Mizu ni",
    "水と": "Mizu to",
    "水": "Mizu",
    "水の上に": "Mizu no ue ni",
    "水の上を": "Mizu no ue wo",
    "動いていた": "Ugokite ita",
    "仰せられた": "Ōserareta",
    "光があれ": "Hikari ga are",
    "光があった": "Hikari ga atta",
    "光を": "Hikari wo",
    "光と": "Hikari to",
    "光る": "Hikaru",
    "良しと": "Yoshi to",
    "見られた": "Mirareta",
    "分けられた": "Wakerareta",
    "分けよ": "Wakeyo",
    "分けさせられた": "Wakesaserareta",
    "分ける": "Wakeru",
    "昼と": "Hiru to",
    "昼を": "Hiru wo",
    "昼": "Hiru",
    "名づけられた": "Nadukerareta",
    "名づけ": "Naduke",
    "夜と": "Yoru to",
    "夜を": "Yoru wo",
    "夜": "Yoru",
    "夕があり": "Yū ga ari",
    "朝があった": "Asa ga atta",
    "第一日": "Dai-ichi nichi",
    "第二日": "Dai-ni nichi",
    "第三日": "Dai-san nichi",
    "第四日": "Dai-yon nichi",
    "第五日": "Dai-go nichi",
    "第六日": "Dai-roku nichi",
    "大空が": "Ōzora ga",
    "大空を": "Ōzora wo",
    "大空に": "Ōzora ni",
    "大空の": "Ōzora no",
    "大空": "Ōzora",
    "間をつくり": "Aida wo tsukuri",
    "下": "Shita",
    "一所に": "Issho ni",
    "集まり": "Atsumari",
    "集まった": "Atsumatta",
    "現れよ": "Arawareyo",
    "陸と": "Riku to",
    "海と": "Umi to",
    "海の": "Umi no",
    "海に": "Umi ni",
    "海": "Umi",
    "植物を": "Shokubutsu wo",
    "植物": "Shokubutsu",
    "種を": "Tane wo",
    "種のある": "Tane no aru",
    "種": "Tane",
    "生じる": "Shōjiru",
    "草": "Kusa",
    "実を結ぶ": "Mi wo musubu",
    "果樹を": "Kaju wo",
    "果樹": "Kaju",
    "種類に": "Shurui ni",
    "生ぜよ": "Shōzeyo",
    "生じさせた": "Shōjisaseta",
    "木を": "Ki wo",
    "木": "Ki",
    "物があって": "Mono ga atte",
    "物となり": "Mono tonari",
    "物を": "Mono wo",
    "物には": "Mono ni wa",
    "物": "Mono",
    "季節": "Kisetsu",
    "年の": "Toshi no",
    "日": "Hi",
    "照らせ": "Terase",
    "照らさせ": "Terasase",
    "二つの": "Futatsu no",
    "大きな": "Ōkina",
    "造られた": "Tsukurareta",
    "造ろう": "Tsukurō",
    "司らせ": "Tsukasadorase",
    "司らせられた": "Tsukasadorasereata",
    "小さい": "Chiisai",
    "ほうの": "Hō no",
    "星を": "Hoshi wo",
    "星": "Hoshi",
    "置き": "Oki",
    "生き物の": "Ikimono no",
    "生き物を": "Ikimono wo",
    "生き物": "Ikimono",
    "群れを": "Mure wo",
    "群がり": "Muragari",
    "鳥は": "Tori wa",
    "鳥": "Tori",
    "飛べ": "Tobe",
    "獣と": "Kemono to",
    "獣を": "Kemono wo",
    "獣": "Kemono",
    "翼のある": "Tsubasa no aru",
    "祝福して": "Shukufuku shite",
    "祝福された": "Shukufuku sareta",
    "生めよ": "Umeyo",
    "増えよ": "Fueyo",
    "満ちよ": "Michiyo",
    "家畜や": "Kachiku ya",
    "家畜を": "Kachiku wo",
    "家畜": "Kachiku",
    "従えよ": "Shitagaeyo",
    "人": "Hito",
    "男と女": "Otoko to onna",
    "ご自身": "Go-jishin",
    "全体": "Zentai",
    "治めさせよう": "Osamesaseyō",
    "治めよ": "Osameyo",
    "与える": "Ataeru",
    "食物": "Shokumotsu",
    "緑の": "Midori no",
    "非常に": "Hijō ni",
    "良かった": "Yokatta",
    "すべて": "Subete",
    "やみが": "Yami ga",
    "やみ": "Yami",
    "すると": "Suruto",
    "それらは": "Sorerawa",
    "そのようになった": "Sono yō ni natta"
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

  getVerseTokens(verse: Verse, lang: SupportedLanguage): WordToken[] {
    const trans = verse?.translations?.[lang] || verse?.translations?.['pt'];
    if (!trans) return [];
    return trans.tokens || [];
  }

  getJapaneseSegments(rawWord: string): { text: string; furigana: string; isKanji: boolean }[] {
    if (!rawWord) return [];
    
    const clean = rawWord.replace(/[.,;!?:""''「」。（）]/g, '').trim();
    const punct = rawWord.substring(clean.length);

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

    const segments: { text: string; furigana: string; isKanji: boolean }[] = [];
    let i = 0;
    while (i < clean.length) {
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
    if (this.jaWordRomajiMap[clean]) return this.jaWordRomajiMap[clean];

    for (const [k, v] of Object.entries(this.jaWordRomajiMap)) {
      if (clean.includes(k)) return v;
    }
    return '';
  }

  getVersePhonetic(verse: Verse, lang: SupportedLanguage): string {
    const vNum = verse?.verseNumber || 1;
    if (lang === 'en') return this.enIpaMap[vNum] || '[ɪn ðə bɪˈɡɪn.ɪŋ ɡɒd kɹiːˈeɪ.tɪd ðə ˈhɛv.ənz ænd ði ɜːθ]';
    if (lang === 'fr') return this.frIpaMap[vNum] || '[o kɔ.mɑ̃s.mɑ̃, djø kʁe.a le sjø e la tɛʁ]';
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
