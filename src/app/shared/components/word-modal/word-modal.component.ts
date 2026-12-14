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

          <!-- Parallel Verse Translations Grid -->
          <div class="analysis-section">
            <div class="section-label">TRADUÇÕES PARALELAS E PRONÚNCIAS DO VERSÍCULO</div>
            <div class="equiv-grid">
              
              <!-- PT (SEM PRONÚNCIA) -->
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

              <!-- JA: FURIGANA SOBRE O KANJI, ROMAJI LOGO ABAIXO DO KANJI (SEM RÓTULOS) -->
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
                      <div *ngIf="appState.showRomaji()" class="ja-romaji-below">
                        {{ getJapaneseWordRomaji(t.rawWord) }}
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
      font-size: 1.2rem;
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

    /* JA MODAL WORDS CONTAINER */
    .ja-modal-words-container {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      gap: 0.35rem 0.25rem;
      line-height: 1.2;
      margin-top: 0.2rem;
    }

    .ja-word-box {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      vertical-align: bottom;
      padding: 0.1rem 0.15rem;
      border-radius: 4px;
    }

    .ja-kanji-row {
      font-size: 1.05rem;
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
      font-size: 0.62rem;
      color: #92400e;
      font-weight: 700;
      line-height: 1;
      margin-bottom: 2px;
      height: 0.7rem;
    }

    .plain-seg {
      display: inline-block;
      line-height: 1;
    }

    .ja-romaji-below {
      font-size: 0.7rem;
      font-weight: 700;
      color: #2563eb;
      line-height: 1.1;
      margin-top: 2px;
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
