import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStateService } from '../../../core/services/app-state.service';
import { SpeechService } from '../../../core/services/speech.service';
import { Verse, SupportedLanguage } from '../../../core/models/bible.model';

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

              <!-- JA -->
              <div class="equiv-card" (click)="selectLanguage('ja')" [class.active-card]="activeLang === 'ja'">
                <div class="card-lang-header">
                  <span class="badge-lang lang-ja">JA · 新改訳</span>
                  <button class="btn-speak-icon" (click)="$event.stopPropagation(); speak(getVerseText(v, 'ja'), 'ja')">🔊</button>
                </div>
                <div class="equiv-word">{{ getVerseText(v, 'ja') }}</div>
                <div class="equiv-romaji">Romaji: {{ getVerseRomaji(v.verseNumber) }}</div>
                <div class="equiv-kana">Hiragana: {{ getVerseKana(v.verseNumber) }}</div>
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
      max-width: 640px;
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
      gap: 0.3rem;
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
      font-size: 0.8rem;
      color: #475569;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .equiv-romaji {
      font-size: 0.8rem;
      font-weight: 700;
      color: #2563eb;
    }
    .equiv-kana {
      font-size: 0.78rem;
      color: #b45309;
      font-weight: 600;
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

  jaVerseMap: Record<string, { romaji: string; kana: string }> = {
    "1": { romaji: "Hajime ni Kami wa Ten to Chi wo sōzō shita.", kana: "はじめに かみは てんと ちを そうぞうした。" },
    "2": { romaji: "Chi wa katachi ga naku, nani mo nakatta. Yami ga ōmizu no ue ni ari, Kami no rei ga mizu no ue wo ugokite ita.", kana: "ちは かたちがなく、なにもなかった。やみが おおみずの うえに あり、かみの れいが みずの うえを うごいていた。" },
    "3": { romaji: "Kami wa ōserareta. \"Hikari ga are.\" Suruto hikari ga atta.", kana: "かみは おおせられた。「ひかりが あれ。」すると ひかりが あった。" },
    "4": { romaji: "Kami wa hikari wo yoshi to mirareta. Kami wa hikari to yami wo wakerareta.", kana: "かみは ひかりを よしと みられた。かみは ひかりと やみを わけられた。" },
    "5": { romaji: "Kami wa hikari wo hiru to naduke, yami wo yoru to nadukerareta. Yū ga ari, asa ga atta. Dai-ichi nichi.", kana: "かみは ひかりを ひると なづけ、やみを よると なづけられた。ゆうが あり、あすが あった。だいいちにち。" }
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

  getVersePhonetic(verse: Verse, lang: SupportedLanguage): string {
    const text = this.getVerseText(verse, lang);
    if (!text) return '—';
    const clean = text.replace(/[.,;:!?()"''«»「」『』\u3001\u3002、。]/g, '').trim().toLowerCase();
    return `/${clean}/`;
  }

  getVerseRomaji(vNum: number): string {
    const s = String(vNum);
    return this.jaVerseMap[s]?.romaji || 'Hajime ni Kami wa Ten to Chi wo sōzō shita.';
  }

  getVerseKana(vNum: number): string {
    const s = String(vNum);
    return this.jaVerseMap[s]?.kana || 'はじめに かみは てんと ちを そうぞうした。';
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
