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

          <!-- AUDIO PLAYBACK SPEED REGULATION IN MODAL -->
          <div class="analysis-section">
            <div class="section-label">VELOCIDADE DO ÁUDIO DA LEITURA</div>
            <div class="speed-buttons-row">
              <button *ngFor="let s of [0.5, 0.75, 1.0, 1.25, 1.5]"
                      class="btn-modal-speed"
                      [class.active]="appState.playbackSpeed() === s"
                      (click)="appState.setPlaybackSpeed(s)">
                {{ s }}x
              </button>
            </div>
          </div>

          <!-- Parallel Verse Translations & Pronunciations Grid -->
          <div class="analysis-section">
            <div class="section-label">TRADUÇÕES E PRONÚNCIAS PARALELAS DO VERSÍCULO</div>
            <div class="equiv-grid">
              
              <!-- PT (NO PRONUNCIATION / IPA NEEDED FOR PT) -->
              <div class="equiv-card" (click)="selectLanguage('pt')" [class.active-card]="activeLang === 'pt'">
                <div class="card-lang-header">
                  <span class="badge-lang lang-pt">PT · NVI</span>
                  <button class="btn-speak-icon" (click)="$event.stopPropagation(); speak(getVerseText(v, 'pt'), 'pt')">🔊</button>
                </div>
                <div class="equiv-word">{{ getVerseText(v, 'pt') }}</div>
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
                          <ng-template #plainSeg><span class="plain-seg">{{ seg.text }}</span></ng-template>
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
            🔊 Ouvir Versículo Inteiro ({{ appState.playbackSpeed() }}x)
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

    /* SPEED REGULATION BUTTONS ROW IN MODAL */
    .speed-buttons-row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-top: 0.25rem;
    }
    .btn-modal-speed {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      padding: 0.35rem 0.75rem;
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 700;
      color: #475569;
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-modal-speed.active {
      background: #f97316;
      color: #ffffff;
      border-color: #ea580c;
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

    /* JAPANESE WORDS IN MODAL CONTAINER WITH FURIGANA ON TOP & ROMAJI BELOW */
    .ja-modal-words-container {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      gap: 0.4rem 0.35rem;
      line-height: 1.3;
      margin-top: 0.2rem;
    }

    .ja-word-box {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      padding: 0.15rem 0.25rem;
      border-radius: 6px;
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
      font-size: 0.72rem;
      font-weight: 700;
      color: #2563eb;
      margin-top: 2px;
      line-height: 1;
      white-space: nowrap;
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

  enIpaMap: Record<number, string> = {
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

  frIpaMap: Record<number, string> = {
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
      '何もなかった': 'Nani mo nakatta',
      '何も': 'Nani mo',
      '大水の': 'Ōmizu no',
      '大水': 'Ōmizu',
      '上を': 'ue wo',
      '上に': 'ue ni',
      '上': 'ue',
      '霊가': 'rei ga',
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
      ' newspaper ': '',
      'すべて': 'subete',
      'やみが': 'yami ga',
      'やみ': 'yami',
      'すると': 'suruto',
      'それらは': 'sorera wa',
      'そのようになった': 'sono yō ni natta'
    };

    if (DICT[clean]) return DICT[clean];
    return clean;
  }

  getVersePhonetic(verse: Verse, lang: SupportedLanguage): string {
    if (lang === 'pt') return '';
    const vNum = verse?.verseNumber || 1;
    if (lang === 'en') return this.enIpaMap[vNum] || '[ɪn ðə bɪˈɡɪn.ɪŋ ɡɒd kɹiːˈeɪ.tɪd ðə ˈhɛv.ənz ænd ði ɜːθ]';
    if (lang === 'fr') return this.frIpaMap[vNum] || '[o kɔ.mɑ̃s.mɑ̃, djø kʁe.a le sjø e la tɛʁ]';
    return '';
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
