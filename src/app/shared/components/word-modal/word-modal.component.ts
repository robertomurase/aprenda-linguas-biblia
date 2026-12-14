import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStateService } from '../../../core/services/app-state.service';
import { SpeechService } from '../../../core/services/speech.service';
import { Verse, SupportedLanguage, WordToken } from '../../../core/models/bible.model';

@Component({
  selector: 'app-word-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal-backdrop" *ngIf="appState.activeWordModal()" (click)="closeModal()">
      <div class="modal-card" (click)="$event.stopPropagation()" *ngIf="activeVerse as v">
        
        <!-- Header -->
        <div class="modal-header">
          <div class="modal-title-group">
            <span class="badge-lang" [ngClass]="'lang-' + activeLang">{{ activeLang | uppercase }}</span>
            <h3>Gênesis 1:{{ v.verseNumber }} — Análise Interlinear</h3>
          </div>
          <button class="btn-close" (click)="closeModal()">✕</button>
        </div>

        <!-- Body -->
        <div class="modal-body">
          
          <div class="analysis-section">
            <div class="section-label">CLASSE GRAMATICAL E CONTEXTO DO VERSÍCULO</div>
            <div class="analysis-value">{{ getAnalysis(v.verseNumber).grammar }}</div>
          </div>

          <div class="analysis-section">
            <div class="section-label">SIGNIFICADO E SENTIDO NO VERSÍCULO</div>
            <div class="analysis-value">{{ getAnalysis(v.verseNumber).meaning }}</div>
          </div>

          <!-- Parallel Verse Translations & Pronunciations Grid -->
          <div class="analysis-section">
            <div class="section-label">TRADUÇÕES E PRONÚNCIAS PARALELAS DO VERSÍCULO</div>
            <div class="equiv-grid">
              
              <!-- PT -->
              <div class="equiv-card" (click)="selectLanguage('pt')" [class.active-card]="activeLang === 'pt'">
                <div class="card-lang-header">
                  <span class="badge-lang lang-pt">PT · NVI</span>
                  <button class="btn-speak-icon" (click)="$event.stopPropagation(); speak(getVerseText(v, 'pt'), 'pt')">🔊</button>
                </div>
                <div class="equiv-word">{{ getVerseText(v, 'pt') }}</div>
                <div class="equiv-ipa">{{ getVersePhonetic(v, 'pt') }}</div>
              </div>

              <!-- EN -->
              <div class="equiv-card" (click)="selectLanguage('en')" [class.active-card]="activeLang === 'en'">
                <div class="card-lang-header">
                  <span class="badge-lang lang-en">EN · NIV</span>
                  <button class="btn-speak-icon" (click)="$event.stopPropagation(); speak(getVerseText(v, 'en'), 'en')">🔊</button>
                </div>
                <div class="equiv-word">{{ getVerseText(v, 'en') }}</div>
                <div class="equiv-ipa">{{ getVersePhonetic(v, 'en') }}</div>
              </div>

              <!-- JA: FURIGANA ON TOP OF KANJI, ROMAJI DIRECTLY BELOW KANJI, NO LABELS -->
              <div class="equiv-card" (click)="selectLanguage('ja')" [class.active-card]="activeLang === 'ja'">
                <div class="card-lang-header">
                  <span class="badge-lang lang-ja">JA · 新改訳</span>
                  <button class="btn-speak-icon" (click)="$event.stopPropagation(); speak(getVerseText(v, 'ja'), 'ja')">🔊</button>
                </div>
                
                <div class="ja-modal-words-container">
                  <ng-container *ngFor="let t of getVerseTokens(v, 'ja')">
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
              </div>

              <!-- FR -->
              <div class="equiv-card" (click)="selectLanguage('fr')" [class.active-card]="activeLang === 'fr'">
                <div class="card-lang-header">
                  <span class="badge-lang lang-fr">FR · LSG</span>
                  <button class="btn-speak-icon" (click)="$event.stopPropagation(); speak(getVerseText(v, 'fr'), 'fr')">🔊</button>
                </div>
                <div class="equiv-word">{{ getVerseText(v, 'fr') }}</div>
                <div class="equiv-ipa">{{ getVersePhonetic(v, 'fr') }}</div>
              </div>

            </div>
          </div>

          <!-- Root Note -->
          <div class="root-note-box">
            <div class="root-note-title">RAÍZ BÍBLICA E ETIMOLOGIA (STRONG)</div>
            <div class="root-note-content">{{ getAnalysis(v.verseNumber).root_note }}</div>
          </div>

          <!-- Linguistic Note -->
          <div class="ling-note-box">
            <div class="ling-note-title">NOTA LINGUÍSTICA E GRAMÁTICA</div>
            <div class="ling-note-content">{{ getAnalysis(v.verseNumber).linguistic_note }}</div>
          </div>

        </div>

        <!-- Footer -->
        <div class="modal-footer">
          <button class="btn-action" (click)="saveVerse(v)">
            🔖 Salvar Versículo no Vocabulário
          </button>
          <button class="btn-action btn-speak" (click)="speak(getVerseText(v, activeLang), activeLang)">
            🔊 Ouvir Versículo Inteiro
          </button>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(15, 23, 42, 0.7);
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
      max-width: 680px;
      width: 100%;
      box-shadow: 0 20px 25px -5px rgba(0,0,0,0.15), 0 8px 10px -6px rgba(0,0,0,0.1);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      max-height: 92vh;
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
      font-size: 1.25rem;
      color: #0f172a;
      font-weight: 800;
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
      line-height: 1.5;
    }
    
    .equiv-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
      margin-top: 0.25rem;
    }
    @media (max-width: 640px) {
      .equiv-grid { grid-template-columns: 1fr; }
    }
    .equiv-card {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 0.85rem;
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }
    .equiv-card:hover {
      border-color: #3b82f6;
      background: #eff6ff;
    }
    .equiv-card.active-card {
      border-color: #f97316;
      background: #fff7ed;
    }
    .card-lang-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .btn-speak-icon {
      background: none;
      border: none;
      font-size: 0.85rem;
      cursor: pointer;
      padding: 0;
    }
    .equiv-word {
      font-weight: 700;
      font-size: 0.95rem;
      color: #0f172a;
      line-height: 1.4;
    }
    .equiv-ipa {
      font-size: 0.82rem;
      color: #334155;
      font-family: system-ui, -apple-system, sans-serif;
      line-height: 1.35;
    }

    /* JAPANESE WORDS IN MODAL CARD */
    .ja-modal-words-container {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      gap: 0.35rem 0.25rem;
      margin-top: 0.2rem;
    }
    .ja-word-box {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      padding: 0.1rem 0.2rem;
      border-radius: 4px;
    }
    .ja-kanji-row {
      font-size: 1.05rem;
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
      font-size: 0.62rem;
      color: #92400e;
      font-weight: 700;
      line-height: 1;
      margin-bottom: 2px;
    }
    .ja-romaji-below {
      font-size: 0.72rem;
      color: #2563eb;
      font-weight: 700;
      line-height: 1.1;
      margin-top: 2px;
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
  analysisMap: Record<string, any> = {
    "1": {
      grammar: "Oração Principal Narrativa e Cosmogônica",
      meaning: "Criação primordial do universo a partir do nada (ex nihilo) no primeiro ato divino.",
      root_note: "Heb: בְּרֵאשִׁית (Bereshit - Strong H7225) 'no princípio' e בָּרָא (Bara - Strong H1254) 'criou'.",
      linguistic_note: "PT: 'No princípio criou Deus' | EN: 'In the beginning God created' | JA: '初めに神は...を創造した' | FR: 'Au commencement, Dieu créa'"
    },
    "2": {
      grammar: "Estrutura Descritiva com Orações Coordenadas",
      meaning: "O estado inicial da terra amorfa, o abismo envolto em trevas e o movimento vivificador do Espírito de Deus sobre as águas.",
      root_note: "Heb: תֹּהוּ וָבֹהוּ (Tohu wa-Bohu - Strong H8414/H922) 'sem forma e vazia' e רָחַף (Rachap - Strong H7363) 'pairava/movia-se'.",
      linguistic_note: "PT: 'se movia' | EN: 'was hovering' | JA: '動いていた' (Ugokite ita) | FR: 'se mouvait'"
    },
    "3": {
      grammar: "Comando Soberano Divino em Modo Jussivo",
      meaning: "A criação da luz mediante o poder da palavra declarada de Deus.",
      root_note: "Heb: יְהִי אוֹר (Yehi or - Strong H1961/H216) 'Haja luz'.",
      linguistic_note: "PT: 'Haja luz' | EN: 'Let there be light' | JA: '光があれ' (Hikari ga are) | FR: 'Que la lumière soit!'"
    },
    "4": {
      grammar: "Oração de Avaliação Divina e Separação",
      meaning: "A aprovação da luz por Deus e a separação entre a luz e a escuridão.",
      root_note: "Heb: וַיַּרְא אֱלֹהִים כִּי-טוֹב (Vayyar Elohim ki-tov - Strong H7200/H2896) 'E viu Deus que era bom'.",
      linguistic_note: "PT: 'fez separação' | EN: 'separated' | JA: '分けられた' (Wakerareta) | FR: 'sépara'"
    },
    "5": {
      grammar: "Oração de Nomeação e Ciclo Temporal",
      meaning: "A instituição dos nomes 'Dia' e 'Noite', concluindo o primeiro dia criativo.",
      root_note: "Heb: וַיִּקְרָא (Vayyiqra - Strong H7121) 'E chamou/nomeou'.",
      linguistic_note: "PT: 'E foi a tarde e a manhã, o dia primeiro' | JA: '第一日' (Dai-ichi nichi)"
    }
  };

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
    19: "[i ˈfoj ɐ ˈtaʁ.dʒi i ɐ mɐˈɲɐ̃, u ˈdʒi.ɐ kwaʁˈtu]",
    20: "[i ˈdʒi.si djawʃ: pɾo.duˈzɐ̃w ɐʃ ˈa.ɡwɐʃ a.bun.dɐ̃.tʃe.mẽ.tʃi e.lɛ.mẽ.tuʃ vi.vẽ.tʃiʃ; i ˈvo.ẽj ɐʃ ˈa.viʃ ˈso.bɾi ɐ ˈtɛ.ʁɐ, nɐ eʃ.pɐ̃ˈsɐ̃w duʃ ˈsɛ.uʃ]",
    21: "[i djawʃ kɾiˈo uʃ ˈɡɾɐ̃.dʒiʃ a.ni.ma.jʃ ma.ɾi.ɲuʃ, i ˈto.du u ˈseʁ vi.vẽ.tʃi ki si moˈve, ki ɐʃ ˈa.ɡwɐʃ pɾo.du.zi.ɾɐ̃w a.bun.dɐ̃.tʃe.mẽ.tʃi se.ɡũ.du ɐʃ su.ɐʃ eʃ.pɛ.si.iʃ; i ˈto.dɐ ˈa.vi dʒi ˈa.lɐʃ se.ɡũ.du ɐ sua eʃ.pɛ.si.i; i ˈvi.u djawʃ ki ˈɛ.ɾɐ bõ]",
    22: "[i djawʃ uʃ a.bẽ.soˈo, dʒi.ˈzẽ.du: fɾu.tʃi.fi.ka.j, i mul.tʃi.pli.ka.j, i ẽ.ʃe.j ɐʃ ˈa.ɡwɐʃ nuʃ ˈma.ɾiʃ; i ɐʃ ˈa.viʃ si mul.tʃi.pli.kẽj nɐ ˈtɛ.ʁɐ]",
    23: "[i ˈfoj ɐ ˈtaʁ.dʒi i ɐ mɐˈɲɐ̃, u ˈdʒi.ɐ kĩ.tu]",
    24: "[i ˈdʒi.si djawʃ: pɾo.duˈzɐ ɐ ˈtɛ.ʁɐ ˈse.ɾeʃ vi.vẽ.tʃiʃ se.ɡũ.du ɐ su.ɐʃ eʃ.pɛ.si.iʃ; ka.ˈtʃi.kuʃ, e ɾɛp.tʃe.jʃ i ˈfe.ɾɐʃ da ˈtɛ.ʁɐ se.ɡũ.du ɐ su.ɐʃ eʃ.pɛ.si.iʃ; i aˈsĩ ˈfoj]",
    25: "[i ˈfeʃ djawʃ ɐʃ ˈfe.ɾɐʃ da ˈtɛ.ʁɐ se.ɡũ.du ɐ su.ɐʃ eʃ.pɛ.si.iʃ, i u ka.ˈtʃi.ku se.ɡũ.du ɐ sua eʃ.pɛ.si.i, i ˈto.du u ɾɛp.tʃil da ˈtɛ.ʁɐ se.ɡũ.du ɐ sua eʃ.pɛ.si.i; i ˈvi.u djawʃ ki ˈɛ.ɾɐ bõ]",
    26: "[i ˈdʒi.si djawʃ: fa.ˈsɐ.muʃ u ˈho.mẽj ɐ ˈno.sɐ i.ma.ʒẽj, se.ɡũ.du ɐ ˈno.sɐ se.me.ʎɐ̃.sɐ; i do.mi.ni ˈso.bɾi uʃ pej.ʃiʃ du ˈmaʁ, i ˈso.bɾi ɐʃ ˈa.viʃ duʃ ˈsɛ.uʃ, i ˈso.bɾi u ka.ˈtʃi.ku, i ˈso.bɾi ˈto.dɐ ɐ ˈtɛ.ʁɐ, i ˈso.bɾi ˈto.du u ɾɛp.tʃil ki si mo.vi ˈso.bɾi ɐ ˈtɛ.ʁɐ]",
    27: "[i kɾiˈo djawʃ u ˈho.mẽj ɐ sua i.ma.ʒẽj; ɐ i.ma.ʒẽj dʒi djawʃ u kɾiˈo; ho.mẽj i mu.ˈʎɛʁ uʃ kɾiˈo]",
    28: "[i djawʃ uʃ a.bẽ.soˈo, i djawʃ ljiʃ ˈdʒi.si: fɾu.tʃi.fi.ka.j, i mul.tʃi.pli.ka.j, i ẽ.ˈʃe.j ɐ ˈtɛ.ʁɐ, i su.ʒej.ta.j-ɐ; i do.mi.na.j ˈso.bɾi uʃ pej.ʃiʃ du ˈmaʁ i ˈso.bɾi ɐʃ ˈa.viʃ duʃ ˈsɛ.uʃ, i ˈso.bɾi ˈto.du u a.ni.mal ki si mo.vi ˈso.bɾi ɐ ˈtɛ.ʁɐ]",
    29: "[i ˈdʒi.si djawʃ: eˈi ki voʃ ˈtẽ.ɲu da.du ˈto.dɐ ɐ eʁ.vɐ ki dɐ̃j ˈsẽ.tʃi, ki iʃˈta ˈso.bɾi ɐ ˈfa.si dʒi ˈto.dɐ ɐ ˈtɛ.ʁɐ; i ˈto.dɐ ɐ aʁ.vɔ.ɾi, ẽ ki a fɾu.tu ki dɐ̃j ˈsẽ.tʃi, se.ʁa pɐ.ɾɐ voʃ pɐ.ɾɐ mɐ̃.ti.mẽ.tu]",
    30: "[i a ˈto.du u a.ni.mal da ˈtɛ.ʁɐ, i a ˈto.dɐ ɐ ˈa.vi duʃ ˈsɛ.uʃ, i a ˈto.du u ɾɛp.tʃil da ˈtɛ.ʁɐ, ẽ ki a ɐ.ni.mɐ vi.vẽ.tʃi, ˈto.dɐ ɐ eʁ.vɐ ˈveʁ.dʒi se.ʁa pɐ.ɾɐ mɐ̃.ti.mẽ.tu; i aˈsĩ ˈfoj]",
    31: "[i ˈvi.u djawʃ ˈto.du u ki tI.ɲɐ ˈfei.tu, i eˈi ki ˈɛ.ɾɐ muĩ.tu bõ; i ˈfoj ɐ ˈtaʁ.dʒi i ɐ mɐˈɲɐ̃, u ˈdʒi.ɐ seʃ.tu]"
  };

  enIpaMap: Record<number, string> = {
    1: "[ɪn ðə bɪˈɡɪn.ɪŋ ɡɒd kɹiːˈeɪ.tɪd ðə ˈhɛv.ənz ænd ði ɜːθ]",
    2: "[naʊ ðə ɜːθ wɒz ˈfɔːm.lɪs ænd ˈɛmp.ti ˈdɑːk.nəs wɒz ˈəʊ.və ðə ˈsɜː.fɪs əv ðə diːp ænd ðə ˈspɪɹ.ɪt əv ɡɒd wɒz ˈhʌv.ə.ɹɪŋ ˈəʊ.və ðə ˈwɔː.təz]",
    3: "[ænd ɡɒd sɛd lɛt ðɛə biː laɪt ænd ðɛə wɒz laɪt]",
    4: "[ɡɒd sɔː ðæt ðə laɪt wɒz ɡʊd ænd hiː sɛp.ə.ɹeɪ.tɪd ðə laɪt frɒm ðə ˈdɑːk.nəs]",
    5: "[ɡɒd kɔːld ðə laɪt deɪ ænd ðə ˈdɑːk.nəs hiː kɔːld naɪt ænd ðɛə wɒz ˈiːv.nɪŋ ænd ðɛə wɒz ˈmɔː.nɪŋ ðə fɜːst deɪ]",
    6: "[ænd ɡɒd sɛd lɛt ðɛə biː ən vaʊt bɪˈtwiːn ðə ˈwɔː.təz tuː sɛp.ə.ɹeɪt ˈwɔː.tə frɒm ˈwɔː.tə]",
    7: "[soʊ ɡɒd meɪd ðə vaʊt ænd sɛp.ə.ɹeɪ.tɪd ðə ˈwɔː.tə ʌn.də ðə vaʊt frɒm ðə ˈwɔː.tə əˈbʌv ɪt ænd ɪt wɒz soʊ]",
    8: "[ɡɒd kɔːld ðə vaʊt skaɪ ænd ðɛə wɒz ˈiːv.nɪŋ ænd ðɛə wɒz ˈmɔː.nɪŋ ðə sɛk.ənd deɪ]",
    9: "[ænd ɡɒd sɛd lɛt ðə ˈwɔː.tə ʌn.də ðə skaɪ biː ɡæð.əd tuː wʌn pleɪs ænd lɛt dɹaɪ ɡɹaʊnd əˈpɪə ænd ɪt wɒz soʊ]",
    10: "[ɡɒd kɔːld ðə dɹaɪ ɡɹaʊnd lænd ænd ðə ɡæð.əd ˈwɔː.təz hiː kɔːld siːz ænd ɡɒd sɔː ðæt ɪt wɒz ɡʊd]",
    11: "[then ɡɒd sɛd lɛt ðə lænd pɹəˈdjuːs vɛdʒ.ɪˈteɪ.ʃən siːd bɛə.ɹɪŋ plɑːnts ænd tɹiːz ɒn ðə lænd ðæt bɛə fɹuːt wɪð siːd ɪn ɪt əˈkɔː.dɪŋ tuː ðɛə vaɪ.ə.əs kaɪndz ænd ɪt wɒz soʊ]",
    12: "[ðə lænd pɹəˈdjuːst vɛdʒ.ɪˈteɪ.ʃən plɑːnts bɛə.ɹɪŋ siːd əˈkɔː.dɪŋ tuː ðɛə kaɪndz ænd tɹiːz bɛə.ɹɪŋ fɹuːt wɪð siːd ɪn ɪt əˈkɔː.dɪŋ tuː ðɛə kaɪndz ænd ɡɒd sɔː ðæt ɪt wɒz ɡʊd]",
    13: "[ænd ðɛə wɒz ˈiːv.nɪŋ ænd ðɛə wɒz ˈmɔː.nɪŋ ðə θɜːd deɪ]",
    14: "[ænd ɡɒd sɛd lɛt ðɛə biː laɪts ɪn ðə vaʊt əv ðə skaɪ tuː sɛp.ə.ɹeɪt ðə deɪ frɒm ðə naɪt ænd lɛt ðəm sɜːv æz saɪnz tuː mɑːk seɪ.kɹɪd taɪmz ænd deɪz ænd jɪəz]",
    15: "[ænd lɛt ðəm biː laɪts ɪn ðə vaʊt əv ðə skaɪ tuː ɡɪv laɪt ɒn ðə ɜːθ ænd ɪt wɒz soʊ]",
    16: "[ɡɒd meɪd tuː ɡɹeɪt laɪts ðə ɡɹeɪ.tə laɪt tuː ɡʌv.ən ðə deɪ ænd ðə lɛs.ə laɪt tuː ɡʌv.ən ðə naɪt hiː æls.əʊ meɪd ðə stɑːz]",
    17: "[ɡɒd sɛt ðəm ɪn ðə vaʊt əv ðə skaɪ tuː ɡɪv laɪt ɒn ðə ɜːθ]",
    18: "[tuː ɡʌv.ən ðə deɪ ænd ðə naɪt ænd tuː sɛp.ə.ɹeɪt laɪt frɒm ˈdɑːk.nəs ænd ɡɒd sɔː ðæt ɪt wɒz ɡʊd]",
    19: "[ænd ðɛə wɒz ˈiːv.nɪŋ ænd ðɛə wɒz ˈmɔː.nɪŋ ðə fɔːθ deɪ]",
    20: "[ænd ɡɒd sɛd lɛt ðə ˈwɔː.tə tiːm wɪð lɪv.ɪŋ kɹiː.tʃəz ænd lɛt bɜːdz flaɪ əˈbʌv ðə ɜːθ əˈkrɒs ðə vaʊt əv ðə skaɪ]",
    21: "[soʊ ɡɒd kɹiːˈeɪ.tɪd ðə ɡɹeɪt kɹiː.tʃəz əv ðə siː ænd ˈɛv.ɹi lɪv.ɪŋ θɪŋ wɪð wɪtʃ ðə ˈwɔː.tə tiːmz ænd ðæt moʊvz əˈboʊt ɪn ɪt əˈkɔː.dɪŋ tuː ðɛə kaɪndz ænd ˈɛv.ɹi wɪŋd bɜːd əˈkɔː.dɪŋ tuː ɪts kaɪnd ænd ɡɒd sɔː ðæt ɪt wɒz ɡʊd]",
    22: "[ɡɒd blɛst ðəm ænd sɛd biː fɹuːt.fəl ænd ɪn.kɹiːs ɪn nʌm.bə ænd fɪl ðə ˈwɔː.tə ɪn ðə siːz ænd lɛt ðə bɜːdz ɪn.kɹiːs ɒn ðə ɜːθ]",
    23: "[ænd ðɛə wɒz ˈiːv.nɪŋ ænd ðɛə wɒz ˈmɔː.nɪŋ ðə fɪfθ deɪ]",
    24: "[ænd ɡɒd sɛd lɛt ðə lænd pɹəˈdjuːs lɪv.ɪŋ kɹiː.tʃəz əˈkɔː.dɪŋ tuː ðɛə kaɪndz ðə lɑɪv.stɒk ðə kɹiː.tʃəz ðæt moʊv əˈlɒŋ ðə ɡɹaʊnd ænd ðə waɪld a.nɪ.məlz eætʃ əˈkɔː.dɪŋ tuː ɪts kaɪnd ænd ɪt wɒz soʊ]",
    25: "[ɡɒd meɪd ðə waɪld a.nɪ.məlz əˈkɔː.dɪŋ tuː ðɛə kaɪndz ðə lɑɪv.stɒk əˈkɔː.dɪŋ tuː ðɛə kaɪndz ænd ɔːl ðə kɹiː.tʃəz ðæt moʊv əˈlɒŋ ðə ɡɹaʊnd əˈkɔː.dɪŋ tuː ðɛə kaɪndz ænd ɡɒd sɔː ðæt ɪt wɒz ɡʊd]",
    26: "[then ɡɒd sɛd lɛt ʌs meɪk mæn.kaɪnd ɪn aʊə ɪm.ɪdʒ ɪn aʊə laɪk.nəs soʊ ðæt ðeɪ meɪ ɹuːl ˈoʊ.və ðə fɪʃ ɪn ðə siː ænd ðə bɜːdz ɪn ðə skaɪ ˈoʊ.və ðə lɑɪv.stɒk ænd ɔːl ðə waɪld a.nɪ.məlz ænd ˈoʊ.və ɔːl ðə kɹiː.tʃəz ðæt moʊv əˈlɒŋ ðə ɡɹaʊnd]",
    27: "[soʊ ɡɒd kɹiːˈeɪ.tɪd mæn.kaɪnd ɪn hɪz oʊn ɪm.ɪdʒ ɪn ðə ɪm.ɪdʒ əv ɡɒd hiː kɹiːˈeɪ.tɪd meɪl ænd fiː.meɪl hiː kɹiːˈeɪ.tɪd ðəm]",
    28: "[ɡɒd blɛst ðəm ænd sɛd tuː ðəm biː fɹuːt.fəl ænd ɪn.kɹiːs ɪn nʌm.bə fɪl ðə ɜːθ ænd sʌb.djuː ɪt ɹuːl ˈoʊ.və ðə fɪʃ ɪn ðə siː ænd ðə bɜːdz ɪn ðə skaɪ ænd ˈoʊ.və ˈɛv.ɹi lɪv.ɪŋ kɹiː.tʃə ðæt moʊvz ɒn ðə ɡɹaʊnd]",
    29: "[then ɡɒd sɛd I ɡɪv juː ˈɛv.ɹi siːd bɛə.ɹɪŋ plɑːnt ɒn ðə feɪs əv ðə hoʊl ɜːθ ænd ˈɛv.ɹi tɹiː ðæt hæz fɹuːt wɪð siːd ɪn ɪt ðeɪ wɪl biː juːəz fɔː fuːd]",
    30: "[ænd tuː ɔːl ðə bɪːsts əv ðə ɜːθ ænd ɔːl ðə bɜːdz ɪn ðə skaɪ ænd ɔːl ðə kɹiː.tʃəz ðæt moʊv əˈlɒŋ ðə ɡɹaʊnd ˈɛv.ɹi.θɪŋ ðæt hæz ðə bɹɛθ əv laɪf ɪn ɪt I ɡɪv ˈɛv.ɹi ɡɹiːn plɑːnt fɔː fuːd ænd ɪt wɒz soʊ]",
    31: "[ɡɒd sɔː ɔːl ðæt hiː hæd meɪd ænd ɪt wɒz vɛɹ.i ɡʊd ænd ðɛə wɒz ˈiːv.nɪŋ ænd ðɛə wɒz ˈmɔː.nɪŋ ðə sɪksθ deɪ]"
  };

  frIpaMap: Record<number, string> = {
    1: "[o kɔ.mɑ̃s.mɑ̃, djø kʁe.a le sjø e la tɛʁ]",
    2: "[la tɛʁ etɛ ɛ̃.fɔʁm e vid; il i avɛ de te.nɛbʁ a la syʁ.fas də l‿a.bim, e l‿ɛs.pʁi də djø sə mu.vɛ o.dy.sy de z‿o]",
    3: "[djø di: kə la ly.mjɛʁ swa! e la ly.mjɛʁ fy]",
    4: "[djø vi kə la ly.mjɛʁ etɛ bɔn; e djø se.pa.ʁa la ly.mjɛʁ d‿avɛk le te.nɛbʁ]",
    5: "[djø a.pə.la la ly.mjɛʁ ʒuʁ, e il a.pə.la le te.nɛbʁ nyi. ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: sə fy lə pʁə.mje ʒuʁ]",
    6: "[djø di: qu'il j‿e.y yne ɛ̃.pʁɛs.sjɔ̃ ɑ̃.tʁə le z‿o, e qu'ɛl sə.pa.ʁə le z‿o d‿avɛk le z‿o]",
    7: "[e djø fi l‿ɛ̃.pʁɛs.sjɔ̃, e il se.pa.ʁa le z‿o ki sɔ̃ t‿o.də.su də l‿ɛ̃.pʁɛs.sjɔ̃ d‿avɛk le z‿o ki sɔ̃ t‿o.dy.sy də l‿ɛ̃.pʁɛs.sjɔ̃. e sə fy a.ĩ]",
    8: "[djø a.pə.la l‿ɛ̃.pʁɛs.sjɔ̃ sjø. ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: sə fy lə də.zjɛm ʒuʁ]",
    9: "[djø di: kə le z‿o ki sɔ̃ o.də.su dy sjø sə ʁa.sɑ̃bl ɑ̃ œ̃ sœl ly, e kə l‿e.lɛ.mɑ̃ sɛk pa.ʁɛs. e sə fy a.ĩ]",
    10: "[djø a.pə.la l‿e.lɛ.mɑ̃ sɛk tɛʁ, e il a.pə.la l‿a.sɑ̃.blə.mɑ̃ de z‿o mɛʁ. djø vi kə c‿etɛ bɔ̃]",
    11: "[pwi djø di: kə la tɛʁ pʁo.dɥiz də la vaʁv vɛʁt, de z‿ɛʁb pɔʁ.tɑ̃ də la sə.mɑ̃s, de z‿aʁbʁ fʁyi.tje pɔʁ.tɑ̃ dy fʁyi se.lɔ̃ lœʁ ɛs.pɛs e e.jɑ̃ ɑ̃ e.y lœʁ sə.mɑ̃s syʁ la tɛʁ. e sə fy a.ĩ]",
    12: "[la tɛʁ pʁo.dɥi.zi də la vaʁv vɛʁt, de z‿ɛʁb pɔʁ.tɑ̃ də la sə.mɑ̃s se.lɔ̃ lœʁ ɛs.pɛs, e de z‿aʁbʁ pɔʁ.tɑ̃ dy fʁyi e e.jɑ̃ ɑ̃ e.y lœʁ sə.mɑ̃s se.lɔ̃ lœʁ ɛs.pɛs. djø vi kə c‿etɛ bɔ̃]",
    13: "[ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: sə fy lə tʁwa.zjɛm ʒuʁ]",
    14: "[djø di: qu'il j‿e.y de ly.mi.nɛʁ ɑ̃ l‿ɛ̃.pʁɛs.sjɔ̃ dy sjø, pɔʁ sə.pa.ʁe lə ʒuʁ d‿avɛk la nyi; kə ce swa de siɲ pɔʁ le tɑ̃, le ʒuʁ e le z‿a.ne]",
    15: "[e qu'il se.ʁv də ly.mi.nɛʁ ɑ̃ l‿ɛ̃.pʁɛs.sjɔ̃ dy sjø pɔʁ e.kla.ʁe la tɛʁ. e sə fy a.ĩ]",
    16: "[djø fi le də ɡʁɑ̃ ly.mi.nɛʁ, lə ɡʁɑ̃ ly.mi.nɛʁ pɔʁ pʁe.si.de au ʒuʁ, e lə pə.ti ly.mi.nɛʁ pɔʁ pʁe.si.de a la nyi; il fi aus.si le z‿e.twal]",
    17: "[djø le pla.sa ɑ̃ l‿ɛ̃.pʁɛs.sjɔ̃ dy sjø, pɔʁ e.kla.ʁe la tɛʁ]",
    18: "[pɔʁ pʁe.si.de au ʒuʁ e a la nyi, e pɔʁ sə.pa.ʁe la ly.mjɛʁ d‿avɛk le te.nɛbʁ. djø vi kə c‿etɛ bɔ̃]",
    19: "[ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: sə fy lə ka.tʁi.jɛm ʒuʁ]",
    20: "[djø di: kə le z‿o pʁo.dɥiz ɑ̃ a.bɔ̃.dɑ̃s de z‿a.ni.mo vi.vɑ̃, e kə de z‿o.zo vol au-də.sy də la tɛʁ vers l‿ɛ̃.pʁɛs.sjɔ̃ dy sjø]",
    21: "[djø kʁe.a le ɡʁɑ̃ po.i.sɔ̃ e tous le z‿e.tʁə vi.vɑ̃ ki mu.v e ki pe.pl le z‿o se.lɔ̃ lœʁ ɛs.pɛs; il kʁe.a aus.si tous le z‿o.zo e.le se.lɔ̃ lœʁ ɛs.pɛs. djø vi kə c‿etɛ bɔ̃]",
    22: "[djø le be.ni, ɑ̃ di.sɑ̃: so.je fe.kɔ̃, myl.ti.pli.je, e ʁɛm.pli.se le z‿o de mɛʁ; e kə le z‿o.zo myl.ti.pli syʁ la tɛʁ]",
    23: "[ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: sə fy lə sɛ̃.kjɛm ʒuʁ]",
    24: "[djø di: kə la tɛʁ pʁo.dɥiz de z‿e.tʁə vi.vɑ̃ se.lɔ̃ lœʁ ɛs.pɛs, dy bɛ.taj, de ʁɛp.til, e de z‿a.ni.mo ter.ɛstʁ se.lɔ̃ lœʁ ɛs.pɛs. e sə fy a.ĩ]",
    25: "[djø fi le z‿a.ni.mo ter.ɛstʁ se.lɔ̃ lœʁ ɛs.pɛs, lə bɛ.taj se.lɔ̃ sɔ̃ n‿ɛs.pɛs, e tous le ʁɛp.til də la tɛʁ se.lɔ̃ lœʁ ɛs.pɛs. djø vi kə c‿etɛ bɔ̃]",
    26: "[pwi djø di: fa.sɔ̃ l‿ɔm a no.tʁə i.maʒ, se.lɔ̃ no.tʁə ʁɛs.ɑ̃.blɑ̃s, e qu'il do.min syʁ le po.i.sɔ̃ də la mɛʁ, syʁ le z‿o.zo dy sjø, syʁ lə bɛ.taj, syʁ tou.tə la tɛʁ, e syʁ tous le ʁɛp.til ki ʁɑ̃p syʁ la tɛʁ]",
    27: "[djø kʁe.a l‿ɔm a sɔ̃ n‿i.maʒ, il lə kʁe.a a l‿i.maʒ də djø, il kʁe.a l‿ɔm e la fam]",
    28: "[djø le be.ni, e djø lœʁ di: so.je fe.kɔ̃, myl.ti.pli.je, ʁɛm.pli.se la tɛʁ, e l‿a.sy.ʒɛ.ti.se; e do.mi.ne syʁ le po.i.sɔ̃ də la mɛʁ, syʁ le z‿o.zo dy sjø, e syʁ tout a.ni.mal ki mu.v syʁ la tɛʁ]",
    29: "[e djø di: vo.i.si, ʒə vu dɔn tou.tə eʁb pɔʁ.tɑ̃ də la sə.mɑ̃s e ki est a la syʁ.fas də tou.tə la tɛʁ, e tout aʁbʁ e.jɑ̃ ɑ̃ lui dy fʁyi d‿aʁbʁ e pɔʁ.tɑ̃ də la sə.mɑ̃s: ce sə.ʁa vo.tʁə ny.tʁi.tyʁ]",
    30: "[e a tout a.ni.mal də la tɛʁ, a tout o.zo dy sjø, e a tout ce ki ʁɑ̃p syʁ la tɛʁ, e.jɑ̃ ɑ̃ soi œ̃ sɔwf də vi, ʒə dɔn tou.tə eʁb vɛʁt pɔʁ ny.tʁi.tyʁ. e sə fy a.ĩ]",
    31: "[djø vi tout ce k‿il a.vɛ fai; e vo.i.si, c‿etɛ tʁɛ bɔ̃. ɛ̃.si, il i y œ̃ swaʁ, e il i y œ̃ ma.tɛ̃: sə fy lə si.zi.jɛm ʒuʁ]"
  };

  constructor(
    public appState: AppStateService,
    private speech: SpeechService
  ) {}

  get activeVerse(): Verse | null {
    const modal = this.appState.activeWordModal();
    if (!modal) return null;
    if (modal.verse) return modal.verse;

    const token = modal.token;
    const vId = token?.conceptId || token?.rawWord || '';
    return this.appState.verses().find(v => v.id === vId || ('Gênesis 1:' + v.verseNumber) === token?.rawWord) || this.appState.verses()[0] || null;
  }

  get activeLang(): SupportedLanguage {
    const modal = this.appState.activeWordModal();
    return modal?.lang || 'pt';
  }

  getAnalysis(vNum: number) {
    const s = String(vNum);
    return this.analysisMap[s] || {
      grammar: "Estrutura Sintática e Teológica de Gênesis 1:" + vNum,
      meaning: "Exegese completa e contexto bíblico do versículo " + vNum + " de Gênesis 1.",
      root_note: "Heb: Raízes Hebraicas do texto massorético (Strong H-Series).",
      linguistic_note: "Análise comparativa das traduções em Português, Inglês, Japonês e Francês."
    };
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

  getVersePhonetic(verse: Verse, lang: SupportedLanguage): string {
    const vNum = verse?.verseNumber || 1;
    if (lang === 'pt') return this.ptIpaMap[vNum] || '[nu pɾĩˈsi.pju kɾiˈo djawʃ uʃ ˈsɛ.uʃ i ɐ ˈtɛ.ʁɐ]';
    if (lang === 'en') return this.enIpaMap[vNum] || '[ɪn ðə bɪˈɡɪn.ɪŋ ɡɒd kɹiːˈeɪ.tɪd ðə ˈhɛv.ənz ænd ði ɜːθ]';
    if (lang === 'fr') return this.frIpaMap[vNum] || '[o kɔ.mɑ̃s.mɑ̃, djø kʁe.a le sjø e la tɛʁ]';
    return '—';
  }

  closeModal(): void {
    this.appState.closeWordModal();
  }

  selectLanguage(lang: SupportedLanguage): void {
    const modal = this.appState.activeWordModal();
    if (modal && modal.verse) {
      this.appState.openVerseModal(modal.verse, lang);
    }
  }

  saveVerse(verse: Verse): void {
    const dummyToken = { index: 0, rawWord: 'Gênesis 1:' + verse.verseNumber, conceptId: verse.id };
    this.appState.saveWord(dummyToken as any, this.activeLang);
  }

  speak(text: string, lang: SupportedLanguage): void {
    this.speech.speak(text, lang);
  }
}
