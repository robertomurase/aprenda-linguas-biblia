import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStateService } from '../../../core/services/app-state.service';
import { SpeechService } from '../../../core/services/speech.service';
import { CONCEPTS } from '../../../core/data/bible-data';
import { Concept, SupportedLanguage, ConceptTranslation, WordToken } from '../../../core/models/bible.model';

export const GENESIS_DICTIONARY: Record<string, any> = {
  "beginning": {
      "pt": {
          "word": "princípio",
          "ipa": "/pɾĩ.ˈsi.pju/",
          "partOfSpeech": "Substantivo / Locução",
          "meaning": "Origem primordial de todas as coisas e do tempo antes da criação."
      },
      "en": {
          "word": "beginning",
          "ipa": "/bɪˈɡɪn.ɪŋ/",
          "partOfSpeech": "Noun / Phrase",
          "meaning": "The absolute start of time and creation."
      },
      "ja": {
          "word": "初めに",
          "pronunciation": "Hajime ni",
          "ipa": "hajime ni",
          "partOfSpeech": "Substantivo + Partícula",
          "meaning": "No começo supremo antes do tempo."
      },
      "fr": {
          "word": "au commencement",
          "ipa": "/o kɔ.mɑ̃s.mɑ̃/",
          "partOfSpeech": "Locution nominale",
          "meaning": "Origine première du cosmos et du temps."
      },
      "rootNote": "Heb: בְּרֵאשִׁית (Bereshit) - \"no princípio\", derivado de rosh (cabeça/início). Grk: ἐν ἀρχῇ (en archē).",
      "linguisticNote": "Au commencement = Em francês, locução nominal que traduz o termo hebraico Bereshit."
  },
  "god": {
      "pt": {
          "word": "Deus",
          "ipa": "/ˈdewʃ/",
          "partOfSpeech": "Substantivo Próprio",
          "meaning": "O Ser Supremo, Criador e Sustentador do universo."
      },
      "en": {
          "word": "God",
          "ipa": "/ɡɒd/",
          "partOfSpeech": "Proper Noun",
          "meaning": "The Supreme Creator and Sovereign."
      },
      "ja": {
          "word": "神",
          "pronunciation": "Kami",
          "ipa": "kami",
          "partOfSpeech": "Substantivo Próprio",
          "meaning": "O Criador Divino e Supremo."
      },
      "fr": {
          "word": "Dieu",
          "ipa": "/djø/",
          "partOfSpeech": "Nom propre",
          "meaning": "L'Être Suprême et Créateur du cosmos."
      },
      "rootNote": "Heb: אֱלֹהִים (Elohim) - Deus em majestade. Grk: Θεός (Theos).",
      "linguisticNote": "Dieu = Nome próprio do Criador em francês, derivado do latim Deus."
  },
  "神は": {
      "pt": {
          "word": "Deus",
          "ipa": "/ˈdewʃ/",
          "partOfSpeech": "Substantivo Próprio + Partícula",
          "meaning": "O Ser Supremo, Criador e Sustentador (como sujeito da ação)."
      },
      "en": {
          "word": "God",
          "ipa": "/ɡɒd/",
          "partOfSpeech": "Proper Noun + Particle",
          "meaning": "The Supreme Creator as subject of the sentence."
      },
      "ja": {
          "word": "神は",
          "pronunciation": "Kami wa",
          "ipa": "kami wa",
          "partOfSpeech": "Substantivo + Partícula (は)",
          "meaning": "Deus, o sujeito soberano que realiza a criação."
      },
      "fr": {
          "word": "Dieu",
          "ipa": "/djø/",
          "partOfSpeech": "Nom propre + Particule",
          "meaning": "Dieu en tant que sujet de l'action créatrice."
      },
      "rootNote": "Heb: אֱלֹהִים (Elohim) - Deus em majestade. Grk: Θεός (Theos).",
      "linguisticNote": "神 (Kami: Deus) + は (wa: partícula indicadora de tópico/sujeito)."
  },
  "created": {
      "pt": {
          "word": "criou",
          "ipa": "/kɾi.ˈow/",
          "partOfSpeech": "Verbo (Passado)",
          "meaning": "Fez existir a matéria e o cosmos do nada por poder divino."
      },
      "en": {
          "word": "created",
          "ipa": "/kɹi.ˈeɪ.tɪd/",
          "partOfSpeech": "Verb (Past)",
          "meaning": "Brought into existence out of nothing."
      },
      "ja": {
          "word": "創造した",
          "pronunciation": "Sōzō shita",
          "ipa": "sōzō shita",
          "partOfSpeech": "Verbo Composto",
          "meaning": "Criou ex nihilo."
      },
      "fr": {
          "word": "créa",
          "ipa": "/kʁe.a/",
          "partOfSpeech": "Verbe (Passé simple)",
          "meaning": "A donné l'existence à la matière à partir de rien."
      },
      "rootNote": "Heb: בָּרָא (bara) - criar do nada, ato exclusivo de Deus. Grk: ἐποίησεν (epoiēsen).",
      "linguisticNote": "créa = Verbo francês no passé simple, indicando ação pontual perfeita no passado."
  },
  "heavens": {
      "pt": {
          "word": "céus",
          "ipa": "/ˈsɛwʃ/",
          "partOfSpeech": "Substantivo Plural",
          "meaning": "As regiões celestes e o universo sideral."
      },
      "en": {
          "word": "heavens",
          "ipa": "/ˈhɛv.ənz/",
          "partOfSpeech": "Plural Noun",
          "meaning": "The celestial realm and outer expanse."
      },
      "ja": {
          "word": "天",
          "pronunciation": "Ten",
          "ipa": "ten",
          "partOfSpeech": "Substantivo",
          "meaning": "Os céus e o reino celestial."
      },
      "fr": {
          "word": "cieux",
          "ipa": "/sjø/",
          "partOfSpeech": "Nom masculin pluriel",
          "meaning": "Le domaine céleste et la voûte des cieux."
      },
      "rootNote": "Heb: שָׁמַיִם (Shamayim) - céus em plural de majestade. Grk: οὐρανός (ouranos).",
      "linguisticNote": "cieux = Plural de ciel em francês, denotando as alturas cósmicas."
  },
  "earth": {
      "pt": {
          "word": "terra",
          "ipa": "/ˈtɛ.ʁɐ/",
          "partOfSpeech": "Substantivo Feminino",
          "meaning": "O planeta terrestre e a matéria física criada."
      },
      "en": {
          "word": "earth",
          "ipa": "/ɜːθ/",
          "partOfSpeech": "Noun",
          "meaning": "The physical planet and terrestrial realm."
      },
      "ja": {
          "word": "地",
          "pronunciation": "Chi",
          "ipa": "chi",
          "partOfSpeech": "Substantivo",
          "meaning": "A terra física e o mundo visível."
      },
      "fr": {
          "word": "terre",
          "ipa": "/tɛʁ/",
          "partOfSpeech": "Nom féminin",
          "meaning": "Le monde physique et la terre créée."
      },
      "rootNote": "Heb: אֶרֶץ (Eretz) - terra física e planeta. Grk: γῆ (gē).",
      "linguisticNote": "la terre = Substantivo feminino em francês."
  },
  "形がなく": {
      "pt": {
          "word": "sem forma",
          "ipa": "/sẽ ˈfɔʁ.mɐ/",
          "partOfSpeech": "Expressão Adjetiva",
          "meaning": "Estado caótico amorfo e não estruturado da matéria inicial."
      },
      "en": {
          "word": "formless",
          "ipa": "/ˈfɔːm.lɪs/",
          "partOfSpeech": "Adjective",
          "meaning": "Unformed, chaotic initial matter."
      },
      "ja": {
          "word": "形がなく",
          "pronunciation": "Katachi ga naku",
          "ipa": "katachi ga naku",
          "partOfSpeech": "Expressão Adjetiva",
          "meaning": "Sem forma e amorfo."
      },
      "fr": {
          "word": "informe",
          "ipa": "/ɛ̃.fɔʁm/",
          "partOfSpeech": "Adjectif",
          "meaning": "Sans forme, état primordial non structuré."
      },
      "rootNote": "Heb: תֹּהוּ (Tohu) - caos informe primordial. Grk: ἀόρατος (aoratos).",
      "linguisticNote": "informe = Adjectivo francês derivado do latim informis (sem forma)."
  },
  "何もなかった": {
      "pt": {
          "word": "vazia",
          "ipa": "/va.ˈzi.ɐ/",
          "partOfSpeech": "Expressão Adjetiva",
          "meaning": "Ausência total de vida ou habitantes primordiais."
      },
      "en": {
          "word": "empty",
          "ipa": "/ˈɛmp.ti/",
          "partOfSpeech": "Adjective Phrase",
          "meaning": "Void, unfilled and uninhabited."
      },
      "ja": {
          "word": "何もなかった",
          "pronunciation": "Nani mo nakatta",
          "ipa": "nani mo nakatta",
          "partOfSpeech": "Expressão",
          "meaning": "Vazio de vida e de habitantes."
      },
      "fr": {
          "word": "vide",
          "ipa": "/vid/",
          "partOfSpeech": "Adjectif",
          "meaning": "Dénué de vie et d'habitants."
      },
      "rootNote": "Heb: בֹּהוּ (Bohu) - vazio primordial. Grk: ἀκατασκεύαστος (akataskeuastos).",
      "linguisticNote": "vide = Adjectivo francês que indica vácuo e ausência de ocupação."
  },
  "やみが": {
      "pt": {
          "word": "trevas",
          "ipa": "/ˈtɾɛ.vɐʃ/",
          "partOfSpeech": "Substantivo + Partícula",
          "meaning": "Escuridão profunda cobrindo o abismo primordial."
      },
      "en": {
          "word": "darkness",
          "ipa": "/ˈdɑːk.nɪs/",
          "partOfSpeech": "Noun + Particle",
          "meaning": "Deep darkness over the surface of the deep."
      },
      "ja": {
          "word": "やみが",
          "pronunciation": "Yami ga",
          "ipa": "yami ga",
          "partOfSpeech": "Substantivo + Partícula (が)",
          "meaning": "A escuridão primordial."
      },
      "fr": {
          "word": "ténèbres",
          "ipa": "/te.nɛbʁ/",
          "partOfSpeech": "Nom pluriel",
          "meaning": "L'obscurité profonde première."
      },
      "rootNote": "Heb: חֹשֶׁךְ (Choshek) - escuridão primordial. Grk: σκότος (skotos).",
      "linguisticNote": "ténèbres = Substantivo feminino plural em francês significando escuridão profunda."
  },
  "大水の": {
      "pt": {
          "word": "do abismo",
          "ipa": "/du a.ˈbiz.mu/",
          "partOfSpeech": "Substantivo + Preposição",
          "meaning": "As águas profundas do abismo primordial."
      },
      "en": {
          "word": "of the deep",
          "ipa": "/ɒv ðə diːp/",
          "partOfSpeech": "Noun Phrase",
          "meaning": "The primordial deep water abyss."
      },
      "ja": {
          "word": "大水の",
          "pronunciation": "Ōmizu no",
          "ipa": "ōmizu no",
          "partOfSpeech": "Substantivo + Partícula (の)",
          "meaning": "Do grande abismo d'água."
      },
      "fr": {
          "word": "de l'abîme",
          "ipa": "/də l a.bim/",
          "partOfSpeech": "Nom masculin",
          "meaning": "De l'abîme primordial."
      },
      "rootNote": "Heb: תְּהוֹם (Tehom) - águas abissais primordiais. Grk: ἄβυσσος (abyssos).",
      "linguisticNote": "l'abîme = Em francês, substantivo masculino com elisão da vogal de le."
  },
  "水の上を": {
      "pt": {
          "word": "sobre as águas",
          "ipa": "/ˈsɔ.bɾi aʃ ˈa.ɡwɐʃ/",
          "partOfSpeech": "Locução Prepositiva",
          "meaning": "A superfície da massa d'água primordial sob o cuidado do Espírito."
      },
      "en": {
          "word": "over the waters",
          "ipa": "/ˈoʊ.vɚ ðə ˈwɑː.tɚz/",
          "partOfSpeech": "Prepositional Phrase",
          "meaning": "The surface of the fluid waters under God's Spirit."
      },
      "ja": {
          "word": "水の上を",
          "pronunciation": "Mizu no ue wo",
          "ipa": "mizu no ue wo",
          "partOfSpeech": "Substantivo + Locução + Partícula",
          "meaning": "Pela superfície das águas primordiais."
      },
      "fr": {
          "word": "au-dessus des eaux",
          "ipa": "/o.dy.sy de.z o/",
          "partOfSpeech": "Locution prépositive",
          "meaning": "À la surface des eaux premières."
      },
      "rootNote": "Heb: מַיִם (Mayim) - águas da criação. Grk: ὕδωρ (hydor).",
      "linguisticNote": "les eaux = Plural irregular de l'eau em francês."
  },
  "light": {
      "pt": {
          "word": "luz",
          "ipa": "/lus/",
          "partOfSpeech": "Substantivo Feminino",
          "meaning": "A primeira criação energética trazendo ordem, vida e revelação."
      },
      "en": {
          "word": "light",
          "ipa": "/laɪt/",
          "partOfSpeech": "Noun",
          "meaning": "The first radiant energy bringing order and illumination."
      },
      "ja": {
          "word": "光",
          "pronunciation": "Hikari",
          "ipa": "hikari",
          "partOfSpeech": "Substantivo",
          "meaning": "A luz criada."
      },
      "fr": {
          "word": "lumière",
          "ipa": "/ly.mjɛʁ/",
          "partOfSpeech": "Nom féminin",
          "meaning": "La première création énergétique apportant l'ordre."
      },
      "rootNote": "Heb: אוֹר (Or) - luz física e espiritual. Grk: φῶς (phōs).",
      "linguisticNote": "la lumière = Substantivo feminino francês derivado do latim luminaria."
  },
  "firmament": {
      "pt": {
          "word": "expansão",
          "ipa": "/eʃ.pɐ̃.ˈsɐ̃w/",
          "partOfSpeech": "Substantivo Feminino",
          "meaning": "A abóboda celeste separando as águas superiores das inferiores."
      },
      "en": {
          "word": "expanse",
          "ipa": "/ɪkˈspæns/",
          "partOfSpeech": "Noun",
          "meaning": "The heavenly vault separating atmospheric and space waters."
      },
      "ja": {
          "word": "大空",
          "pronunciation": "Ōzora",
          "ipa": "ōzora",
          "partOfSpeech": "Substantivo",
          "meaning": "O firmamento e a expansão dos céus."
      },
      "fr": {
          "word": "l'étendue",
          "ipa": "/l e.tɑ̃.dy/",
          "partOfSpeech": "Nom féminin",
          "meaning": "La voûte céleste séparant les eaux."
      },
      "rootNote": "Heb: רָקִיעַ (Raqia) - expansão/firmamento estendido. Grk: στερέωμα (stereoma).",
      "linguisticNote": "l'étendue = Em francês, a grande abóboda do céu estendida."
  },
  "good": {
      "pt": {
          "word": "bom",
          "ipa": "/bõ/",
          "partOfSpeech": "Adjetivo",
          "meaning": "Aprovação moral, funcional e estética de Deus sobre a criação."
      },
      "en": {
          "word": "good",
          "ipa": "/ɡʊd/",
          "partOfSpeech": "Adjective",
          "meaning": "Divine moral, functional, and aesthetic approval."
      },
      "ja": {
          "word": "良し",
          "pronunciation": "Yoshi",
          "ipa": "yoshi",
          "partOfSpeech": "Adjetivo",
          "meaning": "Aprovação e perfeição divina."
      },
      "fr": {
          "word": "bon",
          "ipa": "/bɔ̃/",
          "partOfSpeech": "Adjectif",
          "meaning": "Approbation morale, fonctionnelle et esthétique de Dieu."
      },
      "rootNote": "Heb: טוֹב (Tov) - bom/perfeito/harmonioso. Grk: καλός (kalos).",
      "linguisticNote": "bon = Adjectivo masculino em francês."
  }
};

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
            <div class="analysis-value">{{ getTranslation(c, 'pt').partOfSpeech || getTranslation(c, modal.lang).partOfSpeech || 'Gramática e Análise Morfológica' }}</div>
          </div>

          <div class="analysis-section">
            <div class="section-label">SIGNIFICADO E SENTIDO NO VERSÍCULO</div>
            <div class="analysis-value">{{ getTranslation(c, 'pt').meaning || getTranslation(c, modal.lang).meaning || 'Vocabulário Bíblico Multilíngue' }}</div>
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

    // 2. Busca estrita sem pontuações nem prefixos
    let clean = token.rawWord.replace(/[.,;:!?()"''«»「」『』\u3001\u3002、。]/g, '').trim().toLowerCase();
    clean = clean.replace(/^(l'|d'|n'|j'|s'|c'|t'|m'|qu'|l’|d’)/i, '').trim();

    // 3. Tentar no Dicionário Multilíngue por qualquer um dos 4 idiomas
    for (const key in GENESIS_DICTIONARY) {
      const entry = GENESIS_DICTIONARY[key];

      const ptW = (entry.pt?.word || '').toLowerCase().replace(/[.,;:!?()"''«»「」『』\u3001\u3002、。]/g, '').trim();
      const enW = (entry.en?.word || '').toLowerCase().replace(/[.,;:!?()"''«»「」『』\u3001\u3002、。]/g, '').trim();
      const jaW = (entry.ja?.word || '').toLowerCase().replace(/[.,;:!?()"''«»「」『』\u3001\u3002、。]/g, '').trim();
      const frW = (entry.fr?.word || '').toLowerCase().replace(/[.,;:!?()"''«»「」『』\u3001\u3002、。]/g, '').trim();
      const frWClean = frW.replace(/^(l'|d'|n'|j'|s'|c'|t'|m'|qu'|l’|d’)/i, '').trim();

      if (
        clean === key.toLowerCase() ||
        (ptW && clean === ptW) ||
        (enW && clean === enW) ||
        (jaW && clean === jaW) ||
        (frWClean && clean === frWClean)
      ) {
        return {
          id: token.conceptId || key || 'vocabu-token',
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
    }

    // 4. Busca flexível em CONCEPTS
    for (const cId in CONCEPTS) {
      const c = CONCEPTS[cId];
      for (const l in c.translations) {
        let w = (c.translations[l as SupportedLanguage]?.word || '').replace(/[.,;:!?()"''«»「」『』\u3001\u3002、。]/g, '').trim().toLowerCase();
        w = w.replace(/^(l'|d'|n'|j'|s'|c'|t'|m'|qu'|l’|d’)/i, '').trim();
        if (w && clean === w) {
          return c;
        }
      }
    }

    return this.createDynamicConcept(token.rawWord, modal.lang, token);
  }

  createDynamicConcept(rawWord: string, lang: SupportedLanguage, token?: WordToken): Concept {
    const wordClean = rawWord.replace(/[.,;:!?()"''«»「」『』\u3001\u3002、。]/g, '').trim();
    const displayWord = wordClean || 'Palavra';

    const isJa = lang === 'ja';
    const isFr = lang === 'fr';
    const isEn = lang === 'en';
    const isPt = lang === 'pt';

    const ptWord = isPt ? displayWord : (isFr ? 'Palavra (em francês)' : (isEn ? 'Palavra (em inglês)' : 'Palavra (em japonês)'));
    const enWord = isEn ? displayWord : (isFr ? 'Word (in French)' : (isPt ? 'Word (in Portuguese)' : 'Word (in Japanese)'));
    const frWord = isFr ? displayWord : (isPt ? 'Mot (en portugais)' : (isEn ? 'Mot (en anglais)' : 'Mot (en japonais)'));
    const jaWord = isJa ? (token?.furiganaReading || displayWord) : '単語';

    return {
      id: token?.conceptId || wordClean.toLowerCase() || 'vocabu-token',
      rootNote: `Exegese Bíblica: Análise do termo '${displayWord}' no contexto original da passagem.`,
      linguisticNote: token?.furiganaReading ? `${displayWord} (leitura: ${token.furiganaReading})` : `Estudo gramatical de '${displayWord}'.`,
      translations: {
        pt: { word: ptWord, ipa: '', partOfSpeech: 'Vocabulário / Gramática', meaning: `Estudo e significado de '${displayWord}' no texto.` },
        en: { word: enWord, ipa: '', partOfSpeech: 'Vocabulary / Grammar', meaning: `Contextual meaning of '${displayWord}' in the passage.` },
        ja: { word: jaWord, pronunciation: token?.romajiReading || '', ipa: '', partOfSpeech: 'Substantivo / Vocabulário', meaning: `'${displayWord}' no contexto da passagem.` },
        fr: { word: frWord, ipa: '', partOfSpeech: 'Vocabulaire / Grammaire', meaning: `Sens biblique et grammatical de '${displayWord}'.` }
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
