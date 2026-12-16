import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStateService } from '../../../core/services/app-state.service';
import { SpeechService } from '../../../core/services/speech.service';
import { Verse, SupportedLanguage, WordToken } from '../../../core/models/bible.model';
import { GEN2_TEXTS, GEN3_TEXTS } from '../../../core/data/bible-data';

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
            <h3>Gênesis {{ v.chapter || 1 }}:{{ v.verseNumber }} — Análise Interlinear</h3>
          </div>
          <button class="btn-close" (click)="closeModal()">✕</button>
        </div>

        <!-- Body -->
        <div class="modal-body">
          
          <!-- SPEED SELECTOR IN MODAL -->
          <div class="analysis-section">
            <div class="section-label">VELOCIDADE DO ÁUDIO DA LEITURA</div>
            <div class="speed-btn-group">
              <button *ngFor="let s of [0.5, 0.75, 1.0, 1.25, 1.5]"
                      class="btn-speed"
                      [class.active]="appState.playbackSpeed() === s"
                      (click)="appState.setPlaybackSpeed(s)">
                {{ s }}x
              </button>
            </div>
          </div>

          <div class="analysis-section">
            <div class="section-label">CLASSE GRAMATICAL E CONTEXTO DO VERSÍCULO</div>
                      <div class="analysis-section">
            <div class="section-label">CLASSE GRAMATICAL E CONTEXTO DO VERSÍCULO</div>
            <div class="analysis-value">{{ getAnalysis(v.verseNumber, v.chapter).grammar }}</div>
          </div>

          <div class="analysis-section">
            <div class="section-label">SIGNIFICADO E SENTIDO NO VERSÍCULO</div>
            <div class="analysis-value">{{ getAnalysis(v.verseNumber, v.chapter).meaning }}</div>
          </div>

          <!-- Parallel Verse Translations & Pronunciations Grid -->
          <div class="analysis-section">
            <div class="section-label">TRADUÇÕES E PRONÚNCIAS PARALELAS DO VERSÍCULO</div>
            <div class="equiv-grid">
              
              <!-- PT (NO PRONUNCIATION / IPA LINE) -->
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
            <div class="root-note-content">{{ getAnalysis(v.verseNumber, v.chapter).root_note }}</div>
          </div>

          <!-- Linguistic Note -->
          <div class="ling-note-box">
            <div class="ling-note-title">NOTA LINGUÍSTICA E GRAMÁTICA</div>
            <div class="ling-note-content">{{ getAnalysis(v.verseNumber, v.chapter).linguistic_note }}</div>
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

    .speed-btn-group {
      display: flex;
      gap: 0.5rem;
    }
    .btn-speed {
      flex: 1;
      padding: 0.4rem 0.6rem;
      border-radius: 6px;
      border: 1px solid #cbd5e1;
      background: #f8fafc;
      font-size: 0.8rem;
      font-weight: 700;
      color: #475569;
      cursor: pointer;
    }
    .btn-speed.active {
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

    .ja-modal-words-container {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      gap: 0.45rem 0.35rem;
      line-height: 1;
      margin-top: 0.2rem;
    }

    .ja-word-box {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      padding: 0.1rem 0.2rem;
      border-radius: 4px;
      vertical-align: bottom;
    }

    .ja-kanji-row {
      font-size: 1.05rem;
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
      justify-content: flex-end;
      vertical-align: bottom;
      line-height: 1;
      margin: 0;
      padding: 0;
    }

    rt {
      font-size: 0.6rem;
      color: #92400e;
      font-weight: 700;
      line-height: 1;
      margin-bottom: 2px;
      height: 0.7rem;
      text-align: center;
      display: block;
    }

    .plain-seg {
      display: inline-block;
      vertical-align: bottom;
      line-height: 1;
    }

    .ja-romaji-below {
      font-size: 0.72rem;
      font-weight: 700;
      color: #2563eb;
      margin-top: 2px;
      line-height: 1;
      text-align: center;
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

  JA_DICT: Record<string, [string, string]> = {
    '「': ['', ''],
    '」': ['', ''],
    'あなた': ['あなた', 'anata'],
    'あなたがたの': ['あなたがたの', 'anatagata no'],
    'あなた方に': ['あなたがたに', 'anatagata ni'],
    'あり': ['あり', 'ari'],
    'ある': ['ある', 'aru'],
    'かたちとして': ['かたちとして', 'katachi to shite'],
    'かわいた': ['かわいた', 'kawaita'],
    'が': ['が', 'ga'],
    'さあ': ['さあ', 'saa'],
    'すなわち': ['すなわち', 'sunawachi'],
    'すなわちいのちのあるすべてのものに': ['すなわちいのちのあるすべてのものに', 'sunawachi inochi no aru subete no mono ni'],
    'すべて': ['すべて', 'subete'],
    'すると': ['すると', 'suruto'],
    'そのようになった': ['そのようになった', 'sono yō ni natta'],
    'それがあなた': ['それがあなた', 'sore ga anata'],
    'それぞれの': ['それぞれの', 'sorezore no'],
    'それは': ['それは', 'sore wa'],
    'それらは': ['それらは', 'sorera wa'],
    'それらを': ['それらを', 'sorera wo'],
    'それを': ['それを', 'sore wo'],
    'ためのしるしとなれ': ['ためのしるしとなれ', 'tame no shirushi to nare'],
    'つくり': ['つくり', 'tsukuri'],
    'で': ['で', 'de'],
    'と': ['と', 'to'],
    'として': ['として', 'to shite'],
    'となる。': ['となる。', 'to naru.'],
    'となる': ['となる', 'to naru'],
    'とを': ['とを', 'to wo'],
    'に': ['に', 'ni'],
    'の': ['の', 'no'],
    'のものを': ['のものを', 'no mono wo'],
    'はうすべての': ['はうすべての', 'hau subete no'],
    'はうすべてのものを': ['はうすべてのものを', 'hau subete no mono wo'],
    'はうすべてのものをそれぞれの': ['はうすべてのものをそれぞれの', 'hau subete no mono wo sorezore no'],
    'はうもの': ['はうもの', 'hau mono'],
    'ほうの': ['ほうの', 'hō no'],
    'また': ['また', 'mata'],
    'やみ': ['やみ', 'yami'],
    'やみが': ['やみが', 'yami ga'],
    'られた': ['られた', 'rareta'],
    'われわれのの': ['われわれの', 'wareware no'],
    'を': ['を', 'wo'],
    'をご': ['をご', 'wo go'],
    'をわれわれののかたちとして': ['をわれわれのかたちとして', 'wo wareware no katachi to shite'],
    '一所に': ['いっしょに', 'issho ni'],
    '上': ['うえ', 'ue'],
    '上に': ['うえに', 'ue ni'],
    '上を': ['うえを', 'ue wo'],
    '下': ['した', 'shita'],
    '与える': ['あたえる', 'ataeru'],
    '与えた。': ['あたえた。', 'ataeta.'],
    '与えた': ['あたえた', 'ataeta'],
    '二つの': ['ふたつの', 'futatsu no'],
    '人': ['ひと', 'hito'],
    '仰せられた': ['おおせられた', 'ōserareta'],
    '休まれた': ['やすまれた', 'yasumareta'],
    '光': ['ひかり', 'hikari'],
    '光があれ': ['ひかりがあれ', 'hikari ga are'],
    '光があった': ['ひかりがあった', 'hikari ga atta'],
    '光と': ['ひかりと', 'hikari to'],
    '光を': ['ひかりを', 'hikari wo'],
    '光る': ['ひかる', 'hikaru'],
    '全地': ['ぜんち', 'zenchi'],
    '全地の': ['ぜんちの', 'zenchi no'],
    '初めに': ['はじめに', 'Hajime ni'],
    '動いていた': ['うごいていた', 'ugokite ita'],
    '動く': ['うごく', 'ugoku'],
    '動物': ['どうぶつ', 'dōbutsu'],
    '名づけられた': ['なづけられた', 'nadukerareta'],
    '名づけ': ['なづけ', 'naduke'],
    '命': ['いのち', 'inochi'],
    '地': ['ち', 'chi'],
    '地に': ['ちに', 'chi ni'],
    '地は': ['ちは', 'chi wa'],
    '地の': ['ちの', 'chi no'],
    '地を': ['ちを', 'chi wo'],
    '天': ['てん', 'ten'],
    '天に': ['てんに', 'ten ni'],
    '天の': ['てんの', 'ten no'],
    '天と': ['てんと', 'ten to'],
    '季節': ['きせつ', 'kisetsu'],
    '実': ['み', 'mi'],
    '実を結ぶ': ['みをむすぶ', 'mi wo musubu'],
    '家畜': ['かちく', 'kachiku'],
    '家畜を': ['かちくを', 'kachiku wo'],
    '家畜や': ['かちくや', 'kachiku ya'],
    '小': ['しょう', 'shō'],
    '小さい': ['ちいさい', 'chiisai'],
    '年': ['とし', 'toshi'],
    '年の': ['としの', 'toshi no'],
    '形': ['かたち', 'katachi'],
    '形がなく': ['かたちがなく', 'katachi ga naku'],
    '日': ['ひ', 'hi'],
    '星': ['ほし', 'hoshi'],
    '星を': ['ほしを', 'hoshi wo'],
    '朝': ['あさ', 'asa'],
    '朝があった': ['あすが あった', 'asa ga atta'],
    '木': ['き', 'ki'],
    '木を': ['きを', 'ki wo'],
    '果樹': ['かじゅ', 'kaju'],
    '果樹を': ['かじゅを', 'kaju wo'],
    '大空': ['おおぞら', 'ōzora'],
    '大空が': ['おおぞらが', 'ōzora ga'],
    '大空に': ['おおぞらに', 'ōzora ni'],
    '大空の': ['おおぞらの', 'ōzora no'],
    '大空を': ['おおぞらを', 'ōzora wo'],
    '大水': ['おおみず', 'ōmizu'],
    '大水の': ['おおみずの', 'ōmizu no'],
    '大きいほうの': ['おおきいほうの', 'ōkii hō no'],
    '大きな': ['おおきな', 'ōkina'],
    '夕': ['ゆう', 'yū'],
    '夕があり': ['ゆうがあり', 'yū ga ari'],
    '夜': ['よる', 'yoru'],
    '夜と': ['よると', 'yoru to'],
    '夜を': ['よるを', 'yoru wo'],
    '彼らに': ['かれらに', 'karera ni'],
    '彼らを': ['かれらを', 'karera wo'],
    '第二日': ['だいににち', 'Dai-ni nichi'],
    '第三日': ['だいさんにち', 'Dai-san nichi'],
    '第四日': ['だいよんにち', 'Dai-yon nichi'],
    '第五日': ['だいごにち', 'Dai-go nichi'],
    '第六日': ['だいろくにち', 'Dai-roku nichi'],
    '第一日': ['だいいちにち', 'Dai-ichi nichi'],
    '水': ['みず', 'mizu'],
    '水が': ['みずが', 'mizu ga'],
    '水に': ['みずに', 'mizu ni'],
    '水と': ['みずと', 'mizu to'],
    '水の': ['みずの', 'mizu no'],
    '水は': ['みずは', 'mizu wa'],
    '海': ['うみ', 'umi'],
    '海に': ['うみに', 'umi ni'],
    '海の': ['うみの', 'umi no'],
    '海と': ['うみと', 'umi to'],
    '海の水に': ['うみのみずに', 'umi no mizu ni'],
    '満ちよ': ['みちよ', 'michiyo'],
    '物': ['もの', 'mono'],
    '物があって': ['ものがあって', 'mono ga atte'],
    '物となり': ['ものとなり', 'mono tonari'],
    '物には': ['ものには', 'mono ni wa'],
    '物を': ['ものを', 'mono wo'],
    '男': ['おとこ', 'otoko'],
    '男と女': ['おとことおんな', 'otoko to onna'],
    '祝': ['いわ', 'iwa'],
    '祝福': ['しゅくふく', 'shukufuku'],
    '祝福された': ['しゅくふくされた', 'shukufuku sareta'],
    '祝福して': ['しゅくふくして', 'shukufuku shite'],
    '神': ['かみ', 'Kami'],
    '神が': ['かみが', 'Kami ga'],
    '神と': ['かみと', 'Kami to'],
    '神の': ['かみの', 'Kami no'],
    '神に': ['かみに', 'Kami ni'],
    '神は': ['かみは', 'Kami wa'],
    '神を': ['かみを', 'Kami wo'],
    '私': ['わたし', 'watashi'],
    '植物': ['しょくぶつ', 'shokubutsu'],
    '植物を': ['しょくぶつを', 'shokubutsu wo'],
    '草': ['くさ', 'kusa'],
    '種類に': ['しゅるいに', 'shurui ni'],
    'ご自身': ['ごじしん', 'go-jishin'],
    '全体': ['ぜんたい', 'zentai'],
    '分けさせられた': ['わけさせられた', 'wakesaserareta'],
    '分けよ': ['わけよ', 'wakeyo'],
    '分けられた': ['分けられた', 'wakerareta'],
    '創造された': ['そうぞうされた', 'sōzō sareta'],
    '創造し': ['そうぞうし', 'sōzō shi'],
    '創造した': ['そうぞうした', 'sōzō shita'],
    '司らせ': ['つかさどらせ', 'tsukasadorase'],
    '司らせられた': ['つかさどらせられた', 'tsukasadorasereata'],
    '増えよ': ['ふえよ', 'fueyo'],
    '従えよ': ['したがえよ', 'shitagaeyo'],
    '昼と': ['ひると', 'hiru to'],
    '昼を': ['ひるを', 'hiru wo'],
    '昼': ['ひる', 'hiru'],
    '治めさせよう': ['おさめさせよう', 'osamesaseyō'],
    '治めよ': ['おさめよ', 'osameyo'],
    '照らさせ': ['てらさせ', 'terasase'],
    '照らせ': ['てらせ', 'terase'],
    '現れよ': ['あらわれよ', 'arawareyo'],
    '生き物': ['いきもの', 'ikimono'],
    '生き物の': ['いきものの', 'ikimono no'],
    '生き物を': ['いきものを', 'ikimono wo'],
    '生じさせた': ['しょうじさせた', 'shōjisaseta'],
    '生じる': ['しょうじる', 'shōjiru'],
    '生ぜよ': ['しょうぜよ', 'shōzeyo'],
    '生めよ': ['うめよ', 'umeyo'],
    '種': ['たね', 'tane'],
    '種のある': ['たねのある', 'tane no aru'],
    '種を': ['たねを', 'tane wo'],
    '間をつくり': ['あいだをつくり', 'aida wo tsukuri'],
    '間を': ['あいだを', 'aida wo'],
    '類にしたがって': ['るいにしたがって', 'rui ni shitagatte'],
    '飛べ': ['とべ', 'tobe'],
    '鳥': ['とり', 'tori'],
    '鳥は': ['とりは', 'tori wa'],
    '獣': ['けもの', 'kemono'],
    '獣と': ['けものと', 'kemono to'],
    '獣を': ['けものを', 'kemono wo'],
    '翼': ['つばさ', 'tsubasa'],
    '翼のある': ['つばさのある', 'tsubasa no aru'],
    '身': ['み', 'mi'],
    '自身のかたちとして': ['じしんのかたちとして', 'jishin no katachi to shite'],
    '置き': ['おき', 'oki'],
    '群れを': ['むれを', 'mure wo'],
    '群がり': ['むらがり', 'muragari'],
    '群がる': ['むらがる', 'muragaru'],
    '食物': ['しょくもつ', 'shokumotsu'],
    '見られた': ['みられた', 'mirareta'],
    '見よ': ['みよ', 'miyo'],
    '見よ。': ['みよ。', 'miyo.'],
    '言われた。': ['いわれた。', 'iwareta.'],
    '言われた': ['いわれた', 'iwareta'],
    '面': ['おもて', 'omote'],
    '面にある': ['おもてにある', 'omote ni aru'],
    '方': ['ほう', 'hō'],
    '方に': ['ほうに', 'hō ni'],
    '何もなかった': ['なにもなかった', 'nani mo nakatta'],
    '所を': ['ところを', 'tokoro wo'],
    '生じさせよ': ['しょうじさせよ', 'shōjisaseyo'],
    '緑の': ['みどもの', 'midori no'],
    '良かった': ['よかった', 'yokatta'],
    '良しと': ['よしと', 'yoshi to'],
    '造られた': ['つくられた', 'tsukurareta'],
    '造ろう': ['つくろう', 'tsukurō'],
    '陸と': ['りくと', 'riku to'],
    '集まった': ['あつまった', 'atsumatta'],
    '集まり': ['あつまり', 'atsumari'],
    '霊が': ['れいが', 'rei ga'],
    '非常に': ['ひじょうに', 'hijō ni'],
    '魚': ['さかな', 'sakana']
  };

    enIpaMap: Record<number, string> = {
    1: "(in dâ biguining gód criêitid dâ hévêns endi di êrth)",
    2: "(náu dâ êrth uós fórmles endi émpiti, dárknes uós ôver dâ sêrfas óv dâ díp, endi dâ spírit óv gód uós hávêring ôver dâ uótêrz)",
    3: "(endi gód séd, 'lét dèr bí láit,' endi dèr uós láit)",
    4: "(gód só dæt dâ láit uós gúd, endi hí séparêitid dâ láit fróm dâ dárknes)",
    5: "(gód kóld dâ láit 'dêi,' endi dâ dárknes hí kóld 'náit.' endi dèr uós ívning, endi dèr uós mórning—dâ fêrst dêi)",
    6: "(endi gód séd, 'lét dèr bí ê vólt bituín dâ uótêrz tu séparêit uótêr fróm uótêr.')",
    7: "(sô gód mêid dâ vólt endi séparêitid dâ uótêr ándêr dâ vólt fróm dâ uótêr abáv it. endi it uós sô)",
    8: "(gód kóld dâ vólt 'skái.' endi dèr uós ívning, endi dèr uós mórning—dâ sékond dêi)",
    9: "(endi gód séd, 'lét dâ uótêr ándêr dâ skái bí gædêrd tu uán plêis, endi lét drái gráund apíer.' endi it uós sô)",
    10: "(gód kóld dâ drái gráund 'lænd,' endi dâ gædêrd uótêrz hí kóld 'sís.' endi gód só dæt it uós gúd)",
    11: "(dên gód séd, 'lét dâ lænd prodús vedjetêichan: síd-béring plænts endi trís ón dâ lænd dæt bèr frút uith síd in it, akórding tu dèr vêrias káiends.' endi it uós sô)",
    12: "(dâ lænd prodúst vedjetêichan: plænts béring síd akórding tu dèr káiends endi trís béring frút uith síd in it akórding tu dèr káiends. endi gód só dæt it uós gúd)",
    13: "(endi dèr uós ívning, endi dèr uós mórning—dâ thêrd dêi)",
    14: "(endi gód séd, 'lét dèr bí láits in dâ vólt óv dâ skái tu séparêit dâ dêi fróm dâ náit, endi lét dêm sêrv æz sáiens tu márk sêikred táims, endi dêis endi yíers,')",
    15: "('endi lét dêm bí láits in dâ vólt óv dâ skái tu giv láit ón dâ êrth.' endi it uós sô)",
    16: "(gód mêid tú grêit láits—dâ grêitêr láit tu gávêrn dâ dêi endi dâ léser láit tu gávêrn dâ náit. hí ólsô mêid dâ stárs)",
    17: "(gód sét dêm in dâ vólt óv dâ skái tu giv láit ón dâ êrth,)",
    18: "(tu gávêrn dâ dêi endi dâ náit, endi tu séparêit láit fróm dâ dárknes. endi gód só dæt it uós gúd)",
    19: "(endi dèr uós ívning, endi dèr uós mórning—dâ fórth dêi)",
    20: "(endi gód séd, 'lét dâ uótêr tím uith líving kríachêrz, endi lét bêrds flái abáv dâ êrth acrós dâ vólt óv dâ skái.')",
    21: "(sô gód criêitid dâ grêit kríachêrz óv dâ sí endi évri líving thing uith uítch dâ uótêr tíms endi dæt múvs abáut in it, akórding tu dèr káiends, endi évri uíngd bêrd akórding tu its káiend. endi gód só dæt it uós gúd)",
    22: "(gód blésid dêm endi séd, 'bí frútful endi inkrís in námbr endi fil dâ uótêr in dâ sís, endi lét dâ bêrds inkrís ón dâ êrth.')",
    23: "(endi dèr uós ívning, endi dèr uós mórning—dâ fífth dêi)",
    24: "(endi gód séd, 'lét dâ lænd prodús líving kríachêrz akórding tu dèr káiends: dâ láivstok, dâ kríachêrz dæt múv alóng dâ gráund, endi dâ uáiold ǽnimals, ítch akórding tu its káiend.' endi it uós sô)",
    25: "(gód mêid dâ uáiold ǽnimals akórding tu dèr káiends, dâ láivstok akórding tu dèr káiends, endi ól dâ kríachêrz dæt múv alóng dâ gráund akórding tu dèr káiends. endi gód só dæt it uós gúd)",
    26: "(dên gód séd, 'lét ás mêik mænkaíend in áur ímadj, in áur láiknes, sô dæt dhêi mêi rúl ôver dâ fish in dâ sí endi dâ bêrds in dâ skái, ôver dâ láivstok endi ól dâ uáiold ǽnimals, endi ôver ól dâ kríachêrz dæt múv alóng dâ gráund.')",
    27: "(sô gód criêitid mænkaíend in híz ôun ímadj, in dâ ímadj óv gód hí criêitid dêm; mêiol endi fímêiol hí criêitid dêm)",
    28: "(gód blésid dêm endi séd tu dêm, 'bí frútful endi inkrís in námbr; fil dâ êrth endi sabdú it. rúl ôver dâ fish in dâ sí endi dâ bêrds in dâ skái endi ôver évri líving kríachêr dæt múvs ón dâ gráund.')",
    29: "(dên gód séd, ái giv yú évri síd-béring plænt ón dâ fêis óv dâ hôul êrth endi évri trí dæt hæz frút uith síd in it. dhêi uíl bí yúorz fór fúd)",
    30: "(endi tu ól dâ bísts óv dâ êrth endi ól dâ bêrds in dâ skái endi ól dâ kríachêrz dæt múv alóng dâ gráund—évriting dæt hæz dâ bréth óv láif in it—ái giv évri grín plænt fór fúd. endi it uós sô)",
    31: "(gód só ól dæt hí hæd mêid, endi it uós véri gúd. endi dèr uós ívning, endi dèr uós mórning—dâ síksth dêi)"
  };

  frIpaMap: Record<number, string> = {
    1: "(ô komãsmã, diê kréâ lê siê ê lâ têr)",
    2: "(lâ têr etê ẽfôrm ê vid; il i avê dê tênêbrâ â lâ sürfas dâ labim, ê lêspri dâ diê sê muvê ô-dsü dê zô)",
    3: "(diê di: kê lâ lümiêr suâ! Ê lâ lümiêr fü)",
    4: "(diê vi kê lâ lümiêr etê bon; ê diê séparâ lâ lümiêr davêk lê tênêbr)",
    5: "(diê apêlâ lâ lümiêr jur, ê il apêlâ lê tênêbr nüi. Ẽsi, il i ü ẽ suar, ê il i ü ẽ matẽ: sê fü lê prômê jur)",
    6: "(diê di: kil i ê ün étãdü ãtr lê zô, ê kêl sépar lê zô davêk lê zô)",
    7: "(ê diê fi létãdü, ê il séparâ lê zô ki sõ ô-dsû dâ létãdü davêk lê zô ki sõ ô-dsü dâ létãdü. Ê sôlâ fü ẽsi)",
    8: "(diê apêlâ létãdü siêl. Ẽsi, il i ü ẽ suar, ê il i ü ẽ matẽ: sê fü lê sôgõ jur)",
    9: "(diê di: kê lê zô ki sõ ô-dsû dü siêl sê rasãblẽ ã nẽ sœl liê, ê kê lê sêk parês. Ê sôlâ fü ẽsi)",
    10: "(diê apêlâ lê sêk têr, ê il apêlâ lamâ dê zô mêr. Diê vi kê sôlâ etê bõ)",
    11: "(püi diê di: kê lâ têr prôdüiz dâ lâ vêrdür, dâ lêrb portã dâ lâ sômãs, dê zarbr früitiê donã dü früi sôlõ lœr êspɛs ê êjã ã nœ lœr sômãs sür lâ têr. Ê sôlâ fü ẽsi)",
    12: "(lâ têr prôdüizi dâ lâ vêrdür, dâ lêrb portã dâ lâ sômãs sôlõ sõ êspɛs, ê dê zarbr donã dü früi ê êjã ã nœ lœr sômãs sôlõ lœr êspɛs. Diê vi kê sôlâ etê bõ)",
    13: "(ẽsi, il i ü ẽ suar, ê il i ü ẽ matẽ: sê fü lê trôaziêm jur)",
    14: "(diê di: kil i ê dê lüminêr dã létãdü dü siêl, pur séparê lê jur davêk lâ nüi; kê sê suã dê siñ pur markê lê zépok, lê jur ê lê zanê)",
    15: "(ê kils sêrv dâ lüminêr dã létãdü dü siêl, pur êklêrê lâ têr. Ê sôlâ fü ẽsi)",
    16: "(diê fi lê dœ grã lüminêr, lê plü grã lüminêr pur prézidê ô jur, ê lê plü ptit lüminêr pur prézidê â lâ nüi; il fi ôsi lê zêtual)",
    17: "(diê lê plasâ dã létãdü dü siêl, pur êklêrê lâ têr)",
    18: "(pur prézidê ô jur ê â lâ nüi, ê pur séparê lâ lümiêr davêk lê tênêbr. Diê vi kê sôlâ etê bõ)",
    19: "(ẽsi, il i ü ẽ suar, ê il i ü ẽ matẽ: sê fü lê katriêm jur)",
    20: "(diê di: kê lê zô prôdüiz ã nabõdãs dê zanimô vivã, ê kê dê zuazô vol sür lâ têr vêr létãdü dü siêl)",
    21: "(diê kréâ lê grã puasõ ê tu lê zanimô vivã ki sê mœv ê kê lê zô prôdüizir ã nabõdãs sôlõ lœr zêspɛs; il kréâ ôsi tut uazô êlê sôlõ sõ êspɛs. Diê vi kê sôlâ etê bõ)",
    22: "(diê lê béni, ã dizã: suajê fékõ, mültipliê, ê rãplisê lê zô dê mêr; ê kê lê zuazô mültipli sür lâ têr)",
    23: "(ẽsi, il i ü ẽ suar, ê il i ü ẽ matẽ: sê fü lêẽkiêm jur)",
    24: "(diê di: kê lâ têr prôdüiz dê zanimô vivã sôlõ lœr êspɛs, dü bêtaj, dê rɛptil ê dê zanimô têrêstr, sôlõ lœr êspɛs. Ê sôlâ fü ẽsi)",
    25: "(diê fi lê zanimô dâ lâ têr sôlõ lœr êspɛs, lê bêtaj sôlõ sõ êspɛs, ê tu lê rɛptil dâ lâ têr sôlõ lœr êspɛs. Diê vi kê sôlâ etê bõ)",
    26: "(püi diê di: fêzõ lom â notr imaj, sôlõ notr rêsãblãs, ê kil domin sür lê puasõ dâ lâ mêr, sür lê zuazô dü siêl, sür lê bêtaj, sür tut lâ têr, ê sür tu lê rɛptil ki rãp sür lâ têr)",
    27: "(diê kréâ lom â sõ imaj, il lê kréâ â limaj dâ diê, il kréâ lom ê lâ fam)",
    28: "(diê lê béni, ê diê lœr di: suajê fékõ, mültipliê, rãplisê lâ têr, ê lasüjêtisê; ê dominê sür lê puasõ dâ lâ mêr, sür lê zuazô dü siêl, ê sür tut animô ki sê mœ sür lâ têr)",
    29: "(ê diê di: vuasi, jê vu don tut êrb portã dâ lâ sômãs ê ki ɛ tâ lâ sürfas dâ tut lâ têr, ê tut arbr êjã ã lüi dü früi darbr ê portã dâ lâ sômãs: sê sôrâ votr nuritür)",
    30: "(ê â tut animô dâ lâ têr, â tut uazô dü siêl, ê â tut sê ki sê mœ sür lâ têr, êjã ã suâ ẽ sufl dâ vi, jê don tut êrb vêrt pur nuritür. Ê sôlâ fü ẽsi)",
    31: "(diê vi tu sê kil avê fê; ê vuasi, sôlâ etê trê bõ. Ẽsi, il i ü ẽ suar, ê il i ü ẽ matẽ: sê fü lê siziêm jur)"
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

  getAnalysis(vNum: number, chNum: number = 1) {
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

  getJapaneseWordRomaji(rawWord: string): string {
    if (!rawWord) return '';
    const clean = rawWord.replace(/[.,;!?:""''「」。（）]/g, '').trim();
    if (!clean) return '';

    if (this.JA_DICT[clean]) {
      return this.JA_DICT[clean][1];
    }

    const kanaMap: Record<string, string> = {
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
      'ぱ':'pa','ぴ':'pi','ぷ':'pu','ぺ':'pe','ぽ':'po'
    };

    let rom = '';
    for (const ch of clean) {
      if (kanaMap[ch]) rom += kanaMap[ch];
      else rom += ch;
    }
    return rom;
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

    if (this.JA_DICT[clean]) {
      const fullReading = this.JA_DICT[clean][0];
      const match = clean.match(/^([\u4e00-\u9faf]+)([\u3040-\u309f]*)$/);
      if (match) {
        const kanjiPart = match[1];
        const suffix = match[2];
        if (suffix && fullReading.endsWith(suffix)) {
          const kanjiReading = fullReading.substring(0, fullReading.length - suffix.length);
          return [
            { text: kanjiPart, furigana: kanjiReading, isKanji: true },
            { text: suffix + punct, furigana: '', isKanji: false }
          ];
        } else if (!suffix) {
          return [{ text: kanjiPart + punct, furigana: fullReading, isKanji: true }];
        }
      }
    }

    const segments: { text: string; furigana: string; isKanji: boolean }[] = [];
    let i = 0;
    while (i < clean.length) {
      const ch = clean[i];
      if (/[\u4e00-\u9faf]/.test(ch)) {
        segments.push({ text: ch, furigana: '', isKanji: true });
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
    if (!verse) return '';
    const chNum = verse.chapter || 1;
    const vNum = verse.verseNumber || 1;

    if (chNum === 1) {
      if (lang === 'en') return this.enIpaMap[vNum] || this.generateEnPhonetic(this.getVerseText(verse, 'en'));
      if (lang === 'fr') return this.frIpaMap[vNum] || this.generateFrPhonetic(this.getVerseText(verse, 'fr'));
    } else if (chNum === 2) {
      if (GEN2_TEXTS && (GEN2_TEXTS as any)[vNum]) {
        const item = (GEN2_TEXTS as any)[vNum];
        if (lang === 'en' && item.en_phon) return item.en_phon;
        if (lang === 'fr' && item.fr_phon) return item.fr_phon;
      }
    } else if (chNum === 3) {
      if (GEN3_TEXTS && (GEN3_TEXTS as any)[vNum]) {
        const item = (GEN3_TEXTS as any)[vNum];
        if (lang === 'en' && item.en_phon) return item.en_phon;
        if (lang === 'fr' && item.fr_phon) return item.fr_phon;
      }
    }

    if (lang === 'en') return this.generateEnPhonetic(this.getVerseText(verse, 'en'));
    if (lang === 'fr') return this.generateFrPhonetic(this.getVerseText(verse, 'fr'));
    return '';
  }

generateEnPhonetic(text: string): string {
    if (!text) return '';
    const wordMap: Record<string, string> = {
      'in': 'in', 'the': 'dâ', 'beginning': 'biguining', 'god': 'gód', 'created': 'criêitid',
      'heavens': 'hévêns', 'and': 'endi', 'earth': 'êrth', 'now': 'náu', 'was': 'uós',
      'formless': 'fórmles', 'empty': 'émpiti', 'darkness': 'dárknes', 'over': 'ôver',
      'surface': 'sêrfas', 'of': 'óv', 'deep': 'díp', 'spirit': 'spírit', 'hovering': 'hávêring',
      'waters': 'uótêrz', 'said': 'séd', 'let': 'lét', 'there': 'dèr', 'be': 'bí',
      'light': 'láit', 'saw': 'só', 'that': 'dæt', 'good': 'gúd', 'separated': 'séparêitid',
      'from': 'fróm', 'called': 'kóld', 'day': 'dêi', 'he': 'hí', 'night': 'náit',
      'evening': 'ívning', 'morning': 'mórning', 'first': 'fêrst', 'second': 'sékond',
      'third': 'thêrd', 'fourth': 'fórth', 'fifth': 'fífth', 'sixth': 'síksth',
      'seventh': 'séventh', 'thus': 'dás', 'were': 'uêr', 'completed': 'komplítid',
      'all': 'ól', 'their': 'dèr', 'vast': 'vást', 'array': 'arêi', 'by': 'bái',
      'finished': 'fínisht', 'work': 'uêrk', 'had': 'hæd', 'been': 'bín', 'doing': 'dúing',
      'so': 'sô', 'on': 'ón', 'rested': 'réstid', 'his': 'híz', 'blessed': 'blésid',
      'made': 'mêid', 'it': 'it', 'holy': 'hôli', 'because': 'bikóz', 'creating': 'criêiting',
      'done': 'dán', 'this': 'dís', 'is': 'iz', 'account': 'akáunt', 'when': 'uên',
      'they': 'dhêi', 'lord': 'lórd', 'no': 'nô', 'shrub': 'shráb', 'yet': 'yét',
      'appeared': 'apíerd', 'plant': 'plænt', 'sprung': 'spráng', 'up': 'áp', 'for': 'fór',
      'not': 'nót', 'sent': 'sént', 'rain': 'rêin', 'but': 'bát', 'streams': 'stríms',
      'came': 'kêim', 'watered': 'uótêrd', 'whole': 'hôul', 'ground': 'gráund',
      'formed': 'fórmd', 'man': 'mæn', 'dust': 'dást', 'breathed': 'bríthd',
      'into': 'íntu', 'nostrils': 'nóstrils', 'breath': 'bréth', 'life': 'láif',
      'became': 'bikêim', 'living': 'líving', 'being': 'bíing', 'planted': 'plæntid',
      'garden': 'gárdên', 'east': 'íst', 'eden': 'êden', 'put': 'pút', 'trees': 'trís',
      'grow': 'grôu', 'out': 'áut', 'pleasing': 'plízing', 'eye': 'ái', 'food': 'fúd',
      'middle': 'mídle', 'tree': 'trí', 'knowledge': 'nóledj', 'evil': 'ívil',
      'river': 'rívêr', 'flowed': 'flôud', 'four': 'fór', 'headwaters': 'héduótêrz',
      'gold': 'gôuld', 'aromatic': 'arômætik', 'resin': 'rézin', 'onyx': 'óniks',
      'name': 'nêim', 'took': 'túk', 'take': 'têik', 'care': 'kèr', 'commanded': 'komændid',
      'you': 'yú', 'are': 'ár', 'free': 'frí', 'eat': 'ít', 'any': 'éni', 'must': 'mást',
      'die': 'dái', 'alone': 'alôun', 'make': 'mêik', 'helper': 'hélpêr', 'suitable': 'sútabl',
      'brought': 'brót', 'see': 'sí', 'whatever': 'uatêvêr', 'birds': 'bêrds',
      'wild': 'uáiold', 'animals': 'ǽnimals', 'beasts': 'bísts', 'cattle': 'kætl',
      'flesh': 'flésh', 'bone': 'bôun', 'woman': 'uúman', 'wife': 'uáif', 'father': 'fádhêr',
      'mother': 'mádhêr', 'united': 'iunáitid', 'one': 'uán', 'naked': 'nêikid',
      'felt': 'félt', 'shame': 'shêim', 'serpent': 'sêrpênt', 'crafty': 'cræfti',
      'really': 'ríali', 'touch': 'tátch', 'eyes': 'áis', 'opened': 'ôpênd',
      'like': 'láik', 'knowing': 'nôuing', 'gaining': 'gêining', 'wisdom': 'uísdom',
      'husband': 'hászband', 'realized': 'ríalaizd', 'sewed': 'sôud', 'fig': 'fig',
      'leaves': 'lívz', 'together': 'tugédhêr', 'coverings': 'kávêrings', 'themselves': 'dhêmselvz',
      'heard': 'hêrd', 'sound': 'sáund', 'walking': 'uóking', 'cool': 'kúl',
      'hid': 'híd', 'among': 'amáng', 'afraid': 'afrêid', 'who': 'hú', 'told': 'tôuld',
      'gave': 'gêiv', 'ate': 'êit'
    };
    const words = text.replace(/[^a-zA-Z'\s]/g, ' ').split(/\s+/);
    const res: string[] = [];
    for (const w of words) {
      if (!w) continue;
      const lower = w.toLowerCase();
      if (wordMap[lower]) {
        res.push(wordMap[lower]);
      } else {
        res.push(lower);
      }
    }
    return '(' + res.join(' ') + ')';
  }

  generateFrPhonetic(text: string): string {
    if (!text) return '';
    const frWordMap: Record<string, string> = {
      'ainsi': 'ẽsi', 'furent': 'füʁt', 'achevés': 'ashvê', 'les': 'lê', 'cieux': 'siê',
      'et': 'ê', 'la': 'lâ', 'terre': 'têr', 'toute': 'tut', 'leur': 'lœʁ', 'armée': 'aʁmê',
      'dieu': 'diê', 'acheva': 'ashvâ', 'au': 'ô', 'septième': 'sêtjɛm', 'jour': 'jur',
      'son': 'sõ', 'œuvre': 'nœvʁâ', 'qu': 'k', 'il': 'il', 'avait': 'avê', 'faite': 'fɛt',
      'se': 'sê', 'reposa': 'rêpôzâ', 'de': 'dâ', 'créée': 'kʁeê', 'bénit': 'bêni',
      'le': 'lê', 'sanctifia': 'sãktifiâ', 'parce': 'paʁskê', 'ce': 'sê',
      'voici': 'vuasi', 'origines': 'ôʁiʒin', 'des': 'dê', 'quand': 'kã',
      'ils': 'ils', 'créés': 'kʁeê', 'lorsque': 'lɔʁskê', 'léternel': 'lêtɛʁnɛl', 'fit': 'fi',
      'aucun': 'okẽ', 'arbuste': 'aʁbyst', 'champs': 'shã', 'nétait': 'nêtê', 'encore': 'ãkɔʁ',
      'sur': 'sür', 'aucune': 'okyn', 'herbe': 'ɛʁb', 'ne': 'nê', 'germait': 'ʒɛʁmê',
      'car': 'kaʁ', 'navait': 'navê', 'pas': 'pâ', 'fait': 'fê', 'pleuvoir': 'plœvuaʁ',
      'mais': 'mê', 'une': 'ün', 'vapeur': 'vapœʁ', 'séleva': 'sêlvâ', 'arrosa': 'aʁôzâ',
      'surface': 'süʁfas', 'du': 'dü', 'sol': 'sɔl', 'forma': 'fɔʁmâ', 'lhomme': 'lɔm',
      'poussière': 'pusjɛʁ', 'souffla': 'suflâ', 'dans': 'dã', 'ses': 'sê', 'narines': 'naʁin',
      'un': 'ẽ', 'souffle': 'sufl', 'vie': 'vi', 'devint': 'dêvẽ', 'être': 'ɛtʁ',
      'vivant': 'vivã', 'planta': 'plãtâ', 'jardin': 'jaʁdẽ', 'en': 'ã', 'éden': 'êdɛn',
      'côté': 'kotê', 'lorient': 'lôʁjã', 'y': 'i', 'mit': 'mi', 'pousser': 'pusê',
      'espèce': 'ɛspɛs', 'agréables': 'agʁeabl', 'vue': 'vy', 'bons': 'bõ', 'manger': 'mãjê',
      'larbre': 'laʁbʁ', 'milieu': 'mi.li.ø', 'connaissance': 'kɔnɛsãs', 'bien': 'bjɛ̃',
      'mal': 'mal', 'fleuve': 'flœv', 'sortait': 'sɔʁtê', 'pour': 'puʁ', 'arroser': 'aʁôzê',
      'là': 'lâ', 'divisait': 'divizê', 'quatre': 'katʁ', 'bras': 'bʁâ', 'nom': 'nõ',
      'premier': 'pʁômje', 'pischon': 'pishõ', 'qui': 'ki', 'entoure': 'ãtuʁ',
      'tout': 'tu', 'pays': 'pêi', 'havila': 'avila', 'où': 'u', 'trouve': 'tʁuv',
      'lor': 'lɔʁ', 'or': 'ɔʁ', 'bdellium': 'bdêljɔm', 'pierre': 'pjɛʁ', 'donyx': 'dɔniks',
      'second': 'sêgõ', 'gihon': 'giõ', 'éthiopie': 'etjôpi', 'troisième': 'tʁuazjɛm',
      'hiddékel': 'idêkɛl', 'coule': 'kul', 'à': 'â', 'serpent': 'sèrpã', 'rusé': 'rüzê',
      'femme': 'fam', 'meurez': 'mœʁe', 'point': 'puẽ'
    };
    const words = text.replace(/[^a-zA-ZàâäéèêëîïôöùûüçÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ'\s]/g, ' ').split(/\s+/);
    const res: string[] = [];
    for (const w of words) {
      if (!w) continue;
      const lower = w.toLowerCase().replace(/'/g, '');
      if (frWordMap[lower]) {
        res.push(frWordMap[lower]);
      } else {
        res.push(lower);
      }
    }
    return '(' + res.join(' ') + ')';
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