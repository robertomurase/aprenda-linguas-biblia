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
              <option [value]="0.5">0.5x (Muito Lento)</option>
              <option [value]="0.75">0.75x (Lento)</option>
              <option [value]="1.0">1.0x (Normal)</option>
              <option [value]="1.25">1.25x (Rápido)</option>
              <option [value]="1.5">1.5x (Muito Rápido)</option>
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

      <!-- TEMPLATE REUSÁVEL: JAPANESE WITH FURIGANA ON TOP AND ROMAJI DIRECTLY BELOW KANJI -->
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
      transition: all 0.2s ease;
    }
    .verse-card:hover {
      border-color: #cbd5e1;
      box-shadow: 0 4px 12px rgba(0,0,0,0.03);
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

    /* JAPANESE WORDS CONTAINER WITH PERFECT HORIZONTAL ALIGNMENT */
    .ja-verse-words-container {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      gap: 0.4rem 0.35rem;
      line-height: 1.4;
    }

    .ja-word-box {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      vertical-align: bottom;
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
      line-height: 1;
    }

    ruby {
      display: inline-flex;
      flex-direction: column-reverse;
      align-items: center;
      line-height: 1;
      vertical-align: bottom;
    }

    rt {
      display: block;
      font-size: 0.65rem;
      color: #92400e;
      font-weight: 700;
      line-height: 1;
      margin-bottom: 2px;
      height: 0.75em;
      text-align: center;
    }

    .plain-seg {
      display: inline-block;
      line-height: 1;
      vertical-align: bottom;
    }

    .ja-romaji-below {
      font-size: 0.75rem;
      font-weight: 600;
      color: #2563eb;
      line-height: 1.1;
      margin-top: 3px;
      text-align: center;
      white-space: nowrap;
    }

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
      padding: 0.55rem 0.85rem;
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

    .pron-val {
      font-size: 0.88rem;
      font-weight: 600;
      line-height: 1.45;
    }
    .ipa-val {
      color: #2563eb;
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

  ptIpaMap: Record<number, string> = {
    1: "[nu pɾĩˈsi.pju kɾiˈo djawʃ uʃ ˈsɛ.uʃ i ɐ ˈtɛ.ʁɐ]",
    2: "[i ɐ ˈtɛ.ʁɐ ˈɛ.ɾɐ sĩ ˈfɔʁ.mɐ i vaˈzi.ɐ; e ɐˈvi.ɐ ˈtɾɛ.vɐʃ ˈso.bɾi ɐ ˈfa.si du aˈbiz.mu; e u iʃˈpi.ɾi.tu dʒi djawʃ si moˈvi.ɐ ˈso.bɾi ɐ ˈfa.si daʒ ˈa.ɡwɐʃ]",
    3: "[i ˈdʒi.si djawʃ: ˈa.ʒɐ luʃ; i ˈow.vi luʃ]",
    4: "[i ˈvi.u djawʃ ki ɐ luʃ ˈɛ.ɾɐ ˈbo.ɐ; i ˈfeʃ djawʃ ˈse.pɐ.ɾɐ.ˈsɐ̃w ˈẽ.tɾi ɐ luʃ i ɐʃ ˈtɾɛ.vɐʃ]",
    5: "[i djawʃ ʃaˈmo a luʃ ˈdʒi.ɐ; i aʃ ˈtɾɛ.vɐʃ ʃaˈmo ˈnoj.tʃi. i ˈfoj ɐ ˈtaʁ.dʒi i ɐ mɐˈɲɐ̃, u ˈdʒi.ɐ pɾiˈmej.ɾu]",
    6: "[i ˈdʒi.si djawʃ: ˈa.ʒɐ ˈũ.mɐ eʃ.pɐ̃ˈsɐ̃w nu ˈmej.u daʃ ˈa.ɡwɐʃ, i ˈa.ʒɐ ˈse.pɐ.ɾɐ.ˈsɐ̃w ˈẽ.tɾi ˈa.ɡwɐʃ i ˈa.ɡwɐʃ]",
    7: "[i ˈfeʃ djawʃ ɐ eʃ.pɐ̃ˈsɐ̃w, i ˈfeʃ ˈse.pɐ.ɾɐ.ˈsɐ̃w ˈẽ.tɾi ɐʃ ˈa.ɡwɐʃ ki iʃˈta.vɐ̃w dʒi.ˈbaj.ʃu da eʃ.pɐ̃ˈsɐ̃w i ɐʃ ˈa.ɡwɐʃ ki iʃˈta.vɐ̃w ˈso.bɾi ɐ eʃ.pɐ̃ˈsɐ̃w; i aˈsĩ ˈfoj]",
    8: "[i ʃaˈmo djawʃ a eʃ.pɐ̃ˈsɐ̃w ˈsɛ.uʃ, i ˈfoj ɐ ˈtaʁ.dʒi i ɐ mɐˈɲɐ̃, u ˈdʒi.ɐ seˈɡũ.du]",
    9: "[i ˈdʒi.si djawʃ: a.ʒũ.tẽj-si ɐʃ ˈa.ɡwɐʃ dʒi.ˈbaj.ʃu duʃ ˈsɛ.uʃ nũ sɔ luˈɡaʁ, i a.paˈɾɛ.sɐ ɐ poʁˈsɐ̃w ˈse.kɐ; i aˈsĩ ˈfoj]",
    10: "[i ʃaˈmo djawʃ a poʁˈsɐ̃w ˈse.kɐ ˈtɛ.ʁɐ; i aw a.ʒũ.taˈmẽ.tu daʃ ˈa.ɡwɐʃ ʃaˈmo ˈma.ɾiʃ; i ˈvi.u djawʃ ki ˈɛ.ɾɐ bõ]",
    11: "[i ˈdʒi.si djawʃ: pɾo.duˈza ɐ ˈtɛ.ʁɐ va.ʁvɐ ˈveʁ.dʒi, eʁ.vɐʃ ki dẽj ˈsẽ.tʃi, aʁ.vɔ.ɾiʃ fɾu.tʃi.fɛ.ɾɐʃ ki dẽj fɾu.tu se.ɡũ.du ɐ sua eʃ.pɛ.si.i, ki tɛ.ɲɐ̃w ˈsẽ.tʃi ẽ si ˈso.bɾi ɐ ˈtɛ.ʁɐ; i aˈsĩ ˈfoj]",
    12: "[i ɐ ˈtɛ.ʁɐ pɾo.du.zi.u va.ʁvɐ ˈveʁ.dʒi, eʁ.vɐʃ dɐ̃.du ˈsẽ.tʃi se.ɡũ.du ɐ sua eʃ.pɛ.si.i, i aʁ.vɔ.ɾiʃ fɾu.tʃi.fɛ.ɾɐʃ, ki tI.ɲɐ̃w ˈsẽ.tʃi ẽ si, se.ɡũ.du ɐ sua eʃ.pɛ.si.i; i ˈvi.u djawʃ ki ˈɛ.ɾɐ bõ]",
    13: "[i ˈfoj ɐ ˈtaʁ.dʒi i ɐ mɐˈɲɐ̃, u ˈdʒi.ɐ teʁˈsej.ɾu]",
    14: "[i ˈdʒi.si djawʃ: ˈa.ʒɐ lu.miˈna.ɾiʃ nɐ eʃ.pɐ̃ˈsɐ̃w duʃ ˈsɛ.uʃ, pɐ.ɾɐ fa.ze.ɾẽj ˈse.pɐ.ɾɐ.ˈsɐ̃w ˈẽ.tɾi u ˈdʒi.ɐ i ɐ ˈnoj.tʃi; i se.jɐ̃w e.liʃ pɐ.ɾɐ si.na.jʃ i pɐ.ɾɐ tem.puʃ dʒe.teʁ.mi.na.duʃ i pɐ.ɾɐ ˈdʒi.ɐʃ i a.nuʃ]",
    15: "[i se.jɐ̃w pɐ.ɾɐ lu.miˈna.ɾiʃ nɐ eʃ.pɐ̃ˈsɐ̃w duʃ ˈsɛ.uʃ, pɐ.ɾɐ i.lu.mi.na.ɾẽj ɐ ˈtɛ.ʁɐ; i aˈsĩ ˈfoj]",
    16: "[i ˈfeʃ djawʃ uʃ dojs ˈɡɾɐ̃.dʒiʃ lu.miˈna.ɾiʃ: u lu.miˈnaʁ maˈjɔʁ pɐ.ɾɐ ɡo.veʁˈnaʁ u ˈdʒi.ɐ, i u lu.miˈnaʁ meˈnɔʁ pɐ.ɾɐ ɡo.veʁˈnaʁ ɐ ˈnoj.tʃi; i ˈfeʃ ɐʃ eʃˈtɾe.lɐʃ]",
    17: "[i djawʃ uʃ poʃ nɐ eʃ.pɐ̃ˈsɐ̃w duʃ ˈsɛ.uʃ pɐ.ɾɐ i.lu.mi.na.ɾẽj ɐ ˈtɛ.ʁɐ]",
    18: "[i pɐ.ɾɐ ɡo.veʁ.na.ɾẽj u ˈdʒi.ɐ i ɐ ˈnoj.tʃi, i pɐ.ɾɐ fa.ze.ɾẽj ˈse.pɐ.ɾɐ.ˈsɐ̃w ˈẽ.tɾi ɐ luʃ i ɐʃ ˈtɾɛ.vɐʃ; i ˈvi.u djawʃ ki ˈɛ.ɾɐ bõ]",
    19: "[i ˈfoj ɐ ˈtaʁ.dʒi i ɐ mɐˈɲɐ̃, u ˈdʒi.ɐ kwaʁ.tu]",
    20: "[i ˈdʒi.si djawʃ: pɾo.du.zɐ̃w ɐʃ ˈa.ɡwɐʃ a.bũ.dɐ̃.tʃe.mẽ.tʃi e.ʃa.mẽjʃ dʒi se.ɾeʃ vi.vuʃ; i vo.ẽj̃m ɐʃ ˈa.vIʃ ˈso.bɾi ɐ ˈtɛ.ʁɐ, nɐ eʃ.pɐ̃ˈsɐ̃w duʃ ˈsɛ.uʃ]",
    21: "[i djawʃ kɾi.o uʃ ˈɡɾɐ̃.dʒiʃ ˈa.ni.majʃ ma.ɾI.ɲuʃ, i ˈto.du u seʁ vi.vu ki si mo.vi, ki ɐʃ ˈa.ɡwɐʃ pɾo.du.zi.ɾɐ̃w a.bũ.dɐ̃.tʃe.mẽ.tʃi se.ɡũ.du ɐʃ su.ɐʃ eʃ.pɛ.si.iʃ; i ˈto.dɐ ɐ ˈa.vi dʒe ˈa.lɐʃ se.ɡũ.du ɐ sua eʃ.pɛ.si.i; i ˈvi.u djawʃ ki ˈɛ.ɾɐ bõ]",
    22: "[i djawʃ uʃ a.bẽ.so.o, dʒi.zẽ.du: se.dʒɐ̃w fe.kũ.duʃ, i mũ.tʃi.pli.kɐ̃w-si, i eɲ.ʃɐ̃w ɐʃ ˈa.ɡwɐʃ nuʃ ˈma.ɾiʃ; i ɐʃ ˈa.vIʃ si mũ.tʃi.pli.kẽj nɐ ˈtɛ.ʁɐ]",
    23: "[i ˈfoj ɐ ˈtaʁ.dʒi i ɐ mɐˈɲɐ̃, u ˈdʒi.ɐ kĩ.tu]",
    24: "[i ˈdʒi.si djawʃ: pɾo.du.zɐ ɐ ˈtɛ.ʁɐ se.ɾeʃ vi.vuʃ se.ɡũ.du ɐ su.ɐʃ eʃ.pɛ.si.iʃ; ɡa.du, i ɾɛp.tʃejʃ i ˈfe.ɾɐʃ da ˈtɛ.ʁɐ se.ɡũ.du ɐ su.ɐʃ eʃ.pɛ.si.iʃ; i aˈsĩ ˈfoj]",
    25: "[i ˈfeʃ djawʃ ɐʃ ˈfe.ɾɐʃ da ˈtɛ.ʁɐ se.ɡũ.du ɐ su.ɐʃ eʃ.pɛ.si.iʃ, i u ɡa.du se.ɡũ.du ɐ sua eʃ.pɛ.si.i, i ˈto.du u ɾɛp.tʃiwl da ˈtɛ.ʁɐ se.ɡũ.du ɐ sua eʃ.pɛ.si.i; i ˈvi.u djawʃ ki ˈɛ.ɾɐ bõ]",
    26: "[i ˈdʒi.si djawʃ: fa.sɐ.muʃ u ho.mẽj̃ ɐ ˈno.sɐ i.ma.ʒẽj̃, se.ɡũ.du ɐ ˈno.sɐ se.me.ʎɐ̃.sɐ; i te.ɲɐ̃w do.mI.nju ˈso.bɾi uʃ pej.ʃiʃ du maʁ, i ˈso.bɾi ɐʃ ˈa.vIʃ duʃ ˈsɛ.uʃ, i ˈso.bɾi u ɡa.du, i ˈso.bɾi ˈto.dɐ ɐ ˈtɛ.ʁɐ, i ˈso.bɾi ˈto.du u ɾɛp.tʃiwl ki si mo.vi ˈso.bɾi ɐ ˈtɛ.ʁɐ]",
    27: "[i kɾi.o djawʃ u ho.mẽj̃ ɐ sua i.ma.ʒẽj̃; ɐ i.ma.ʒẽj̃ dʒi djawʃ u kɾi.o; ho.mẽj̃ i mu.ʎɛʁ uʃ kɾi.o]",
    28: "[i djawʃ uʃ a.bẽ.so.o, i djawʃ lheʃ ˈdʒi.si: se.dʒɐ̃w fe.kũ.duʃ, i mũ.tʃi.pli.kɐ̃w-si, i eɲ.ʃɐ̃w ɐ ˈtɛ.ʁɐ, i su.ʒej.tẽj-nɐ; i te.ɲɐ̃w do.mI.nju ˈso.bɾi uʃ pej.ʃiʃ du maʁ i ˈso.bɾi ɐʃ ˈa.vIʃ duʃ ˈsɛ.uʃ, i ˈso.bɾi ˈto.du u seʁ vi.vu ki si mo.vi ˈso.bɾi ɐ ˈtɛ.ʁɐ]",
    29: "[i ˈdʒi.si djawʃ: ej ki voʃ tẽ.ɲu da.du ˈto.dɐ ɐ eʁ.vɐ ki dɐ̃ ˈsẽ.tʃi, ki iʃ.ta ˈso.bɾi ɐ ˈfa.si dʒi ˈto.dɐ ɐ ˈtɛ.ʁɐ; i ˈto.dɐ ɐ aʁ.vɔ.ɾi, ẽ ki a fɾu.tu dʒi aʁ.vɔ.ɾi ki dɐ̃ ˈsẽ.tʃi, se.ɾa pɐ.ɾɐ voʃ pɐ.ɾɐ mɐ̃.tʃi.mẽ.tu]",
    30: "[i a ˈto.du u a.ni.mal da ˈtɛ.ʁɐ, i a ˈto.dɐ ɐ ˈa.vi duʃ ˈsɛ.uʃ, i a ˈto.du u ɾɛp.tʃiwl da ˈtɛ.ʁɐ, ẽ ki a vi.dɐ, tẽ.ɲu da.du ˈto.dɐ ɐ eʁ.vɐ ˈveʁ.dʒi pɐ.ɾɐ mɐ̃.tʃi.mẽ.tu; i aˈsĩ ˈfoj]",
    31: "[i ˈvi.u djawʃ ˈtu.du kwɐ̃.tu tI.ɲɐ ˈfej.tu, i ej ki ˈɛ.ɾɐ muj.tu bõ; i ˈfoj ɐ ˈtaʁ.dʒi i ɐ mɐˈɲɐ̃, u ˈdʒi.ɐ seʃ.tu]"
  };

  enIpaMap: Record<number, string> = {
    1: "[ɪn ðə bɪˈɡɪn.ɪŋ ɡɒd kɹiːˈeɪ.tɪd ðə ˈhɛv.ənz ænd ði ɜːθ]",
    2: "[naʊ ði ɜːθ wɒz ˈfɔːm.lɪs ænd ˈɛmp.ti, ˈdɑːk.nɪs wɒz ˈəʊ.və ðə ˈsɜː.fɪs əv ðə diːp, ænd ðə ˈspɪɹ.ɪt əv ɡɒd wɒz ˈhɒv.ə.ɹɪŋ ˈəʊ.və ðə ˈwɔː.təz]",
    3: "[ænd ɡɒd sɛd, lɛt ðɛə biː laɪt, ænd ðɛə wɒz laɪt]",
    4: "[ænd ɡɒd sɔː ðə laɪt, ðæt ɪt wɒz ɡʊd, ænd ɡɒd dɪˈvaɪ.dɪd ðə laɪt frəm ðə ˈdɑːk.nɪs]",
    5: "[ænd ɡɒd kɔːld ðə laɪt deɪ, ænd ðə ˈdɑːk.nɪs hiː kɔːld naɪt. ænd ði ˈiːv.nɪŋ ænd ðə ˈmɔː.nɪŋ wɜː ðə fɜːst deɪ]",
    6: "[ænd ɡɒd sɛd, lɛt ðɛə biː ə ˈfɜː.mə.mənt ɪn ðə mɪdst əv ðə ˈwɔː.təz, ænd lɛt ɪt dɪˈvaɪd ðə ˈwɔː.təz frəm ðə ˈwɔː.təz]",
    7: "[ænd ɡɒd meɪd ðə ˈfɜː.mə.mənt, ænd dɪˈvaɪ.dɪd ðə ˈwɔː.təz wɪtʃ wɜː ˈʌn.də ðə ˈfɜː.mə.mənt frəm ðə ˈwɔː.təz wɪtʃ wɜː əˈbʌv ðə ˈfɜː.mə.mənt: ænd ɪt wɒz səʊ]",
    8: "[ænd ɡɒd kɔːld ðə ˈfɜː.mə.mənt ˈhɛv.ən. ænd ði ˈiːv.nɪŋ ænd ðə ˈmɔː.nɪŋ wɜː ðə ˈsɛk.ənd deɪ]",
    9: "[ænd ɡɒd sɛd, lɛt ðə ˈwɔː.təz ˈʌn.də ðə ˈhɛv.ən biː ˈɡæð.əd təˈɡɛð.ə ʌnˈtuː wʌn pleɪs, ænd lɛt ðə dɹaɪ lænd əˈpɪə: ænd ɪt wɒz səʊ]",
    10: "[ænd ɡɒd kɔːld ðə dɹaɪ lænd ɜːθ; ænd ðə ˈɡæð.ə.ɹɪŋ təˈɡɛð.ə əv ðə ˈwɔː.təz kɔːld hiː siːz: ænd ɡɒd sɔː ðæt ɪt wɒz ɡʊd]",
    11: "[ænd ɡɒd sɛd, lɛt ði ɜːθ bɹɪŋ fɔːθ ɡɹɑːs, ðə hɜːb jiːld.ɪŋ siːd, ænd ðə fɹuːt tɹiː jiːld.ɪŋ fɹuːt ˈæf.tə hɪz kaɪnd, huːz siːd ɪz ɪn ɪtˈsɛlf, ʌpˈɒn ði ɜːθ: ænd ɪt wɒz səʊ]",
    12: "[ænd ði ɜːθ bɹɔːt fɔːθ ɡɹɑːs, ænd hɜːb jiːld.ɪŋ siːd ˈæf.tə hɪz kaɪnd, ænd ðə tɹiː jiːld.ɪŋ fɹuːt, huːz siːd wɒz ɪn ɪtˈsɛlf, ˈæf.tə hɪz kaɪnd: ænd ɡɒd sɔː ðæt ɪt wɒz ɡʊd]",
    13: "[ænd ði ˈiːv.nɪŋ ænd ðə ˈmɔː.nɪŋ wɜː ðə θɜːd deɪ]",
    14: "[ænd ɡɒd sɛd, lɛt ðɛə biː laɪts ɪn ðə ˈfɜː.mə.mənt əv ðə ˈhɛv.ən tə dɪˈvaɪd ðə deɪ frəm ðə naɪt; ænd lɛt ðɛm biː fɔː saɪnz, ænd fɔː ˈsiː.zənz, ænd fɔː deɪz, ænd jɪəz]",
    15: "[ænd lɛt ðɛm biː fɔː laɪts ɪn ðə ˈfɜː.mə.mənt əv ðə ˈhɛv.ən tə ɡɪv laɪt ʌpˈɒn ði ɜːθ: ænd ɪt wɒz səʊ]",
    16: "[ænd ɡɒd meɪd tuː ɡɹeɪt laɪts; ðə ɡɹeɪ.tə laɪt tə ɹuːl ðə deɪ, ænd ðə ˈlɛs.ə laɪt tə ɹuːl ðə naɪt: hiː meɪd ðə stɑːz ɔːl.səʊ]",
    17: "[ænd ɡɒd sɛt ðɛm ɪn ðə ˈfɜː.mə.mənt əv ðə ˈhɛv.ən tə ɡɪv laɪt ʌpˈɒn ði ɜːθ]",
    18: "[ænd tə ɹuːl ˈəʊ.və ðə deɪ ænd ˈəʊ.və ðə naɪt, ænd tə dɪˈvaɪd ðə laɪt frəm ðə ˈdɑːk.nɪs: ænd ɡɒd sɔː ðæt ɪt wɒz ɡʊd]",
    19: "[ænd ði ˈiːv.nɪŋ ænd ðə ˈmɔː.nɪŋ wɜː ðə fɔːθ deɪ]",
    20: "[ænd ɡɒd sɛd, lɛt ðə ˈwɔː.təz bɹɪŋ fɔːθ əˈbʌn.dənt.li ðə ˈmoʊ.vɪŋ ˈkɹiː.tʃə ðæt hæθ laɪf, ænd faʊl ðæt meɪ flaɪ əˈbʌv ði ɜːθ ɪn ði ˈəʊ.pən ˈfɜː.mə.mənt əv ˈhɛv.ən]",
    21: "[ænd ɡɒd kɹiːˈeɪ.tɪd ɡɹeɪt wheɪlz, ænd ˈɛv.ɹi ˈlɪv.ɪŋ ˈkɹiː.tʃə ðæt ˈmoʊ.vəθ, wɪtʃ ðə ˈwɔː.təz bɹɔːt fɔːθ əˈbʌn.dənt.li, ˈæf.tə ðɛə kaɪnd, ænd ˈɛv.ɹi ˈwɪŋ.ɪd faʊl ˈæf.tə hɪz kaɪnd: ænd ɡɒd sɔː ðæt ɪt wɒz ɡʊd]",
    22: "[ænd ɡɒd blɛst ðɛm, ˈseɪ.ɪŋ, biː fɹuːt.fʊl, ænd ˈmʌl.tɪ.plaɪ, ænd fɪl ðə ˈwɔː.təz ɪn ðə siːz, ænd lɛt faʊl ˈmʌl.tɪ.plaɪ ɪn ði ɜːθ]",
    23: "[ænd ði ˈiːv.nɪŋ ænd ðə ˈmɔː.nɪŋ wɜː ðə fɪfθ deɪ]",
    24: "[ænd ɡɒd sɛd, lɛt ði ɜːθ bɹɪŋ fɔːθ ðə ˈlɪv.ɪŋ ˈkɹiː.tʃə ˈæf.tə hɪz kaɪnd, ˈkæt.əl, ænd ˈkɹiː.pɪŋ θɪŋ, ænd biːst əv ði ɜːθ ˈæf.tə hɪz kaɪnd: ænd ɪt wɒz səʊ]",
    25: "[ænd ɡɒd meɪd ðə biːst əv ði ɜːθ ˈæf.tə hɪz kaɪnd, ænd ˈkæt.əl ˈæf.tə ðɛə kaɪnd, ænd ˈɛv.ɹi θɪŋ ðæt ˈkɹiː.pəθ ʌpˈɒn ði ɜːθ ˈæf.tə hɪz kaɪnd: ænd ɡɒd sɔː ðæt ɪt wɒz ɡʊd]",
    26: "[ænd ɡɒd sɛd, lɛt ʌs meɪk mæn ɪn ˈaʊ.ə ˈɪm.ɪdʒ, ˈæf.tə ˈaʊ.ə ˈlaɪk.nɪs: ænd lɛt ðɛm hæv dəˈmɪn.jən ˈəʊ.və ðə fɪʃ əv ðə siː, ænd ˈəʊ.və ðə faʊl əv ðə ˈhɛv.ən, ænd ˈəʊ.və ðə ˈkæt.əl, ænd ˈəʊ.və ɔːl ði ɜːθ, ænd ˈəʊ.və ˈɛv.ɹi ˈkɹiː.pɪŋ θɪŋ ðæt ˈkɹiː.pəθ ʌpˈɒn ði ɜːθ]",
    27: "[səʊ ɡɒd kɹiːˈeɪ.tɪd mæn ɪn hɪz ˈoʊn ˈɪm.ɪdʒ, ɪn ðə ˈɪm.ɪdʒ əv ɡɒd kɹiːˈeɪ.tɪd hiː hɪm; meɪl ænd ˈfiː.meɪl kɹiːˈeɪ.tɪd hiː ðɛm]",
    28: "[ænd ɡɒd blɛst ðɛm, ænd ɡɒd sɛd ʌnˈtuː ðɛm, biː fɹuːt.fʊl, ænd ˈmʌl.tɪ.plaɪ, ænd rɪˈplɛn.ɪʃ ði ɜːθ, ænd sʌbˈdjuː ɪt: ænd hæv dəˈmɪn.jən ˈəʊ.və ðə fɪʃ əv ðə siː, ænd ˈəʊ.və ðə faʊl əv ðə ˈhɛv.ən, ænd ˈəʊ.və ˈɛv.ɹi ˈlɪv.ɪŋ θɪŋ ðæt ˈmoʊ.vəθ ʌpˈɒn ði ɜːθ]",
    29: "[ænd ɡɒd sɛd, bɪˈhəʊld, aɪ hæv ˈɡɪv.ən juː ˈɛv.ɹi hɜːb ˈbeə.ɹɪŋ siːd, wɪtʃ ɪz ʌpˈɒn ðə feɪs əv ɔːl ði ɜːθ, ænd ˈɛv.ɹi tɹiː, ɪn ðə wɪtʃ ɪz ðə fɹuːt əv ə tɹiː jiːld.ɪŋ siːd; tə juː ɪt ʃæl biː fɔː miːt]",
    30: "[ænd tə ˈɛv.ɹi biːst əv ði ɜːθ, ænd tə ˈɛv.ɹi faʊl əv ðə ˈhɛv.ən, ænd tə ˈɛv.ɹi θɪŋ ðæt ˈkɹiː.pəθ ʌpˈɒn ði ɜːθ, wɛə.rɪn ðɛə ɹɪz laɪf, aɪ hæv ˈɡɪv.ən ˈɛv.ɹi ɡɹiːn hɜːb fɔː miːt: ænd ɪt wɒz səʊ]",
    31: "[ænd ɡɒd sɔː ˈɛv.ɹi θɪŋ ðæt hiː hæd meɪd, ænd, bɪˈhəʊld, ɪt wɒz vɛɹ.i ɡʊd. ænd ði ˈiːv.nɪŋ ænd ðə ˈmɔː.nɪŋ wɜː ðə sɪksθ deɪ]"
  };

  frIpaMap: Record<number, string> = {
    1: "[o kɔ.mɑ̃s.mɑ̃, djø kʁe.a le sjø e la tɛʁ]",
    2: "[la tɛʁ etɛ ɛ̃.fɔʁm e vid; il i avɛ de te.nɛbʁ a la syʁ.fas də l‿a.bim, e l‿ɛs.pʁi də djø sə mu.vɛ o.də.sy de z‿o]",
    3: "[djø di: kə la ly.mjɛʁ swa! e la ly.mjɛʁ fy]",
    4: "[djø vi kə la ly.mjɛʁ etɛ bɔn; e djø se.pa.ʁa la ly.mjɛʁ d‿avɛk le te.nɛbʁ]",
    5: "[djø a.pə.la la ly.mjɛʁ ʒuʁ, e il a.pə.la le te.nɛbʁ nyi. ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: sə fy lə pʁə.mje ʒuʁ]",
    6: "[djø di: qu'il y ait une étendue entre les eaux, et qu'elle sépare les eaux d'avec les eaux]",
    7: "[et djø fit l'étendue, et il sépara les eaux qui sont au-dessous de l'étendue d'avec les eaux qui sont au-dessus de l'étendue. et cela fut ainsi]",
    8: "[djø a.pə.la l'étendue ciel. ainsi, il y eut un soir, et il y eut un matin: ce fut le second jour]",
    9: "[djø di: que les eaux qui sont au-dessous du ciel se rassemblent en un seul lieu, et que le sec paraisse. et cela fut ainsi]",
    10: "[djø a.pə.la le sec terre, et il appela l'amas des eaux mers. djø vit que cela était bon]",
    11: "[djø di: que la terre produise de la verdure, de l'herbe portant de la semence, des arbres fruitiers donnant du fruit selon leur espèce et ayant en eux leur semence sur la terre. et cela fut ainsi]",
    12: "[la tɛʁ pʁɔ.dɥi.zi də la vɛʁ.dyʁ, də l'herbe portant de la semence selon son espèce, et des arbres donnant du fruit et ayant en eux leur semence selon leur espèce. djø vit que cela était bon]",
    13: "[ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: sə fy lə tʁwa.zjɛm ʒuʁ]",
    14: "[djø di: qu'il y ait des luminaires dans l'étendue du ciel, pour séparer le jour d'avec la nuit; que ce soient des signes pour marquer les époques, les jours et les années]",
    15: "[et qu'ils servent de luminaires dans l'étendue du ciel, pour éclairer la terre. et cela fut ainsi]",
    16: "[djø fit les deux grands luminaires, le plus grand luminaire pour présider au jour, et le plus petit luminaire pour présider à la nuit; il fit aussi les étoiles]",
    17: "[djø les plaça dans l'étendue du ciel, pour éclairer la terre]",
    18: "[pour présider au jour et à la nuit, et pour séparer la lumière d'avec les ténèbres. djø vit que cela était bon]",
    19: "[ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: sə fy lə ka.tʁi.jɛm ʒuʁ]",
    20: "[djø di: que les eaux produisent en abondance des animaux vivants, et que des oiseaux volent sur la terre vers l'étendue du ciel]",
    21: "[djø kʁe.a les grands poissons et tous les êtres vivants qui se meuvent et que les eaux produisirent en abondance selon leurs espèces; il créa aussi tout oiseau ailé selon son espèce. djø vit que cela était bon]",
    22: "[djø les bénit, en disant: soyez féconds, multipliez, et remplissez les eaux des mers; et que les oiseaux multiplient sur la terre]",
    23: "[ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: sə fy lə sɛ̃.kjɛm ʒuʁ]",
    24: "[djø di: que la terre produise des êtres vivants selon leur espèce, du bétail, des reptiles et des animaux terrestres selon leur espèce. et cela fut ainsi]",
    25: "[djø fit les animaux terrestres selon leur espèce, le bétail selon son espèce, et tous les reptiles du sol selon leur espèce. djø vit que cela était bon]",
    26: "[djø di: faisons l'homme à notre image, selon notre ressemblance, et qu'il domine sur les poissons de la mer, sur les oiseaux du ciel, sur le bétail, sur toute la terre, et sur tous les reptiles qui rampent sur la terre]",
    27: "[djø kʁe.a l'homme à son image, il le créa à l'image de djø, il créa l'homme et la femme]",
    28: "[djø les bénit, et djø leur dit: soyez féconds, multipliez, remplissez la terre, et l'assujettissez; et dominez sur les poissons de la mer, sur les oiseaux du ciel, et sur tout animal qui se meut sur la terre]",
    29: "[djø di: voici, je vous donne toute herbe portant de la semence e qui est à la surface de toute la terre, et tout arbre ayant en lui du fruit d'arbre e portant de la semence: ce sera votre nourriture]",
    30: "[et à tout animal de la terre, à tout oiseau du ciel, et à tout ce qui se meut sur la terre, ayant en soi souffle de vie, je donne toute herbe verte pour nourriture. et cela fut ainsi]",
    31: "[djø vi tout ce k‿il a.vɛ fai; e vo.i.si, c‿etɛ tʁɛ bɔ̃. ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: sə fy lə si.zi.jɛm ʒuʁ]"
  };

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

  getVerseTokens(verse: Verse, lang: SupportedLanguage): WordToken[] {
    const trans = verse?.translations?.[lang] || verse?.translations?.['pt'];
    if (!trans) return [];

    if (trans.tokens && trans.tokens.length > 0) {
      return trans.tokens;
    }
    return [];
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

  getVersePhonetic(verse: Verse, lang: SupportedLanguage): string {
    const vNum = verse?.verseNumber || 1;
    if (lang === 'pt') return this.ptIpaMap[vNum] || '[nu pɾĩˈsi.pju kɾiˈo djawʃ uʃ ˈsɛ.uʃ i ɐ ˈtɛ.ʁɐ]';
    if (lang === 'en') return this.enIpaMap[vNum] || '[ɪn ðə bɪˈɡɪn.ɪŋ ɡɒd kɹiːˈeɪ.tɪd ðə ˈhɛv.ənz ænd ði ɜːθ]';
    if (lang === 'fr') return this.frIpaMap[vNum] || '[o kɔ.mɑ̃s.mɑ̃, djø kʁe.a le sjø e la tɛʁ]';
    return '—';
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
