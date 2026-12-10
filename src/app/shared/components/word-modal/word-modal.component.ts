import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStateService } from '../../../core/services/app-state.service';
import { SpeechService } from '../../../core/services/speech.service';
import { CONCEPTS } from '../../../core/data/bible-data';
import { Concept, SupportedLanguage, ConceptTranslation, WordToken } from '../../../core/models/bible.model';

@Component({
  selector: 'app-word-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal-backdrop" *ngIf="appState.activeWordModal() as modal" (click)="closeModal()">
      <div class="modal-card" (click)="$event.stopPropagation()">
        
        <!-- Header -->
        <div class="modal-header">
          <div class="modal-title-group">
            <span class="badge-lang" [ngClass]="'lang-' + modal.lang">{{ modal.lang.toUpperCase() }}</span>
            <h3>{{ modal.token.rawWord }}</h3>
          </div>
          <button class="btn-close" (click)="closeModal()">✕</button>
        </div>

        <!-- Body -->
        <div class="modal-body" *ngIf="concept as c">
          
          <!-- Phonetic & Meaning -->
          <div class="analysis-section">
            <div class="section-label">CLASSE GRAMATICAL E MORFOLOGIA</div>
            <div class="analysis-value">{{ getTranslation(c, modal.lang).partOfSpeech || 'Gramática e Análise Morfológica' }}</div>
          </div>

          <div class="analysis-section">
            <div class="section-label">SIGNIFICADO E SENTIDO NO VERSÍCULO</div>
            <div class="analysis-value">{{ getTranslation(c, modal.lang).meaning || 'Vocabulário Bíblico Multilíngue' }}</div>
          </div>

          <!-- Equivalents Grid -->
          <div class="analysis-section">
            <div class="section-label">EQUIVALENTES PARALELOS NESTE VERSÍCULO</div>
            <div class="equiv-grid">
              
              <div class="equiv-card" (click)="selectLanguage('pt')">
                <span class="badge-lang lang-pt">PT · NVI</span>
                <div class="equiv-word">{{ getTranslation(c, 'pt').word || modal.token.rawWord }}</div>
                <div class="equiv-ipa">{{ getTranslation(c, 'pt').ipa || '' }}</div>
              </div>

              <div class="equiv-card" (click)="selectLanguage('en')">
                <span class="badge-lang lang-en">EN · NIV</span>
                <div class="equiv-word">{{ getTranslation(c, 'en').word || modal.token.rawWord }}</div>
                <div class="equiv-ipa">{{ getTranslation(c, 'en').ipa || '' }}</div>
              </div>

              <div class="equiv-card" (click)="selectLanguage('ja')">
                <span class="badge-lang lang-ja">JA · 新改訳</span>
                <div class="equiv-word">{{ getTranslation(c, 'ja').word || (modal.token.furiganaReading || modal.token.rawWord) }}</div>
                <div class="equiv-ipa">{{ getTranslation(c, 'ja').pronunciation || getTranslation(c, 'ja').ipa || modal.token.romajiReading || '' }}</div>
              </div>

              <div class="equiv-card" (click)="selectLanguage('fr')">
                <span class="badge-lang lang-fr">FR · LSG</span>
                <div class="equiv-word">{{ getTranslation(c, 'fr').word || modal.token.rawWord }}</div>
                <div class="equiv-ipa">{{ getTranslation(c, 'fr').ipa || '' }}</div>
              </div>

            </div>
          </div>

          <!-- Biblical Root Box -->
          <div class="root-note-box" *ngIf="c.rootNote">
            <div class="root-note-title">💡 RAIZ BÍBLICA</div>
            <div class="root-note-content">{{ c.rootNote }}</div>
          </div>

          <!-- Linguistic Note Box -->
          <div class="ling-note-box" *ngIf="c.linguisticNote">
            <div class="ling-note-title">📝 NOTA LINGUÍSTICA</div>
            <div class="ling-note-content">{{ c.linguisticNote }}</div>
          </div>

        </div>

        <!-- Footer Actions -->
        <div class="modal-footer">
          <button class="btn-action" (click)="saveWord(modal.token, modal.lang)">
            💾 Salvar no Vocabulário
          </button>
          <button class="btn-action btn-speak" (click)="speak(modal.token.rawWord, modal.lang)">
            🔊 Ouvir Pronúncia
          </button>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(15, 23, 42, 0.65);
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
      max-width: 520px;
      width: 100%;
      box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      max-height: 90vh;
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
      font-size: 1.35rem;
      color: #0f172a;
      font-weight: 700;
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
      line-height: 1.4;
    }
    
    .equiv-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
      margin-top: 0.25rem;
    }
    .equiv-card {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 0.75rem;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .equiv-card:hover {
      border-color: #3b82f6;
      background: #eff6ff;
    }
    .equiv-word {
      font-weight: 700;
      font-size: 1rem;
      color: #0f172a;
      margin-top: 0.35rem;
    }
    .equiv-ipa {
      font-size: 0.8rem;
      color: #64748b;
      font-family: monospace;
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

export const GENESIS_DICTIONARY: Record<string, any> = {
  '初めに': {
    pt: { word: 'princípio', ipa: '/pɾĩ.ˈsi.pju/', partOfSpeech: 'Substantivo / Locução', meaning: 'Origem primordial de todas as coisas e do tempo antes da criação.' },
    en: { word: 'beginning', ipa: '/bɪˈɡɪn.ɪŋ/', partOfSpeech: 'Noun / Phrase', meaning: 'The absolute start of time and creation.' },
    ja: { word: '初めに', pronunciation: 'Hajime ni', ipa: 'hajime ni', partOfSpeech: 'Substantivo + Partícula', meaning: 'No começo supremo antes do tempo.' },
    fr: { word: 'au commencement', ipa: '/o kɔ.mɑ̃s.mɑ̃/', partOfSpeech: 'Locution nominale', meaning: 'Origine première du cosmos.' },
    rootNote: 'Heb: בְּרֵאשִׁית (Bereshit) - "no princípio", derivado de rosh (cabeça/início). Grk: ἐν ἀρχῇ (en archē).',
    linguisticNote: '初めに (hajime ni) = Substantivo 初め (início) + Partícula に (em/no).'
  },
  '神': {
    pt: { word: 'Deus', ipa: '/ˈdewʃ/', partOfSpeech: 'Substantivo Próprio', meaning: 'O Ser Supremo, Criador e Sustentador do universo.' },
    en: { word: 'God', ipa: '/ɡɒd/', partOfSpeech: 'Proper Noun', meaning: 'The Supreme Creator and Sovereign.' },
    ja: { word: '神', pronunciation: 'Kami', ipa: 'kami', partOfSpeech: 'Substantivo Próprio', meaning: 'O Criador Divino e Supremo.' },
    fr: { word: 'Dieu', ipa: '/djø/', partOfSpeech: 'Nom propre', meaning: 'L\'Être Suprême et Créateur.' },
    rootNote: 'Heb: אֱלֹהִים (Elohim) - Deus em majestade. Grk: Θεός (Theos).',
    linguisticNote: '神 (Kami) = Ideograma supremo para a Divindade Criadora.'
  },
  '神は': {
    pt: { word: 'Deus', ipa: '/ˈdewʃ/', partOfSpeech: 'Substantivo Próprio + Partícula', meaning: 'O Ser Supremo, Criador e Sustentador (como sujeito da ação).' },
    en: { word: 'God', ipa: '/ɡɒd/', partOfSpeech: 'Proper Noun + Particle', meaning: 'The Supreme Creator as subject of the sentence.' },
    ja: { word: '神は', pronunciation: 'Kami wa', ipa: 'kami wa', partOfSpeech: 'Substantivo + Partícula (は)', meaning: 'Deus, o sujeito soberano que realiza a criação.' },
    fr: { word: 'Dieu', ipa: '/djø/', partOfSpeech: 'Nom propre + Particule', meaning: 'Dieu en tant que sujet de l\'action créatrice.' },
    rootNote: 'Heb: אֱלֹהִים (Elohim) - Deus em majestade. Grk: Θεός (Theos).',
    linguisticNote: '神 (Kami: Deus) + は (wa: partícula indicadora de tópico/sujeito).'
  },
  '神の': {
    pt: { word: 'de Deus', ipa: '/di ˈdewʃ/', partOfSpeech: 'Substantivo + Possessivo', meaning: 'Atributo ou pertença ao Ser Supremo.' },
    en: { word: 'of God', ipa: '/ɒv ɡɒd/', partOfSpeech: 'Noun Phrase', meaning: 'Possessive attribute of the Supreme Creator.' },
    ja: { word: '神の', pronunciation: 'Kami no', ipa: 'kami no', partOfSpeech: 'Substantivo + Partícula (の)', meaning: 'Pertencente ou relativo a Deus.' },
    fr: { word: 'de Dieu', ipa: '/də djø/', partOfSpeech: 'Nom + Préposition', meaning: 'Appartenant à Dieu.' },
    rootNote: 'Heb: אֱלֹהִים (Elohim). Grk: Θεός (Theos).',
    linguisticNote: '神 (Kami) + の (no: partícula possessiva).'
  },
  '天と': {
    pt: { word: 'os céus e', ipa: '/uʃ ˈsɛ.uʃ i/', partOfSpeech: 'Substantivo + Conjunção', meaning: 'A expansão celestial criada por Deus.' },
    en: { word: 'the heavens and', ipa: '/ðə ˈhɛv.ənz ænd/', partOfSpeech: 'Noun + Conjunction', meaning: 'The celestial realm and sky.' },
    ja: { word: '天と', pronunciation: 'Ten to', ipa: 'ten to', partOfSpeech: 'Substantivo + Partícula (と)', meaning: 'O firmamento e os céus.' },
    fr: { word: 'les cieux et', ipa: '/le sjø e/', partOfSpeech: 'Nom + Conjonction', meaning: 'Le firmament céleste.' },
    rootNote: 'Heb: שָׁמַיִם (Shamayim). Grk: οὐρανός (ouranos).',
    linguisticNote: '天 (Ten: céus) + と (to: partícula e).'
  },
  '地を': {
    pt: { word: 'a terra', ipa: '/a ˈtɛ.ʁɐ/', partOfSpeech: 'Substantivo + Partícula', meaning: 'O planeta e mundo físico criado.' },
    en: { word: 'the earth', ipa: '/ðə ɜːθ/', partOfSpeech: 'Noun + Particle', meaning: 'The physical planet earth.' },
    ja: { word: '地を', pronunciation: 'Chi wo', ipa: 'chi wo', partOfSpeech: 'Substantivo + Partícula (を)', meaning: 'O solo e a terra habitável.' },
    fr: { word: 'la terre', ipa: '/la tɛʁ/', partOfSpeech: 'Nom féminin', meaning: 'Le globe terrestre.' },
    rootNote: 'Heb: אֶרֶץ (Eretz). Grk: γῆ (gē).',
    linguisticNote: '地 (Chi: terra) + を (wo: partícula de objeto).'
  },
  '地は': {
    pt: { word: 'a terra', ipa: '/a ˈtɛ.ʁɐ/', partOfSpeech: 'Substantivo + Partícula', meaning: 'A terra física como sujeito do estado primordial.' },
    en: { word: 'the earth', ipa: '/ðə ɜːθ/', partOfSpeech: 'Noun + Particle', meaning: 'The earth as subject.' },
    ja: { word: '地は', pronunciation: 'Chi wa', ipa: 'chi wa', partOfSpeech: 'Substantivo + Partícula (は)', meaning: 'A terra como sujeito.' },
    fr: { word: 'la terre', ipa: '/la tɛʁ/', partOfSpeech: 'Nom féminin', meaning: 'La terre en tant que sujet.' },
    rootNote: 'Heb: אֶרֶץ (Eretz). Grk: γῆ (gē).',
    linguisticNote: '地 (Chi: terra) + は (wa: partícula de sujeito).'
  },
  '形がなく': {
    pt: { word: 'sem forma', ipa: '/sẽ ˈfɔʁ.mɐ/', partOfSpeech: 'Expressão Adjetiva', meaning: 'Estado primordial sem estrutura física ordenada.' },
    en: { word: 'formless', ipa: '/ˈfɔːm.lɪs/', partOfSpeech: 'Adjective', meaning: 'Without shape, structure or physical order.' },
    ja: { word: '形がなく', pronunciation: 'Katachi ga naku', ipa: 'katachi ga naku', partOfSpeech: 'Adjetivo / Expressão', meaning: 'Sem forma ou estrutura física.' },
    fr: { word: 'informe', ipa: '/ɛ̃.fɔʁm/', partOfSpeech: 'Adjectif', meaning: 'Sans forme définie ou structure.' },
    rootNote: 'Heb: תֹּהוּ (Tohu) - caos primordial sem estrutura. Grk: ἀóρατος (aoratos).',
    linguisticNote: '形 (katachi: forma) + が (ga) + なく (naku: sem).'
  },
  '何もなかった': {
    pt: { word: 'vazia', ipa: '/va.ˈzi.ɐ/', partOfSpeech: 'Expressão Adjetiva', meaning: 'Ausência total de vida ou habitantes primordiais.' },
    en: { word: 'empty', ipa: '/ˈɛmp.ti/', partOfSpeech: 'Adjective Phrase', meaning: 'Void, unfilled and uninhabited.' },
    ja: { word: '何もなかった', pronunciation: 'Nani mo nakatta', ipa: 'nani mo nakatta', partOfSpeech: 'Expressão', meaning: 'Vazio de vida e de habitantes.' },
    fr: { word: 'vide', ipa: '/vid/', partOfSpeech: 'Adjectif', meaning: 'Dénué de vie et d\'habitants.' },
    rootNote: 'Heb: בֹּהוּ (Bohu) - vazio primordial. Grk: ἀκατασκεύαστος (akataskeuastos).',
    linguisticNote: '何も (nani mo: nada) + なかった (nakatta: não havia).'
  },
  'やみが': {
    pt: { word: 'trevas', ipa: '/ˈtɾɛ.vɐʃ/', partOfSpeech: 'Substantivo + Partícula', meaning: 'Escuridão profunda cobrindo o abismo primordial.' },
    en: { word: 'darkness', ipa: '/ˈdɑːk.nɪs/', partOfSpeech: 'Noun + Particle', meaning: 'Deep darkness over the surface of the deep.' },
    ja: { word: 'やみが', pronunciation: 'Yami ga', ipa: 'yami ga', partOfSpeech: 'Substantivo + Partícula (が)', meaning: 'A escuridão primordial.' },
    fr: { word: 'ténèbres', ipa: '/te.nɛbʁ/', partOfSpeech: 'Nom pluriel', meaning: 'L\'obscurité profonde première.' },
    rootNote: 'Heb: חֹשֶׁךְ (Choshek) - escuridão primordial. Grk: σκότος (skotos).',
    linguisticNote: 'やみ (yami: trevas) + が (ga: partícula de sujeito).'
  },
  '大水の': {
    pt: { word: 'do abismo', ipa: '/du a.ˈbiz.mu/', partOfSpeech: 'Substantivo + Preposição', meaning: 'As águas profundas do abismo primordial.' },
    en: { word: 'of the deep', ipa: '/ɒv ðə diːp/', partOfSpeech: 'Noun Phrase', meaning: 'The primordial deep water abyss.' },
    ja: { word: '大水の', pronunciation: 'Ōmizu no', ipa: 'ōmizu no', partOfSpeech: 'Substantivo + Partícula (の)', meaning: 'Do grande abismo d\'água.' },
    fr: { word: 'de l\'abîme', ipa: '/də l a.bim/', partOfSpeech: 'Nom masculin', meaning: 'De l\'abîme primordial.' },
    rootNote: 'Heb: תְּהוֹם (Tehom) - águas abissais primordiais. Grk: ἄβυσσος (abyssos).',
    linguisticNote: '大水 (ōmizu: grandes águas/abismo) + の (no: genitivo).'
  },
  '水の上を': {
    pt: { word: 'sobre as águas', ipa: '/ˈsɔ.bɾi aʃ ˈa.ɡwɐʃ/', partOfSpeech: 'Locução Prepositiva', meaning: 'A superfície da massa d\'água primordial sob o cuidado do Espírito.' },
    en: { word: 'over the waters', ipa: '/ˈoʊ.vɚ ðə ˈwɑː.tɚz/', partOfSpeech: 'Prepositional Phrase', meaning: 'The surface of the fluid waters under God\'s Spirit.' },
    ja: { word: '水の上を', pronunciation: 'Mizu no ue wo', ipa: 'mizu no ue wo', partOfSpeech: 'Substantivo + Locução + Partícula', meaning: 'Pela superfície das águas primordiais.' },
    fr: { word: 'au-dessus des eaux', ipa: '/o.dy.sy de.z o/', partOfSpeech: 'Locution prépositive', meaning: 'À la surface des eaux premières.' },
    rootNote: 'Heb: מַיִם (Mayim) - águas da criação. Grk: ὕδωρ (hydor).',
    linguisticNote: '水 (mizu: água) + の (no) + 上 (ue: superfície) + を (wo).'
  },
  '動いていた': {
    pt: { word: 'se movia', ipa: '/si mo.ˈvi.ɐ/', partOfSpeech: 'Verbo (Passado Contínuo)', meaning: 'Pairava atenciosamente como uma ave que cuida e gera vida.' },
    en: { word: 'was hovering', ipa: '/wɒz ˈhʌv.ə.ɹɪŋ/', partOfSpeech: 'Verb (Past Continuous)', meaning: 'Hovering attentively to bring forth life.' },
    ja: { word: '動いていた', pronunciation: 'Ugoite ita', ipa: 'ugoite ita', partOfSpeech: 'Verbo (Forma em Andamento)', meaning: 'Estava em movimento atencioso gerando vida.' },
    fr: { word: 'se mouvait', ipa: '/sə mu.vɛ/', partOfSpeech: 'Verbe (Imparfait)', meaning: 'Planait avec soin sur les eaux.' },
    rootNote: 'Heb: מְרַחֶפֶת (Merachephet) - pairar/chocar com carinho criador. Grk: ἐπεφέเรτο (epephereto).',
    linguisticNote: '動く (ugoku: mover-se) -> 動いて (ugoite: forma -te) + いた (ita: estava).'
  }
};

export class WordModalComponent {
  constructor(
    public appState: AppStateService,
    private speech: SpeechService
  ) {}

  get concept(): Concept {
    const modal = this.appState.activeWordModal();
    if (!modal) return this.createDynamicConcept('', 'pt');
    const token = modal.token;
    
    // 1. Tentar id direto do token
    if (token.conceptId && CONCEPTS[token.conceptId]) {
      return CONCEPTS[token.conceptId];
    }

    // 2. Busca estrita sem pontuações (orientais e ocidentais)
    const clean = token.rawWord.replace(/[.,;:!?()"''「」『』\u3001\u3002、。]/g, '').trim();

    // 3. Tentar no Dicionário de Gênesis 1
    if (GENESIS_DICTIONARY[clean]) {
      const entry = GENESIS_DICTIONARY[clean];
      return {
        id: token.conceptId || clean.toLowerCase() || 'vocabu-token',
        rootNote: entry.rootNote,
        linguisticNote: entry.linguisticNote,
        translations: {
          pt: entry.pt,
          en: entry.en,
          ja: entry.ja,
          fr: entry.fr
        }
      };
    }

    // 4. Busca flexível em CONCEPTS
    for (const cId in CONCEPTS) {
      const c = CONCEPTS[cId];
      for (const l in c.translations) {
        const w = (c.translations[l as SupportedLanguage]?.word || '').replace(/[.,;:!?()"''「」『』\u3001\u3002、。]/g, '').trim();
        if (w && (clean === w || clean.startsWith(w) || w.startsWith(clean))) {
          return c;
        }
      }
    }

    return this.createDynamicConcept(token.rawWord, modal.lang, token);
  }

  createDynamicConcept('', 'pt');
    const token = modal.token;
    if (token.conceptId && CONCEPTS[token.conceptId]) {
      return CONCEPTS[token.conceptId];
    }
    return this.createDynamicConcept(token.rawWord, modal.lang, token);
  }

  createDynamicConcept(rawWord: string, lang: SupportedLanguage, token?: WordToken): Concept {
    const wordClean = rawWord.replace(/[.,;:!?()"''「」『』\u3001\u3002、。]/g, '').trim();

    if (GENESIS_DICTIONARY[wordClean]) {
      const entry = GENESIS_DICTIONARY[wordClean];
      return {
        id: token?.conceptId || wordClean.toLowerCase() || 'vocabu-token',
        rootNote: entry.rootNote,
        linguisticNote: entry.linguisticNote,
        translations: {
          pt: entry.pt,
          en: entry.en,
          ja: entry.ja,
          fr: entry.fr
        }
      };
    }

    const isJapanese = /[一-龯㐀-䮿ぁ-んァ-ン]/.test(wordClean);
    const displayWord = isJapanese ? (token?.furiganaReading || wordClean) : wordClean;
    const jaDisplay = token?.furiganaReading || wordClean;

    return {
      id: token?.conceptId || wordClean.toLowerCase() || 'vocabu-token',
      rootNote: `Exegese Bíblica: Análise textual da palavra '${wordClean}' em seu contexto original.`,
      linguisticNote: token?.furiganaReading ? `${wordClean} (leitura: ${token.furiganaReading})` : `Estudo gramatical de '${wordClean}'.`,
      translations: {
        pt: { word: displayWord, ipa: '', partOfSpeech: 'Vocabulário Bíblico', meaning: `Significado e uso de '${wordClean}' na passagem.` },
        en: { word: displayWord, ipa: '', partOfSpeech: 'Biblical Vocabulary', meaning: `Biblical usage and context of '${wordClean}'.` },
        ja: { word: jaDisplay, pronunciation: token?.romajiReading || '', ipa: '', partOfSpeech: 'Substantivo / Vocabulário', meaning: `'${wordClean}' no contexto da passagem.` },
        fr: { word: displayWord, ipa: '', partOfSpeech: 'Vocabulaire Biblique', meaning: `Sens biblique et grammatical de '${wordClean}'.` }
      }
    };
  }

  getTranslation(concept: Concept, lang: SupportedLanguage): ConceptTranslation {
    if (!concept || !concept.translations) {
      return { word: '', partOfSpeech: '', meaning: '' };
    }
    return concept.translations[lang] || concept.translations['pt'] || { word: '', partOfSpeech: '', meaning: '' };
  }

  closeModal(): void {
    this.appState.closeWordModal();
  }

  selectLanguage(lang: SupportedLanguage): void {
    const modal = this.appState.activeWordModal();
    if (modal) {
      this.appState.openWordModal(modal.token, lang);
    }
  }

  saveWord(token: any, lang: SupportedLanguage): void {
    this.appState.saveWord(token, lang);
  }

  speak(text: string, lang: SupportedLanguage): void {
    this.speech.speak(text, lang);
  }
}
