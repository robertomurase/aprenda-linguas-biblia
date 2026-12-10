import { Passage, Verse, Concept } from '../models/bible.model';

export const PASSAGES: Passage[] = [
  {
    id: 'gen-1-1-31',
    reference: 'Gênesis 1:1-31',
    title: 'A Criação do Mundo',
    description: 'O relato bíblico da criação do universo por Deus.',
    totalVerses: 31
  }
];

export const CONCEPTS: Record<string, Concept> = {
  "beginning": {
    "pt": {
      "word": "princ\u00edpio",
      "ipa": "/p\u027e\u0129.\u02c8si.pju/",
      "partOfSpeech": "Substantivo Masculino",
      "meaning": "Origem primordial de todas as coisas e do tempo."
    },
    "en": {
      "word": "beginning",
      "ipa": "/b\u026a\u02c8\u0261\u026an.\u026a\u014b/",
      "partOfSpeech": "Noun",
      "meaning": "The absolute start of time and creation."
    },
    "ja": {
      "word": "\u521d\u3081\u306b",
      "pronunciation": "Hajime ni",
      "ipa": "hajime ni",
      "partOfSpeech": "Substantivo + Part\u00edcula",
      "meaning": "No come\u00e7o supremo antes do tempo."
    },
    "fr": {
      "word": "commencement",
      "ipa": "/k\u0254.m\u0251\u0303s.m\u0251\u0303/",
      "partOfSpeech": "Nom masculin",
      "meaning": "Origine premi\u00e8re du cosmos et du temps."
    },
    "rootNote": "Heb: \u05d1\u05b0\u05bc\u05e8\u05b5\u05d0\u05e9\u05b4\u05c1\u05d9\u05ea (Bereshit) - \"no princ\u00edpio\", de rosh (cabe\u00e7a). Grk: \u1f10\u03bd \u1f00\u03c1\u03c7\u1fc7 (en arch\u0113).",
    "linguisticNote": "Au commencement = Em franc\u00eas, locu\u00e7\u00e3o nominal que traduz o termo hebraico Bereshit."
  },
  "god": {
    "pt": {
      "word": "Deus",
      "ipa": "/\u02c8dew\u0283/",
      "partOfSpeech": "Substantivo Pr\u00f3prio",
      "meaning": "O Ser Supremo, Criador e Sustentador do universo."
    },
    "en": {
      "word": "God",
      "ipa": "/\u0261\u0252d/",
      "partOfSpeech": "Proper Noun",
      "meaning": "The Supreme Creator and Sovereign."
    },
    "ja": {
      "word": "\u795e",
      "pronunciation": "Kami",
      "ipa": "kami",
      "partOfSpeech": "Substantivo Pr\u00f3prio",
      "meaning": "O Criador Divino e Supremo."
    },
    "fr": {
      "word": "Dieu",
      "ipa": "/dj\u00f8/",
      "partOfSpeech": "Nom propre",
      "meaning": "L'\u00catre Supr\u00eame et Cr\u00e9ateur du cosmos."
    },
    "rootNote": "Heb: \u05d0\u05b1\u05dc\u05b9\u05d4\u05b4\u05d9\u05dd (Elohim) - Deus em majestade (plural majest\u00e1tico). Grk: \u0398\u03b5\u03cc\u03c2 (Theos).",
    "linguisticNote": "Dieu = Nome pr\u00f3prio do Criador em franc\u00eas, do latim Deus."
  },
  "created": {
    "pt": {
      "word": "criou",
      "ipa": "/k\u027ei.\u02c8ow/",
      "partOfSpeech": "Verbo (Passado)",
      "meaning": "Fez existir do nada por poder supremo divino."
    },
    "en": {
      "word": "created",
      "ipa": "/k\u0279i.\u02c8e\u026a.t\u026ad/",
      "partOfSpeech": "Verb (Past)",
      "meaning": "Brought into existence out of nothing."
    },
    "ja": {
      "word": "\u5275\u9020\u3057\u305f",
      "pronunciation": "S\u014dz\u014d shita",
      "ipa": "s\u014dz\u014d shita",
      "partOfSpeech": "Verbo Composto",
      "meaning": "Criou ex nihilo."
    },
    "fr": {
      "word": "cr\u00e9a",
      "ipa": "/k\u0281e.a/",
      "partOfSpeech": "Verbe (Pass\u00e9 simple)",
      "meaning": "A donn\u00e9 l'existence \u00e0 partir de rien."
    },
    "rootNote": "Heb: \u05d1\u05b8\u05bc\u05e8\u05b8\u05d0 (bara) - criar do nada, ato exclusivo de Deus. Grk: \u1f10\u03c0\u03bf\u03af\u03b7\u03c3\u03b5\u03bd (epoi\u0113sen).",
    "linguisticNote": "cr\u00e9a = Pass\u00e9 simple do verbo cr\u00e9er em franc\u00eas."
  },
  "heavens": {
    "pt": {
      "word": "c\u00e9us",
      "ipa": "/\u02c8s\u025b.u\u0283/",
      "partOfSpeech": "Substantivo Plural",
      "meaning": "A amplid\u00e3o celestial e o cosmos estendido."
    },
    "en": {
      "word": "heavens",
      "ipa": "/\u02c8h\u025bv.\u0259nz/",
      "partOfSpeech": "Plural Noun",
      "meaning": "The celestial realm and outer expanse."
    },
    "ja": {
      "word": "\u5929",
      "pronunciation": "Ten",
      "ipa": "ten",
      "partOfSpeech": "Substantivo",
      "meaning": "O firmamento e os c\u00e9us."
    },
    "fr": {
      "word": "cieux",
      "ipa": "/sj\u00f8/",
      "partOfSpeech": "Nom masculin pluriel",
      "meaning": "L'espace c\u00e9leste et le cosmos."
    },
    "rootNote": "Heb: \u05e9\u05b8\u05c1\u05de\u05b7\u05d9\u05b4\u05dd (Shamayim) - c\u00e9us no plural majest\u00e1tico. Grk: \u03bf\u1f50\u03c1\u03b1\u03bd\u03cc\u03c2 (ouranos).",
    "linguisticNote": "les cieux = Plural de ciel em franc\u00eas."
  },
  "earth": {
    "pt": {
      "word": "terra",
      "ipa": "/\u02c8t\u025b.\u0281\u0250/",
      "partOfSpeech": "Substantivo Feminino",
      "meaning": "O mundo f\u00edsico terrestre e habita\u00e7\u00e3o da cria\u00e7\u00e3o."
    },
    "en": {
      "word": "earth",
      "ipa": "/\u025c\u02d0\u03b8/",
      "partOfSpeech": "Noun",
      "meaning": "The physical terrestrial world."
    },
    "ja": {
      "word": "\u5730",
      "pronunciation": "Chi",
      "ipa": "chi",
      "partOfSpeech": "Substantivo",
      "meaning": "A terra e o mundo terrestre."
    },
    "fr": {
      "word": "terre",
      "ipa": "/t\u025b\u0281/",
      "partOfSpeech": "Nom f\u00e9minin",
      "meaning": "Le monde terrestre et la plan\u00e8te."
    },
    "rootNote": "Heb: \u05d0\u05b6\u05e8\u05b6\u05e5 (Eretz) - terra/solo habit\u00e1vel. Grk: \u03b3\u1fc6 (g\u0113).",
    "linguisticNote": "la terre = Substantivo feminino em franc\u00eas."
  },
  "formless": {
    "pt": {
      "word": "sem forma",
      "ipa": "/s\u1ebd \u02c8f\u0254\u0281.m\u0250/",
      "partOfSpeech": "Locu\u00e7\u00e3o Adjetiva",
      "meaning": "Estado ca\u00f3tico amorfo da mat\u00e9ria inicial."
    },
    "en": {
      "word": "formless",
      "ipa": "/\u02c8f\u0254\u02d0m.l\u026as/",
      "partOfSpeech": "Adjective",
      "meaning": "Unformed, chaotic initial matter."
    },
    "ja": {
      "word": "\u5f62\u304c\u306a\u304f",
      "pronunciation": "Katachi ga naku",
      "ipa": "katachi ga naku",
      "partOfSpeech": "Express\u00e3o Adjetiva",
      "meaning": "Sem forma estruturada."
    },
    "fr": {
      "word": "informe",
      "ipa": "/\u025b\u0303.f\u0254\u0281m/",
      "partOfSpeech": "Adjectif",
      "meaning": "Sans forme, \u00e9tat primordial non structur\u00e9."
    },
    "rootNote": "Heb: \u05ea\u05b9\u05bc\u05d4\u05d5\u05bc (Tohu) - caos informe primordial. Grk: \u1f00\u00f3\u03c1\u03b1\u03c4\u03bf\u03c2 (aoratos).",
    "linguisticNote": "informe = Adjetivo franc\u00eas derivado do latim informis."
  },
  "empty": {
    "pt": {
      "word": "vazia",
      "ipa": "/va.\u02c8zi.\u0250/",
      "partOfSpeech": "Adjetivo Feminino",
      "meaning": "Aus\u00eancia total de vida ou habitantes primordials."
    },
    "en": {
      "word": "empty",
      "ipa": "/\u02c8\u025bmp.ti/",
      "partOfSpeech": "Adjective",
      "meaning": "Void, unfilled and uninhabited."
    },
    "ja": {
      "word": "\u4f55\u3082\u306a\u304b\u3063\u305f",
      "pronunciation": "Nani mo nakatta",
      "ipa": "nani mo nakatta",
      "partOfSpeech": "Express\u00e3o",
      "meaning": "Vazio de vida e habitantes."
    },
    "fr": {
      "word": "vide",
      "ipa": "/vid/",
      "partOfSpeech": "Adjectif",
      "meaning": "D\u00e9nu\u00e9 de vie et d'habitants."
    },
    "rootNote": "Heb: \u05d1\u05b9\u05bc\u05d4\u05d5\u05bc (Bohu) - vazio primordial. Grk: \u1f00\u03ba\u03b1\u03c4\u03b1\u03c3\u03ba\u03b5\u03cd\u03b1\u03c3\u03c4\u03bf\u03c2 (akataskeuastos).",
    "linguisticNote": "vide = Adjetivo em franc\u00eas para espa\u00e7o desprovido de vida."
  },
  "darkness": {
    "pt": {
      "word": "trevas",
      "ipa": "/\u02c8t\u027e\u025b.v\u0250\u0283/",
      "partOfSpeech": "Substantivo Plural",
      "meaning": "Escurid\u00e3o profunda cobrindo o abismo primordial."
    },
    "en": {
      "word": "darkness",
      "ipa": "/\u02c8d\u0251\u02d0k.n\u026as/",
      "partOfSpeech": "Noun",
      "meaning": "Deep darkness covering the primordial deep."
    },
    "ja": {
      "word": "\u3084\u307f\u304c",
      "pronunciation": "Yami ga",
      "ipa": "yami ga",
      "partOfSpeech": "Substantivo + Part\u00edcula",
      "meaning": "A escurid\u00e3o primordial."
    },
    "fr": {
      "word": "t\u00e9n\u00e8bres",
      "ipa": "/te.n\u025bb\u0281/",
      "partOfSpeech": "Nom f\u00e9minin pluriel",
      "meaning": "L'obscurit\u00e9 profonde premi\u00e8re."
    },
    "rootNote": "Heb: \u05d7\u05b9\u05e9\u05b6\u05c1\u05da\u05b0 (Choshek) - escurid\u00e3o primordial. Grk: \u03c3\u03ba\u03cc\u03c4\u03bf\u03c2 (skotos).",
    "linguisticNote": "les t\u00e9n\u00e8bres = Substantivo feminino plural em franc\u00eas."
  },
  "deep": {
    "pt": {
      "word": "abismo",
      "ipa": "/a.\u02c8biz.mu/",
      "partOfSpeech": "Substantivo Masculino",
      "meaning": "As \u00e1guas profundas insond\u00e1veis da cria\u00e7\u00e3o."
    },
    "en": {
      "word": "deep",
      "ipa": "/di\u02d0p/",
      "partOfSpeech": "Noun",
      "meaning": "The primordial deep water abyss."
    },
    "ja": {
      "word": "\u5927\u6c34\u306e",
      "pronunciation": "\u014cmizu no",
      "ipa": "\u014dmizu no",
      "partOfSpeech": "Substantivo + Part\u00edcula",
      "meaning": "Do grande abismo d'\u00e1gua."
    },
    "fr": {
      "word": "ab\u00eeme",
      "ipa": "/a.bim/",
      "partOfSpeech": "Nom masculin",
      "meaning": "L'ab\u00eeme d'eaux premi\u00e8res insondables."
    },
    "rootNote": "Heb: \u05ea\u05b0\u05bc\u05d4\u05d5\u05b9\u05dd (Tehom) - \u00e1guas abissais primordiais. Grk: \u1f04\u03b2\u03c5\u03c3\u03c3\u03bf\u03c2 (abyssos).",
    "linguisticNote": "l'ab\u00eeme = Nom masculin em franc\u00eas do grego abyssos."
  },
  "spirit": {
    "pt": {
      "word": "Esp\u00edrito",
      "ipa": "/is.\u02c8pi.\u027ei.tu/",
      "partOfSpeech": "Substantivo Pr\u00f3prio",
      "meaning": "O Esp\u00edrito Divino que paira e gera vida."
    },
    "en": {
      "word": "Spirit",
      "ipa": "/\u02c8sp\u026a\u0279.\u026at/",
      "partOfSpeech": "Proper Noun",
      "meaning": "The Divine Spirit hovering to bring forth creation."
    },
    "ja": {
      "word": "\u970a",
      "pronunciation": "Rei",
      "ipa": "rei",
      "partOfSpeech": "Substantivo",
      "meaning": "O Esp\u00edrito Santo de Deus."
    },
    "fr": {
      "word": "Esprit",
      "ipa": "/\u025bs.p\u0281i/",
      "partOfSpeech": "Nom propre",
      "meaning": "L'Esprit Divin cr\u00e9ateur de vie."
    },
    "rootNote": "Heb: \u05e8\u05d5\u05bc\u05d7\u05b7 (Ruach) - vento/sopro/esp\u00edrito de Deus. Grk: \u03c0\u03bd\u03b5\u1fe6\u03bc\u03b1 (pneuma).",
    "linguisticNote": "l'Esprit = Nom masculin em franc\u00eas derivado do latim spiritus."
  },
  "water": {
    "pt": {
      "word": "\u00e1guas",
      "ipa": "/\u02c8a.\u0261w\u0250\u0283/",
      "partOfSpeech": "Substantivo Plural",
      "meaning": "A massa fluida primordial sobre a qual o Esp\u00edrito pairava."
    },
    "en": {
      "word": "waters",
      "ipa": "/\u02c8w\u0251\u02d0.t\u025az/",
      "partOfSpeech": "Plural Noun",
      "meaning": "The primordial fluid body of waters."
    },
    "ja": {
      "word": "\u6c34",
      "pronunciation": "Mizu",
      "ipa": "mizu",
      "partOfSpeech": "Substantivo",
      "meaning": "As \u00e1guas primordiais da cria\u00e7\u00e3o."
    },
    "fr": {
      "word": "eaux",
      "ipa": "/o/",
      "partOfSpeech": "Nom f\u00e9minin pluriel",
      "meaning": "Les eaux premi\u00e8res de la cr\u00e9ation."
    },
    "rootNote": "Heb: \u05de\u05b7\u05d9\u05b4\u05dd (Mayim) - \u00e1guas da cria\u00e7\u00e3o. Grk: \u1f55\u03b4\u03c9\u03c1 (hydor).",
    "linguisticNote": "les eaux = Plural de eau em franc\u00eas."
  },
  "light": {
    "pt": {
      "word": "luz",
      "ipa": "/lu\u0283/",
      "partOfSpeech": "Substantivo Feminino",
      "meaning": "Ilumina\u00e7\u00e3o primordial criada pela palavra de Deus."
    },
    "en": {
      "word": "light",
      "ipa": "/la\u026at/",
      "partOfSpeech": "Noun",
      "meaning": "The first created physical light."
    },
    "ja": {
      "word": "\u5149",
      "pronunciation": "Hikari",
      "ipa": "hikari",
      "partOfSpeech": "Substantivo",
      "meaning": "A luz primordial da cria\u00e7\u00e3o."
    },
    "fr": {
      "word": "lumi\u00e8re",
      "ipa": "/ly.mj\u025b\u0281/",
      "partOfSpeech": "Nom f\u00e9minin",
      "meaning": "La lumi\u00e8re premi\u00e8re cr\u00e9\u00e9e par Dieu."
    },
    "rootNote": "Heb: \u05d0\u05d5\u05b9\u05e8 (Or) - luz f\u00edsica e espiritual. Grk: \u03c6\u1ff6\u03c2 (phos).",
    "linguisticNote": "la lumi\u00e8re = Substantivo feminino em franc\u00eas."
  },
  "good": {
    "pt": {
      "word": "bom",
      "ipa": "/b\u00f5/",
      "partOfSpeech": "Adjetivo Masculino",
      "meaning": "Aprova\u00e7\u00e3o moral, funcional e est\u00e9tica de Deus sobre a cria\u00e7\u00e3o."
    },
    "en": {
      "word": "good",
      "ipa": "/\u0261\u028ad/",
      "partOfSpeech": "Adjective",
      "meaning": "Divine moral, functional, and aesthetic approval."
    },
    "ja": {
      "word": "\u826f\u3057",
      "pronunciation": "Yoshi",
      "ipa": "yoshi",
      "partOfSpeech": "Adjetivo",
      "meaning": "Aprova\u00e7\u00e3o e perfei\u00e7\u00e3o divina."
    },
    "fr": {
      "word": "bon",
      "ipa": "/b\u0254\u0303/",
      "partOfSpeech": "Adjectif",
      "meaning": "Approbation morale, fonctionnelle et esth\u00e9tique de Dieu."
    },
    "rootNote": "Heb: \u05d8\u05d5\u05b9\u05d1 (Tov) - bom/perfeito/harmonioso. Grk: \u03ba\u03b1\u03bb\u03cc\u03c2 (kalos).",
    "linguisticNote": "bon / bonne = Adjetivo em franc\u00eas."
  },
  "firmament": {
    "pt": {
      "word": "expans\u00e3o",
      "ipa": "/is.p\u0250\u0303.\u02c8s\u0250\u0303w/",
      "partOfSpeech": "Substantivo Feminino",
      "meaning": "O firmamento e a ab\u00f3boda celeste entre as \u00e1guas."
    },
    "en": {
      "word": "expanse",
      "ipa": "/\u026ak\u02c8sp\u00e6ns/",
      "partOfSpeech": "Noun",
      "meaning": "The sky vault and atmospheric expanse."
    },
    "ja": {
      "word": "\u5927\u7a7a",
      "pronunciation": "\u014czora",
      "ipa": "\u014dzora",
      "partOfSpeech": "Substantivo",
      "meaning": "O firmamento e o c\u00e9u."
    },
    "fr": {
      "word": "\u00e9tendue",
      "ipa": "/e.t\u0251\u0303.dy/",
      "partOfSpeech": "Nom f\u00e9minin",
      "meaning": "La vo\u00fbte c\u00e9leste s\u00e9parant les eaux."
    },
    "rootNote": "Heb: \u05e8\u05b8\u05e7\u05b4\u05d9\u05e2\u05b7 (Raqia) - expans\u00e3o estendida. Grk: \u03c3\u03c4\u03b5\u03c1\u03ad\u03c9\u03bc\u03b1 (stereoma).",
    "linguisticNote": "l'\u00e9tendue = Nom f\u00e9minin em franc\u00eas (ou firmament)."
  },
  "day": {
    "pt": {
      "word": "dia",
      "ipa": "/\u02c8d\u0292i.\u0250/",
      "partOfSpeech": "Substantivo Masculino",
      "meaning": "O per\u00edodo de luz e ciclo diurno da cria\u00e7\u00e3o."
    },
    "en": {
      "word": "day",
      "ipa": "/de\u026a/",
      "partOfSpeech": "Noun",
      "meaning": "The daylight period and creation day cycle."
    },
    "ja": {
      "word": "\u663c",
      "pronunciation": "Hiru",
      "ipa": "hiru",
      "partOfSpeech": "Substantivo",
      "meaning": "O dia e a luz diurna."
    },
    "fr": {
      "word": "jour",
      "ipa": "/\u0292u\u0281/",
      "partOfSpeech": "Nom masculin",
      "meaning": "Le jour et la p\u00e9riode de lumi\u00e8re."
    },
    "rootNote": "Heb: \u05d9\u05d5\u05b9\u05dd (Yom) - dia/per\u00edodo de luz. Grk: \u1f21\u03bc\u03ad\u03c1\u03b1 (hemera).",
    "linguisticNote": "le jour = Nom masculin em franc\u00eas."
  },
  "night": {
    "pt": {
      "word": "noite",
      "ipa": "/\u02c8noj.t\u0283i/",
      "partOfSpeech": "Substantivo Feminino",
      "meaning": "O per\u00edodo de escurid\u00e3o ordenado por Deus."
    },
    "en": {
      "word": "night",
      "ipa": "/na\u026at/",
      "partOfSpeech": "Noun",
      "meaning": "The dark period of the daily cycle."
    },
    "ja": {
      "word": "\u591c",
      "pronunciation": "Yoru",
      "ipa": "yoru",
      "partOfSpeech": "Substantivo",
      "meaning": "A noite e o per\u00edodo escuro."
    },
    "fr": {
      "word": "nuit",
      "ipa": "/n\u0265i/",
      "partOfSpeech": "Nom f\u00e9minin",
      "meaning": "La nuit et la p\u00e9riode d'obscurit\u00e9."
    },
    "rootNote": "Heb: \u05dc\u05b7\u05d9\u05b0\u05dc\u05b8\u05d4 (Lailah) - noite. Grk: \u03bd\u03cd\u03be (nyx).",
    "linguisticNote": "la nuit = Nom f\u00e9minin em franc\u00eas."
  },
  "evening": {
    "pt": {
      "word": "tarde",
      "ipa": "/\u02c8ta\u0281.d\u0292i/",
      "partOfSpeech": "Substantivo Feminino",
      "meaning": "O entardecer e fechamento da luz diurna."
    },
    "en": {
      "word": "evening",
      "ipa": "/\u02c8i\u02d0v.n\u026a\u014b/",
      "partOfSpeech": "Noun",
      "meaning": "The decline of day and transition to night."
    },
    "ja": {
      "word": "\u5915",
      "pronunciation": "Y\u016b",
      "ipa": "y\u016b",
      "partOfSpeech": "Substantivo",
      "meaning": "O entardecer."
    },
    "fr": {
      "word": "soir",
      "ipa": "/swa\u0281/",
      "partOfSpeech": "Nom masculin",
      "meaning": "Le soir et le d\u00e9clin du jour."
    },
    "rootNote": "Heb: \u05e2\u05b6\u05e8\u05b6\u05d1 (Erev) - tarde/p\u00f4r do sol. Grk: \u1f11\u03c3\u03c0\u03ad\u03c1\u03b1 (hespera).",
    "linguisticNote": "le soir = Nom masculin em franc\u00eas."
  },
  "morning": {
    "pt": {
      "word": "manh\u00e3",
      "ipa": "/m\u0250.\u02c8\u0272\u0250\u0303/",
      "partOfSpeech": "Substantivo Feminino",
      "meaning": "O amanhecer e in\u00edcio de um novo dia."
    },
    "en": {
      "word": "morning",
      "ipa": "/\u02c8m\u0254\u02d0.n\u026a\u014b/",
      "partOfSpeech": "Noun",
      "meaning": "The dawn and start of a new cycle."
    },
    "ja": {
      "word": "\u671d",
      "pronunciation": "Asa",
      "ipa": "asa",
      "partOfSpeech": "Substantivo",
      "meaning": "O amanhecer."
    },
    "fr": {
      "word": "matin",
      "ipa": "/ma.t\u025b\u0303/",
      "partOfSpeech": "Nom masculin",
      "meaning": "Le matin et l'aube."
    },
    "rootNote": "Heb: \u05d1\u05b9\u05bc\u05e7\u05b6\u05e8 (Boker) - manh\u00e3/alvorecer. Grk: \u03c0\u03c1\u03c9\u0390 (proi).",
    "linguisticNote": "le matin = Nom masculin em franc\u00eas."
  },
  "vegetation": {
    "pt": {
      "word": "plantas",
      "ipa": "/\u02c8pl\u0250\u0303.t\u0250\u0283/",
      "partOfSpeech": "Substantivo Plural",
      "meaning": "A vegeta\u00e7\u00e3o e flora frut\u00edfera criada na terra."
    },
    "en": {
      "word": "plants",
      "ipa": "/pl\u00e6nts/",
      "partOfSpeech": "Plural Noun",
      "meaning": "The green vegetation and flora."
    },
    "ja": {
      "word": "\u690d\u7269",
      "pronunciation": "Shokubutsu",
      "ipa": "shokubutsu",
      "partOfSpeech": "Substantivo",
      "meaning": "A vegeta\u00e7\u00e3o e plantas."
    },
    "fr": {
      "word": "v\u00e9g\u00e9tation",
      "ipa": "/ve.\u0292e.ta.sj\u0254\u0303/",
      "partOfSpeech": "Nom f\u00e9minin",
      "meaning": "La verdure et les plantes."
    },
    "rootNote": "Heb: \u05d3\u05b6\u05bc\u05e9\u05b6\u05c1\u05d0 (Deshe) - vegeta\u00e7\u00e3o/relva verde. Grk: \u03b2\u03bf\u03c4\u03ac\u03bd\u03b7 (botane).",
    "linguisticNote": "la v\u00e9g\u00e9tation = Nom f\u00e9minin em franc\u00eas."
  },
  "tree": {
    "pt": {
      "word": "\u00e1rvore",
      "ipa": "/\u02c8a\u0281.vo.\u027ei/",
      "partOfSpeech": "Substantivo Feminino",
      "meaning": "\u00c1rvore frut\u00edfera produzindo sementes segundo a sua esp\u00e9cie."
    },
    "en": {
      "word": "tree",
      "ipa": "/t\u0279i\u02d0/",
      "partOfSpeech": "Noun",
      "meaning": "Fruit-bearing tree according to its kind."
    },
    "ja": {
      "word": "\u6728",
      "pronunciation": "Ki",
      "ipa": "ki",
      "partOfSpeech": "Substantivo",
      "meaning": "A \u00e1rvore e frut\u00edfera."
    },
    "fr": {
      "word": "arbre",
      "ipa": "/a\u0281b\u0281/",
      "partOfSpeech": "Nom masculin",
      "meaning": "L'arbre fruitier portant semence."
    },
    "rootNote": "Heb: \u05e2\u05b5\u05e5 (Etz) - \u00e1rvore/madeira. Grk: \u03be\u03cd\u03bb\u03bf\u03bd (xylon).",
    "linguisticNote": "l'arbre = Nom masculin em franc\u00eas."
  },
  "sun_moon_stars": {
    "pt": {
      "word": "luminares",
      "ipa": "/lu.mi.\u02c8na.\u027ei\u0283/",
      "partOfSpeech": "Substantivo Plural",
      "meaning": "O sol, a lua e as estrelas criados para governar o dia e a noite."
    },
    "en": {
      "word": "lights",
      "ipa": "/la\u026ats/",
      "partOfSpeech": "Plural Noun",
      "meaning": "The sun, moon, and stars governing seasons."
    },
    "ja": {
      "word": "\u661f",
      "pronunciation": "Hoshi",
      "ipa": "hoshi",
      "partOfSpeech": "Substantivo",
      "meaning": "Os luminares e estrelas."
    },
    "fr": {
      "word": "luminaires",
      "ipa": "/ly.mi.n\u025b\u0281/",
      "partOfSpeech": "Nom masculin pluriel",
      "meaning": "Le soleil, la lune et les \u00e9toiles."
    },
    "rootNote": "Heb: \u05de\u05b8\u05d0\u05d5\u05b9\u05e8 (Maor) - corpo luminoso/luminar. Grk: \u03c6\u03c9\u03c3\u03c4\u03ae\u03c1 (phoster).",
    "linguisticNote": "les luminaires = Nom masculin pluriel em franc\u00eas."
  },
  "birds": {
    "pt": {
      "word": "aves",
      "ipa": "/\u02c8a.vi\u0283/",
      "partOfSpeech": "Substantivo Plural",
      "meaning": "As criaturas aladas que voam na expans\u00e3o dos c\u00e9us."
    },
    "en": {
      "word": "birds",
      "ipa": "/b\u025c\u02d0dz/",
      "partOfSpeech": "Plural Noun",
      "meaning": "Winged creatures flying across the expanse."
    },
    "ja": {
      "word": "\u9ce5",
      "pronunciation": "Tori",
      "ipa": "tori",
      "partOfSpeech": "Substantivo",
      "meaning": "As aves dos c\u00e9us."
    },
    "fr": {
      "word": "oiseaux",
      "ipa": "/wa.zo/",
      "partOfSpeech": "Nom masculin pluriel",
      "meaning": "Les cr\u00e9atures ail\u00e9es volant dans l'\u00e9tendue."
    },
    "rootNote": "Heb: \u05e2\u05d5\u05b9\u05e3 (Oph) - aves/seres alados. Grk: \u03c0\u03b5\u03c4\u03b5\u03b9\u03bd\u03cc\u03bd (peteinon).",
    "linguisticNote": "les oiseaux = Plural de oiseau em franc\u00eas."
  },
  "fish": {
    "pt": {
      "word": "peixes",
      "ipa": "/\u02c8pej.\u0283i\u0283/",
      "partOfSpeech": "Substantivo Plural",
      "meaning": "Os seres marinhos e criaturas das \u00e1guas."
    },
    "en": {
      "word": "fish",
      "ipa": "/f\u026a\u0283/",
      "partOfSpeech": "Noun",
      "meaning": "Sea creatures and marine life."
    },
    "ja": {
      "word": "\u9b5a",
      "pronunciation": "Sakana",
      "ipa": "sakana",
      "partOfSpeech": "Substantivo",
      "meaning": "Os peixes dos mares."
    },
    "fr": {
      "word": "poissons",
      "ipa": "/pwa.s\u0254\u0303/",
      "partOfSpeech": "Nom masculin pluriel",
      "meaning": "Les animaux marins et poissons."
    },
    "rootNote": "Heb: \u05d3\u05b8\u05bc\u05d2\u05b8\u05d4 (Dagah) - peixes/vida aqu\u00e1tica. Grk: \u1f30\u03c7\u03b8\u1fe6\u03c2 (ichthys).",
    "linguisticNote": "les poissons = Nom masculin pluriel em franc\u00eas."
  },
  "animals": {
    "pt": {
      "word": "animais",
      "ipa": "/a.ni.\u02c8maj\u0283/",
      "partOfSpeech": "Substantivo Plural",
      "meaning": "Os seres viventes, gado, r\u00e9pteis e feras da terra."
    },
    "en": {
      "word": "animals",
      "ipa": "/\u02c8\u00e6n.\u026a.m\u0259lz/",
      "partOfSpeech": "Plural Noun",
      "meaning": "Livestock, creeping things, and wild beasts."
    },
    "ja": {
      "word": "\u7363",
      "pronunciation": "Kemono",
      "ipa": "kemono",
      "partOfSpeech": "Substantivo",
      "meaning": "Os animais e feras terrestres."
    },
    "fr": {
      "word": "animaux",
      "ipa": "/a.ni.mo/",
      "partOfSpeech": "Nom masculin pluriel",
      "meaning": "Les animaux, b\u00e9tail et reptiles."
    },
    "rootNote": "Heb: \u05d7\u05b7\u05d9\u05b8\u05bc\u05d4 (Chayyah) - seres vivos/animais. Grk: \u03b8\u03b7\u03c1\u03af\u03bf\u03bd (therion).",
    "linguisticNote": "les animaux = Plural de animal em franc\u00eas."
  },
  "man": {
    "pt": {
      "word": "homem",
      "ipa": "/\u02c8\u0254.m\u1ebdj/",
      "partOfSpeech": "Substantivo Masculino",
      "meaning": "A humanidade criada \u00e0 imagem e semelhan\u00e7a de Deus."
    },
    "en": {
      "word": "man",
      "ipa": "/m\u00e6n/",
      "partOfSpeech": "Noun",
      "meaning": "Mankind created in God's image."
    },
    "ja": {
      "word": "\u4eba",
      "pronunciation": "Hito",
      "ipa": "hito",
      "partOfSpeech": "Substantivo",
      "meaning": "O ser humano criado \u00e0 imagem divina."
    },
    "fr": {
      "word": "homme",
      "ipa": "/\u0254m/",
      "partOfSpeech": "Nom masculin",
      "meaning": "L'humanit\u00e9 cr\u00e9\u00e9e \u00e0 l'image de Dieu."
    },
    "rootNote": "Heb: \u05d0\u05b8\u05d3\u05b8\u05dd (Adam) - ser humano/humanidade. Grk: \u1f04\u03bd\u03b8\u03c1\u03c9\u03c0\u03bf\u03c2 (anthropos).",
    "linguisticNote": "l'homme = Nom masculin em franc\u00eas do latim homo."
  },
  "image": {
    "pt": {
      "word": "imagem",
      "ipa": "/i.\u02c8ma.\u0292\u1ebdj/",
      "partOfSpeech": "Substantivo Feminino",
      "meaning": "A representa\u00e7\u00e3o e dignidade moral/espiritual divina no homem."
    },
    "en": {
      "word": "image",
      "ipa": "/\u02c8\u026am.\u026ad\u0292/",
      "partOfSpeech": "Noun",
      "meaning": "Divine moral and spiritual representation in mankind."
    },
    "ja": {
      "word": "\u304b\u305f\u3061",
      "pronunciation": "Katachi",
      "ipa": "katachi",
      "partOfSpeech": "Substantivo",
      "meaning": "A imagem e figura divina."
    },
    "fr": {
      "word": "image",
      "ipa": "/i.ma\u0292/",
      "partOfSpeech": "Nom f\u00e9minin",
      "meaning": "La repr\u00e9sentation spirituelle et morale de Dieu."
    },
    "rootNote": "Heb: \u05e6\u05b6\u05dc\u05b6\u05dd (Tzelem) - imagem/sombra/representa\u00e7\u00e3o. Grk: \u03b5\u1f30\u03ba\u03ce\u03bd (eikon).",
    "linguisticNote": "l'image = Nom f\u00e9minin em franc\u00eas."
  },
  "blessed": {
    "pt": {
      "word": "aben\u00e7oou",
      "ipa": "/a.b\u1ebd.su.\u02c8ow/",
      "partOfSpeech": "Verbo (Passado)",
      "meaning": "Conferiu favor divino, fecundidade e vida."
    },
    "en": {
      "word": "blessed",
      "ipa": "/bl\u025bst/",
      "partOfSpeech": "Verb (Past)",
      "meaning": "Bestowed divine favor, fruitfulness, and life."
    },
    "ja": {
      "word": "\u795d\u798f\u3057\u3066",
      "pronunciation": "Shukufuku shite",
      "ipa": "shukufuku shite",
      "partOfSpeech": "Verbo Composto",
      "meaning": "Concedeu b\u00ean\u00e7\u00e3o divina."
    },
    "fr": {
      "word": "b\u00e9nit",
      "ipa": "/be.ni/",
      "partOfSpeech": "Verbe (Pass\u00e9 simple)",
      "meaning": "A accord\u00e9 la faveur et la gr\u00e2ce divines."
    },
    "rootNote": "Heb: \u05d1\u05b8\u05bc\u05e8\u05b7\u05da\u05b0 (Barach) - aben\u00e7oar/ajoelhar. Grk: \u03b5\u1f50\u03bb\u03bf\u03b3\u03ad\u03c9 (eulogeo).",
    "linguisticNote": "b\u00e9nit = Pass\u00e9 simple do verbo b\u00e9nir em franc\u00eas."
  },
  "food": {
    "pt": {
      "word": "alimento",
      "ipa": "/a.li.\u02c8m\u1ebd.tu/",
      "partOfSpeech": "Substantivo Masculino",
      "meaning": "Os frutos e vegetais concedidos por Deus para sustento."
    },
    "en": {
      "word": "food",
      "ipa": "/fu\u02d0d/",
      "partOfSpeech": "Noun",
      "meaning": "Plants and fruit given by God for sustenance."
    },
    "ja": {
      "word": "\u98df\u7269",
      "pronunciation": "Shokumotsu",
      "ipa": "shokumotsu",
      "partOfSpeech": "Substantivo",
      "meaning": "O alimento e sustento."
    },
    "fr": {
      "word": "nourriture",
      "ipa": "/nu.\u0281i.ty\u0281/",
      "partOfSpeech": "Nom f\u00e9minin",
      "meaning": "Les fruits et plantes donn\u00e9s pour subsistance."
    },
    "rootNote": "Heb: \u05d0\u05b8\u05db\u05b0\u05dc\u05b8\u05d4 (Ochlah) - alimento/comida. Grk: \u03b2\u03c1\u1ff6\u03c3\u03b9\u03c2 (brosis).",
    "linguisticNote": "la nourriture = Nom f\u00e9minin em franc\u00eas."
  },
  "g1_no": {
    "pt": {
      "word": "No",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"No\" na passagem."
    },
    "en": {
      "word": "no",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"No\" in passage."
    },
    "ja": {
      "word": "no",
      "pronunciation": "no",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"No\" no texto."
    },
    "fr": {
      "word": "no",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"No\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"No\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"No\"."
  },
  "g1_os": {
    "pt": {
      "word": "os",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"os\" na passagem."
    },
    "en": {
      "word": "os",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"os\" in passage."
    },
    "ja": {
      "word": "os",
      "pronunciation": "os",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"os\" no texto."
    },
    "fr": {
      "word": "os",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"os\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"os\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"os\"."
  },
  "g1_e": {
    "pt": {
      "word": "e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"e\" na passagem."
    },
    "en": {
      "word": "e",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"e\" in passage."
    },
    "ja": {
      "word": "e",
      "pronunciation": "e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"e\" no texto."
    },
    "fr": {
      "word": "e",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"e\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"e\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"e\"."
  },
  "g1_a": {
    "pt": {
      "word": "a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"a\" na passagem."
    },
    "en": {
      "word": "a",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"a\" in passage."
    },
    "ja": {
      "word": "a",
      "pronunciation": "a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"a\" no texto."
    },
    "fr": {
      "word": "a",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"a\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"a\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"a\"."
  },
  "g1_in": {
    "pt": {
      "word": "in",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"In\" na passagem."
    },
    "en": {
      "word": "In",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"In\" in passage."
    },
    "ja": {
      "word": "in",
      "pronunciation": "in",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"In\" no texto."
    },
    "fr": {
      "word": "in",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"In\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"In\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"In\"."
  },
  "g1_the": {
    "pt": {
      "word": "the",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"the\" na passagem."
    },
    "en": {
      "word": "the",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"the\" in passage."
    },
    "ja": {
      "word": "the",
      "pronunciation": "the",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"the\" no texto."
    },
    "fr": {
      "word": "the",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"the\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"the\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"the\"."
  },
  "g1_and": {
    "pt": {
      "word": "and",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"and\" na passagem."
    },
    "en": {
      "word": "and",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"and\" in passage."
    },
    "ja": {
      "word": "and",
      "pronunciation": "and",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"and\" no texto."
    },
    "fr": {
      "word": "and",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"and\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"and\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"and\"."
  },
  "g1_\u5929\u3068": {
    "pt": {
      "word": "\u5929\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5929\u3068\" na passagem."
    },
    "en": {
      "word": "\u5929\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5929\u3068\" in passage."
    },
    "ja": {
      "word": "\u5929\u3068",
      "pronunciation": "\u5929\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5929\u3068\" no texto."
    },
    "fr": {
      "word": "\u5929\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5929\u3068\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5929\u3068\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5929\u3068\"."
  },
  "g1_au": {
    "pt": {
      "word": "au",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Au\" na passagem."
    },
    "en": {
      "word": "au",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Au\" in passage."
    },
    "ja": {
      "word": "au",
      "pronunciation": "au",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Au\" no texto."
    },
    "fr": {
      "word": "Au",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Au\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Au\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Au\"."
  },
  "g1_les": {
    "pt": {
      "word": "les",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"les\" na passagem."
    },
    "en": {
      "word": "les",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"les\" in passage."
    },
    "ja": {
      "word": "les",
      "pronunciation": "les",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"les\" no texto."
    },
    "fr": {
      "word": "les",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"les\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"les\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"les\"."
  },
  "g1_et": {
    "pt": {
      "word": "et",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"et\" na passagem."
    },
    "en": {
      "word": "et",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"et\" in passage."
    },
    "ja": {
      "word": "et",
      "pronunciation": "et",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"et\" no texto."
    },
    "fr": {
      "word": "et",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"et\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"et\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"et\"."
  },
  "g1_la": {
    "pt": {
      "word": "la",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"la\" na passagem."
    },
    "en": {
      "word": "la",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"la\" in passage."
    },
    "ja": {
      "word": "la",
      "pronunciation": "la",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"la\" no texto."
    },
    "fr": {
      "word": "la",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"la\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"la\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"la\"."
  },
  "g1_era": {
    "pt": {
      "word": "era",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"era\" na passagem."
    },
    "en": {
      "word": "era",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"era\" in passage."
    },
    "ja": {
      "word": "era",
      "pronunciation": "era",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"era\" no texto."
    },
    "fr": {
      "word": "era",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"era\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"era\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"era\"."
  },
  "g1_sem": {
    "pt": {
      "word": "sem",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sem\" na passagem."
    },
    "en": {
      "word": "sem",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"sem\" in passage."
    },
    "ja": {
      "word": "sem",
      "pronunciation": "sem",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sem\" no texto."
    },
    "fr": {
      "word": "sem",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"sem\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"sem\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"sem\"."
  },
  "g1_forma": {
    "pt": {
      "word": "forma",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"forma\" na passagem."
    },
    "en": {
      "word": "forma",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"forma\" in passage."
    },
    "ja": {
      "word": "forma",
      "pronunciation": "forma",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"forma\" no texto."
    },
    "fr": {
      "word": "forma",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"forma\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"forma\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"forma\"."
  },
  "g1_havia": {
    "pt": {
      "word": "havia",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"havia\" na passagem."
    },
    "en": {
      "word": "havia",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"havia\" in passage."
    },
    "ja": {
      "word": "havia",
      "pronunciation": "havia",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"havia\" no texto."
    },
    "fr": {
      "word": "havia",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"havia\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"havia\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"havia\"."
  },
  "g1_sobre": {
    "pt": {
      "word": "sobre",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sobre\" na passagem."
    },
    "en": {
      "word": "sobre",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"sobre\" in passage."
    },
    "ja": {
      "word": "sobre",
      "pronunciation": "sobre",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sobre\" no texto."
    },
    "fr": {
      "word": "sobre",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"sobre\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"sobre\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"sobre\"."
  },
  "g1_face": {
    "pt": {
      "word": "face",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"face\" na passagem."
    },
    "en": {
      "word": "face",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"face\" in passage."
    },
    "ja": {
      "word": "face",
      "pronunciation": "face",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"face\" no texto."
    },
    "fr": {
      "word": "face",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"face\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"face\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"face\"."
  },
  "g1_do": {
    "pt": {
      "word": "do",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"do\" na passagem."
    },
    "en": {
      "word": "do",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"do\" in passage."
    },
    "ja": {
      "word": "do",
      "pronunciation": "do",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"do\" no texto."
    },
    "fr": {
      "word": "do",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"do\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"do\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"do\"."
  },
  "g1_o": {
    "pt": {
      "word": "o",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"o\" na passagem."
    },
    "en": {
      "word": "o",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"o\" in passage."
    },
    "ja": {
      "word": "o",
      "pronunciation": "o",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"o\" no texto."
    },
    "fr": {
      "word": "o",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"o\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"o\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"o\"."
  },
  "g1_de": {
    "pt": {
      "word": "de",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"de\" na passagem."
    },
    "en": {
      "word": "de",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"de\" in passage."
    },
    "ja": {
      "word": "de",
      "pronunciation": "de",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"de\" no texto."
    },
    "fr": {
      "word": "de",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"de\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"de\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"de\"."
  },
  "g1_se": {
    "pt": {
      "word": "se",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"se\" na passagem."
    },
    "en": {
      "word": "se",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"se\" in passage."
    },
    "ja": {
      "word": "se",
      "pronunciation": "se",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"se\" no texto."
    },
    "fr": {
      "word": "se",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"se\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"se\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"se\"."
  },
  "g1_movia": {
    "pt": {
      "word": "movia",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"movia\" na passagem."
    },
    "en": {
      "word": "movia",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"movia\" in passage."
    },
    "ja": {
      "word": "movia",
      "pronunciation": "movia",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"movia\" no texto."
    },
    "fr": {
      "word": "movia",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"movia\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"movia\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"movia\"."
  },
  "g1_das": {
    "pt": {
      "word": "das",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"das\" na passagem."
    },
    "en": {
      "word": "das",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"das\" in passage."
    },
    "ja": {
      "word": "das",
      "pronunciation": "das",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"das\" no texto."
    },
    "fr": {
      "word": "das",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"das\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"das\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"das\"."
  },
  "g1_now": {
    "pt": {
      "word": "now",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Now\" na passagem."
    },
    "en": {
      "word": "Now",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Now\" in passage."
    },
    "ja": {
      "word": "now",
      "pronunciation": "now",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Now\" no texto."
    },
    "fr": {
      "word": "now",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Now\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Now\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Now\"."
  },
  "g1_was": {
    "pt": {
      "word": "was",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"was\" na passagem."
    },
    "en": {
      "word": "was",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"was\" in passage."
    },
    "ja": {
      "word": "was",
      "pronunciation": "was",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"was\" no texto."
    },
    "fr": {
      "word": "was",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"was\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"was\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"was\"."
  },
  "g1_over": {
    "pt": {
      "word": "over",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"over\" na passagem."
    },
    "en": {
      "word": "over",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"over\" in passage."
    },
    "ja": {
      "word": "over",
      "pronunciation": "over",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"over\" no texto."
    },
    "fr": {
      "word": "over",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"over\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"over\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"over\"."
  },
  "g1_surface": {
    "pt": {
      "word": "surface",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"surface\" na passagem."
    },
    "en": {
      "word": "surface",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"surface\" in passage."
    },
    "ja": {
      "word": "surface",
      "pronunciation": "surface",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"surface\" no texto."
    },
    "fr": {
      "word": "surface",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"surface\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"surface\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"surface\"."
  },
  "g1_of": {
    "pt": {
      "word": "of",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"of\" na passagem."
    },
    "en": {
      "word": "of",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"of\" in passage."
    },
    "ja": {
      "word": "of",
      "pronunciation": "of",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"of\" no texto."
    },
    "fr": {
      "word": "of",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"of\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"of\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"of\"."
  },
  "g1_hovering": {
    "pt": {
      "word": "hovering",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"hovering\" na passagem."
    },
    "en": {
      "word": "hovering",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"hovering\" in passage."
    },
    "ja": {
      "word": "hovering",
      "pronunciation": "hovering",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"hovering\" no texto."
    },
    "fr": {
      "word": "hovering",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"hovering\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"hovering\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"hovering\"."
  },
  "g1_\u4e0a\u306b": {
    "pt": {
      "word": "\u4e0a\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4e0a\u306b\" na passagem."
    },
    "en": {
      "word": "\u4e0a\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u4e0a\u306b\" in passage."
    },
    "ja": {
      "word": "\u4e0a\u306b",
      "pronunciation": "\u4e0a\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4e0a\u306b\" no texto."
    },
    "fr": {
      "word": "\u4e0a\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u4e0a\u306b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u4e0a\u306b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u4e0a\u306b\"."
  },
  "g1_\u3042\u308a": {
    "pt": {
      "word": "\u3042\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3042\u308a\" na passagem."
    },
    "en": {
      "word": "\u3042\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3042\u308a\" in passage."
    },
    "ja": {
      "word": "\u3042\u308a",
      "pronunciation": "\u3042\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3042\u308a\" no texto."
    },
    "fr": {
      "word": "\u3042\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3042\u308a\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3042\u308a\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3042\u308a\"."
  },
  "g1_\u4e0a\u3092": {
    "pt": {
      "word": "\u4e0a\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4e0a\u3092\" na passagem."
    },
    "en": {
      "word": "\u4e0a\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u4e0a\u3092\" in passage."
    },
    "ja": {
      "word": "\u4e0a\u3092",
      "pronunciation": "\u4e0a\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4e0a\u3092\" no texto."
    },
    "fr": {
      "word": "\u4e0a\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u4e0a\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u4e0a\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u4e0a\u3092\"."
  },
  "g1_\u52d5\u3044\u3066\u3044\u305f": {
    "pt": {
      "word": "\u52d5\u3044\u3066\u3044\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u52d5\u3044\u3066\u3044\u305f\" na passagem."
    },
    "en": {
      "word": "\u52d5\u3044\u3066\u3044\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u52d5\u3044\u3066\u3044\u305f\" in passage."
    },
    "ja": {
      "word": "\u52d5\u3044\u3066\u3044\u305f",
      "pronunciation": "\u52d5\u3044\u3066\u3044\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u52d5\u3044\u3066\u3044\u305f\" no texto."
    },
    "fr": {
      "word": "\u52d5\u3044\u3066\u3044\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u52d5\u3044\u3066\u3044\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u52d5\u3044\u3066\u3044\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u52d5\u3044\u3066\u3044\u305f\"."
  },
  "g1_\u00e9tait": {
    "pt": {
      "word": "\u00e9tait",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u00e9tait\" na passagem."
    },
    "en": {
      "word": "\u00e9tait",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u00e9tait\" in passage."
    },
    "ja": {
      "word": "\u00e9tait",
      "pronunciation": "\u00e9tait",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u00e9tait\" no texto."
    },
    "fr": {
      "word": "\u00e9tait",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u00e9tait\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u00e9tait\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u00e9tait\"."
  },
  "g1_il": {
    "pt": {
      "word": "il",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"il\" na passagem."
    },
    "en": {
      "word": "il",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"il\" in passage."
    },
    "ja": {
      "word": "il",
      "pronunciation": "il",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"il\" no texto."
    },
    "fr": {
      "word": "il",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"il\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"il\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"il\"."
  },
  "g1_y": {
    "pt": {
      "word": "y",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"y\" na passagem."
    },
    "en": {
      "word": "y",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"y\" in passage."
    },
    "ja": {
      "word": "y",
      "pronunciation": "y",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"y\" no texto."
    },
    "fr": {
      "word": "y",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"y\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"y\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"y\"."
  },
  "g1_avait": {
    "pt": {
      "word": "avait",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"avait\" na passagem."
    },
    "en": {
      "word": "avait",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"avait\" in passage."
    },
    "ja": {
      "word": "avait",
      "pronunciation": "avait",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"avait\" no texto."
    },
    "fr": {
      "word": "avait",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"avait\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"avait\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"avait\"."
  },
  "g1_des": {
    "pt": {
      "word": "des",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"des\" na passagem."
    },
    "en": {
      "word": "des",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"des\" in passage."
    },
    "ja": {
      "word": "des",
      "pronunciation": "des",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"des\" no texto."
    },
    "fr": {
      "word": "des",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"des\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"des\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"des\"."
  },
  "g1_\u00e0": {
    "pt": {
      "word": "\u00e0",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u00e0\" na passagem."
    },
    "en": {
      "word": "\u00e0",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u00e0\" in passage."
    },
    "ja": {
      "word": "\u00e0",
      "pronunciation": "\u00e0",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u00e0\" no texto."
    },
    "fr": {
      "word": "\u00e0",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u00e0\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u00e0\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u00e0\"."
  },
  "g1_mouvait": {
    "pt": {
      "word": "mouvait",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"mouvait\" na passagem."
    },
    "en": {
      "word": "mouvait",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"mouvait\" in passage."
    },
    "ja": {
      "word": "mouvait",
      "pronunciation": "mouvait",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"mouvait\" no texto."
    },
    "fr": {
      "word": "mouvait",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"mouvait\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"mouvait\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"mouvait\"."
  },
  "g1_au-dessus": {
    "pt": {
      "word": "au-dessus",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"au-dessus\" na passagem."
    },
    "en": {
      "word": "au-dessus",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"au-dessus\" in passage."
    },
    "ja": {
      "word": "au-dessus",
      "pronunciation": "au-dessus",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"au-dessus\" no texto."
    },
    "fr": {
      "word": "au-dessus",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"au-dessus\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"au-dessus\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"au-dessus\"."
  },
  "g1_disse": {
    "pt": {
      "word": "disse",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"disse\" na passagem."
    },
    "en": {
      "word": "disse",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"disse\" in passage."
    },
    "ja": {
      "word": "disse",
      "pronunciation": "disse",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"disse\" no texto."
    },
    "fr": {
      "word": "disse",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"disse\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"disse\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"disse\"."
  },
  "g1_haja": {
    "pt": {
      "word": "Haja",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Haja\" na passagem."
    },
    "en": {
      "word": "haja",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Haja\" in passage."
    },
    "ja": {
      "word": "haja",
      "pronunciation": "haja",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Haja\" no texto."
    },
    "fr": {
      "word": "haja",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Haja\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Haja\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Haja\"."
  },
  "g1_houve": {
    "pt": {
      "word": "houve",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"houve\" na passagem."
    },
    "en": {
      "word": "houve",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"houve\" in passage."
    },
    "ja": {
      "word": "houve",
      "pronunciation": "houve",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"houve\" no texto."
    },
    "fr": {
      "word": "houve",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"houve\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"houve\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"houve\"."
  },
  "g1_said": {
    "pt": {
      "word": "said",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"said,\" na passagem."
    },
    "en": {
      "word": "said,",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"said,\" in passage."
    },
    "ja": {
      "word": "said",
      "pronunciation": "said",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"said,\" no texto."
    },
    "fr": {
      "word": "said",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"said,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"said,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"said,\"."
  },
  "g1_let": {
    "pt": {
      "word": "let",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\"Let\" na passagem."
    },
    "en": {
      "word": "\"Let",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\"Let\" in passage."
    },
    "ja": {
      "word": "let",
      "pronunciation": "let",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\"Let\" no texto."
    },
    "fr": {
      "word": "let",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\"Let\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\"Let\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\"Let\"."
  },
  "g1_there": {
    "pt": {
      "word": "there",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"there\" na passagem."
    },
    "en": {
      "word": "there",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"there\" in passage."
    },
    "ja": {
      "word": "there",
      "pronunciation": "there",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"there\" no texto."
    },
    "fr": {
      "word": "there",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"there\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"there\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"there\"."
  },
  "g1_be": {
    "pt": {
      "word": "be",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"be\" na passagem."
    },
    "en": {
      "word": "be",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"be\" in passage."
    },
    "ja": {
      "word": "be",
      "pronunciation": "be",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"be\" no texto."
    },
    "fr": {
      "word": "be",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"be\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"be\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"be\"."
  },
  "g1_\u4ef0\u305b\u3089\u308c\u305f": {
    "pt": {
      "word": "\u4ef0\u305b\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4ef0\u305b\u3089\u308c\u305f\" na passagem."
    },
    "en": {
      "word": "\u4ef0\u305b\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u4ef0\u305b\u3089\u308c\u305f\" in passage."
    },
    "ja": {
      "word": "\u4ef0\u305b\u3089\u308c\u305f",
      "pronunciation": "\u4ef0\u305b\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4ef0\u305b\u3089\u308c\u305f\" no texto."
    },
    "fr": {
      "word": "\u4ef0\u305b\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u4ef0\u305b\u3089\u308c\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u4ef0\u305b\u3089\u308c\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u4ef0\u305b\u3089\u308c\u305f\"."
  },
  "g1_\u5149\u304c\u3042\u308c": {
    "pt": {
      "word": "\u5149\u304c\u3042\u308c",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5149\u304c\u3042\u308c\" na passagem."
    },
    "en": {
      "word": "\u5149\u304c\u3042\u308c",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5149\u304c\u3042\u308c\" in passage."
    },
    "ja": {
      "word": "\u5149\u304c\u3042\u308c",
      "pronunciation": "\u5149\u304c\u3042\u308c",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5149\u304c\u3042\u308c\" no texto."
    },
    "fr": {
      "word": "\u5149\u304c\u3042\u308c",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5149\u304c\u3042\u308c\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5149\u304c\u3042\u308c\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5149\u304c\u3042\u308c\"."
  },
  "g1_\u3059\u308b\u3068": {
    "pt": {
      "word": "\u3059\u308b\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3059\u308b\u3068\" na passagem."
    },
    "en": {
      "word": "\u3059\u308b\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3059\u308b\u3068\" in passage."
    },
    "ja": {
      "word": "\u3059\u308b\u3068",
      "pronunciation": "\u3059\u308b\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3059\u308b\u3068\" no texto."
    },
    "fr": {
      "word": "\u3059\u308b\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3059\u308b\u3068\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3059\u308b\u3068\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3059\u308b\u3068\"."
  },
  "g1_\u5149\u304c\u3042\u3063\u305f": {
    "pt": {
      "word": "\u5149\u304c\u3042\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5149\u304c\u3042\u3063\u305f\" na passagem."
    },
    "en": {
      "word": "\u5149\u304c\u3042\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5149\u304c\u3042\u3063\u305f\" in passage."
    },
    "ja": {
      "word": "\u5149\u304c\u3042\u3063\u305f",
      "pronunciation": "\u5149\u304c\u3042\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5149\u304c\u3042\u3063\u305f\" no texto."
    },
    "fr": {
      "word": "\u5149\u304c\u3042\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5149\u304c\u3042\u3063\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5149\u304c\u3042\u3063\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5149\u304c\u3042\u3063\u305f\"."
  },
  "g1_dit": {
    "pt": {
      "word": "dit",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dit:\" na passagem."
    },
    "en": {
      "word": "dit",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"dit:\" in passage."
    },
    "ja": {
      "word": "dit",
      "pronunciation": "dit",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dit:\" no texto."
    },
    "fr": {
      "word": "dit:",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"dit:\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"dit:\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"dit:\"."
  },
  "g1_que": {
    "pt": {
      "word": "que",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Que\" na passagem."
    },
    "en": {
      "word": "que",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Que\" in passage."
    },
    "ja": {
      "word": "que",
      "pronunciation": "que",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Que\" no texto."
    },
    "fr": {
      "word": "Que",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Que\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Que\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Que\"."
  },
  "g1_soit": {
    "pt": {
      "word": "soit",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"soit!\" na passagem."
    },
    "en": {
      "word": "soit",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"soit!\" in passage."
    },
    "ja": {
      "word": "soit",
      "pronunciation": "soit",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"soit!\" no texto."
    },
    "fr": {
      "word": "soit!",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"soit!\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"soit!\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"soit!\"."
  },
  "g1_fut": {
    "pt": {
      "word": "fut",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fut.\" na passagem."
    },
    "en": {
      "word": "fut",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"fut.\" in passage."
    },
    "ja": {
      "word": "fut",
      "pronunciation": "fut",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fut.\" no texto."
    },
    "fr": {
      "word": "fut.",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"fut.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"fut.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"fut.\"."
  },
  "g1_viu": {
    "pt": {
      "word": "viu",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"viu\" na passagem."
    },
    "en": {
      "word": "viu",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"viu\" in passage."
    },
    "ja": {
      "word": "viu",
      "pronunciation": "viu",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"viu\" no texto."
    },
    "fr": {
      "word": "viu",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"viu\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"viu\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"viu\"."
  },
  "g1_fez": {
    "pt": {
      "word": "fez",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fez\" na passagem."
    },
    "en": {
      "word": "fez",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"fez\" in passage."
    },
    "ja": {
      "word": "fez",
      "pronunciation": "fez",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fez\" no texto."
    },
    "fr": {
      "word": "fez",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"fez\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"fez\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"fez\"."
  },
  "g1_separa\u00e7\u00e3o": {
    "pt": {
      "word": "separa\u00e7\u00e3o",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"separa\u00e7\u00e3o\" na passagem."
    },
    "en": {
      "word": "separa\u00e7\u00e3o",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"separa\u00e7\u00e3o\" in passage."
    },
    "ja": {
      "word": "separa\u00e7\u00e3o",
      "pronunciation": "separa\u00e7\u00e3o",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"separa\u00e7\u00e3o\" no texto."
    },
    "fr": {
      "word": "separa\u00e7\u00e3o",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"separa\u00e7\u00e3o\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"separa\u00e7\u00e3o\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"separa\u00e7\u00e3o\"."
  },
  "g1_entre": {
    "pt": {
      "word": "entre",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"entre\" na passagem."
    },
    "en": {
      "word": "entre",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"entre\" in passage."
    },
    "ja": {
      "word": "entre",
      "pronunciation": "entre",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"entre\" no texto."
    },
    "fr": {
      "word": "entre",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"entre\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"entre\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"entre\"."
  },
  "g1_as": {
    "pt": {
      "word": "as",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"as\" na passagem."
    },
    "en": {
      "word": "as",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"as\" in passage."
    },
    "ja": {
      "word": "as",
      "pronunciation": "as",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"as\" no texto."
    },
    "fr": {
      "word": "as",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"as\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"as\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"as\"."
  },
  "g1_saw": {
    "pt": {
      "word": "saw",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"saw\" na passagem."
    },
    "en": {
      "word": "saw",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"saw\" in passage."
    },
    "ja": {
      "word": "saw",
      "pronunciation": "saw",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"saw\" no texto."
    },
    "fr": {
      "word": "saw",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"saw\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"saw\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"saw\"."
  },
  "g1_that": {
    "pt": {
      "word": "that",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"that\" na passagem."
    },
    "en": {
      "word": "that",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"that\" in passage."
    },
    "ja": {
      "word": "that",
      "pronunciation": "that",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"that\" no texto."
    },
    "fr": {
      "word": "that",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"that\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"that\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"that\"."
  },
  "g1_he": {
    "pt": {
      "word": "he",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"he\" na passagem."
    },
    "en": {
      "word": "he",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"he\" in passage."
    },
    "ja": {
      "word": "he",
      "pronunciation": "he",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"he\" no texto."
    },
    "fr": {
      "word": "he",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"he\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"he\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"he\"."
  },
  "g1_separated": {
    "pt": {
      "word": "separated",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"separated\" na passagem."
    },
    "en": {
      "word": "separated",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"separated\" in passage."
    },
    "ja": {
      "word": "separated",
      "pronunciation": "separated",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"separated\" no texto."
    },
    "fr": {
      "word": "separated",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"separated\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"separated\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"separated\"."
  },
  "g1_from": {
    "pt": {
      "word": "from",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"from\" na passagem."
    },
    "en": {
      "word": "from",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"from\" in passage."
    },
    "ja": {
      "word": "from",
      "pronunciation": "from",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"from\" no texto."
    },
    "fr": {
      "word": "from",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"from\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"from\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"from\"."
  },
  "g1_\u898b\u3089\u308c\u305f": {
    "pt": {
      "word": "\u898b\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u898b\u3089\u308c\u305f\" na passagem."
    },
    "en": {
      "word": "\u898b\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u898b\u3089\u308c\u305f\" in passage."
    },
    "ja": {
      "word": "\u898b\u3089\u308c\u305f",
      "pronunciation": "\u898b\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u898b\u3089\u308c\u305f\" no texto."
    },
    "fr": {
      "word": "\u898b\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u898b\u3089\u308c\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u898b\u3089\u308c\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u898b\u3089\u308c\u305f\"."
  },
  "g1_\u5149\u3068": {
    "pt": {
      "word": "\u5149\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5149\u3068\" na passagem."
    },
    "en": {
      "word": "\u5149\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5149\u3068\" in passage."
    },
    "ja": {
      "word": "\u5149\u3068",
      "pronunciation": "\u5149\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5149\u3068\" no texto."
    },
    "fr": {
      "word": "\u5149\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5149\u3068\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5149\u3068\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5149\u3068\"."
  },
  "g1_\u3092": {
    "pt": {
      "word": "\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3092\" na passagem."
    },
    "en": {
      "word": "\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3092\" in passage."
    },
    "ja": {
      "word": "\u3092",
      "pronunciation": "\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3092\" no texto."
    },
    "fr": {
      "word": "\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3092\"."
  },
  "g1_\u5206\u3051\u3089\u308c\u305f": {
    "pt": {
      "word": "\u5206\u3051\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5206\u3051\u3089\u308c\u305f\" na passagem."
    },
    "en": {
      "word": "\u5206\u3051\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5206\u3051\u3089\u308c\u305f\" in passage."
    },
    "ja": {
      "word": "\u5206\u3051\u3089\u308c\u305f",
      "pronunciation": "\u5206\u3051\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5206\u3051\u3089\u308c\u305f\" no texto."
    },
    "fr": {
      "word": "\u5206\u3051\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5206\u3051\u3089\u308c\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5206\u3051\u3089\u308c\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5206\u3051\u3089\u308c\u305f\"."
  },
  "g1_vit": {
    "pt": {
      "word": "vit",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vit\" na passagem."
    },
    "en": {
      "word": "vit",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"vit\" in passage."
    },
    "ja": {
      "word": "vit",
      "pronunciation": "vit",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vit\" no texto."
    },
    "fr": {
      "word": "vit",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"vit\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"vit\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"vit\"."
  },
  "g1_s\u00e9para": {
    "pt": {
      "word": "s\u00e9para",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"s\u00e9para\" na passagem."
    },
    "en": {
      "word": "s\u00e9para",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"s\u00e9para\" in passage."
    },
    "ja": {
      "word": "s\u00e9para",
      "pronunciation": "s\u00e9para",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"s\u00e9para\" no texto."
    },
    "fr": {
      "word": "s\u00e9para",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"s\u00e9para\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"s\u00e9para\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"s\u00e9para\"."
  },
  "g1_avec": {
    "pt": {
      "word": "avec",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"d'avec\" na passagem."
    },
    "en": {
      "word": "avec",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"d'avec\" in passage."
    },
    "ja": {
      "word": "avec",
      "pronunciation": "avec",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"d'avec\" no texto."
    },
    "fr": {
      "word": "d'avec",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"d'avec\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"d'avec\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"d'avec\"."
  },
  "g1_chamou": {
    "pt": {
      "word": "chamou",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"chamou\" na passagem."
    },
    "en": {
      "word": "chamou",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"chamou\" in passage."
    },
    "ja": {
      "word": "chamou",
      "pronunciation": "chamou",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"chamou\" no texto."
    },
    "fr": {
      "word": "chamou",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"chamou\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"chamou\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"chamou\"."
  },
  "g1_\u00e0s": {
    "pt": {
      "word": "\u00e0s",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u00e0s\" na passagem."
    },
    "en": {
      "word": "\u00e0s",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u00e0s\" in passage."
    },
    "ja": {
      "word": "\u00e0s",
      "pronunciation": "\u00e0s",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u00e0s\" no texto."
    },
    "fr": {
      "word": "\u00e0s",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u00e0s\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u00e0s\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u00e0s\"."
  },
  "g1_foi": {
    "pt": {
      "word": "foi",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"foi\" na passagem."
    },
    "en": {
      "word": "foi",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"foi\" in passage."
    },
    "ja": {
      "word": "foi",
      "pronunciation": "foi",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"foi\" no texto."
    },
    "fr": {
      "word": "foi",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"foi\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"foi\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"foi\"."
  },
  "g1_primeiro": {
    "pt": {
      "word": "primeiro.",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"primeiro.\" na passagem."
    },
    "en": {
      "word": "primeiro",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"primeiro.\" in passage."
    },
    "ja": {
      "word": "primeiro",
      "pronunciation": "primeiro",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"primeiro.\" no texto."
    },
    "fr": {
      "word": "primeiro",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"primeiro.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"primeiro.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"primeiro.\"."
  },
  "g1_called": {
    "pt": {
      "word": "called",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"called\" na passagem."
    },
    "en": {
      "word": "called",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"called\" in passage."
    },
    "ja": {
      "word": "called",
      "pronunciation": "called",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"called\" no texto."
    },
    "fr": {
      "word": "called",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"called\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"called\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"called\"."
  },
  "g1_morningthe": {
    "pt": {
      "word": "morningthe",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"morning\u2014the\" na passagem."
    },
    "en": {
      "word": "morning\u2014the",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"morning\u2014the\" in passage."
    },
    "ja": {
      "word": "morningthe",
      "pronunciation": "morningthe",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"morning\u2014the\" no texto."
    },
    "fr": {
      "word": "morningthe",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"morning\u2014the\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"morning\u2014the\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"morning\u2014the\"."
  },
  "g1_first": {
    "pt": {
      "word": "first",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"first\" na passagem."
    },
    "en": {
      "word": "first",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"first\" in passage."
    },
    "ja": {
      "word": "first",
      "pronunciation": "first",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"first\" no texto."
    },
    "fr": {
      "word": "first",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"first\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"first\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"first\"."
  },
  "g1_\u540d\u3065\u3051": {
    "pt": {
      "word": "\u540d\u3065\u3051",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u540d\u3065\u3051\" na passagem."
    },
    "en": {
      "word": "\u540d\u3065\u3051",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u540d\u3065\u3051\" in passage."
    },
    "ja": {
      "word": "\u540d\u3065\u3051",
      "pronunciation": "\u540d\u3065\u3051",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u540d\u3065\u3051\" no texto."
    },
    "fr": {
      "word": "\u540d\u3065\u3051",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u540d\u3065\u3051\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u540d\u3065\u3051\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u540d\u3065\u3051\"."
  },
  "g1_\u540d\u3065\u3051\u3089\u308c\u305f": {
    "pt": {
      "word": "\u540d\u3065\u3051\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u540d\u3065\u3051\u3089\u308c\u305f\" na passagem."
    },
    "en": {
      "word": "\u540d\u3065\u3051\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u540d\u3065\u3051\u3089\u308c\u305f\" in passage."
    },
    "ja": {
      "word": "\u540d\u3065\u3051\u3089\u308c\u305f",
      "pronunciation": "\u540d\u3065\u3051\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u540d\u3065\u3051\u3089\u308c\u305f\" no texto."
    },
    "fr": {
      "word": "\u540d\u3065\u3051\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u540d\u3065\u3051\u3089\u308c\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u540d\u3065\u3051\u3089\u308c\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u540d\u3065\u3051\u3089\u308c\u305f\"."
  },
  "g1_appela": {
    "pt": {
      "word": "appela",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"appela\" na passagem."
    },
    "en": {
      "word": "appela",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"appela\" in passage."
    },
    "ja": {
      "word": "appela",
      "pronunciation": "appela",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"appela\" no texto."
    },
    "fr": {
      "word": "appela",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"appela\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"appela\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"appela\"."
  },
  "g1_ainsi": {
    "pt": {
      "word": "ainsi",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Ainsi,\" na passagem."
    },
    "en": {
      "word": "ainsi",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Ainsi,\" in passage."
    },
    "ja": {
      "word": "ainsi",
      "pronunciation": "ainsi",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Ainsi,\" no texto."
    },
    "fr": {
      "word": "Ainsi,",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Ainsi,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Ainsi,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Ainsi,\"."
  },
  "g1_eut": {
    "pt": {
      "word": "eut",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"eut\" na passagem."
    },
    "en": {
      "word": "eut",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"eut\" in passage."
    },
    "ja": {
      "word": "eut",
      "pronunciation": "eut",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"eut\" no texto."
    },
    "fr": {
      "word": "eut",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"eut\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"eut\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"eut\"."
  },
  "g1_un": {
    "pt": {
      "word": "un",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"un\" na passagem."
    },
    "en": {
      "word": "un",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"un\" in passage."
    },
    "ja": {
      "word": "un",
      "pronunciation": "un",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"un\" no texto."
    },
    "fr": {
      "word": "un",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"un\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"un\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"un\"."
  },
  "g1_ce": {
    "pt": {
      "word": "ce",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ce\" na passagem."
    },
    "en": {
      "word": "ce",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"ce\" in passage."
    },
    "ja": {
      "word": "ce",
      "pronunciation": "ce",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ce\" no texto."
    },
    "fr": {
      "word": "ce",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"ce\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"ce\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"ce\"."
  },
  "g1_le": {
    "pt": {
      "word": "le",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"le\" na passagem."
    },
    "en": {
      "word": "le",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"le\" in passage."
    },
    "ja": {
      "word": "le",
      "pronunciation": "le",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"le\" no texto."
    },
    "fr": {
      "word": "le",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"le\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"le\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"le\"."
  },
  "g1_premier": {
    "pt": {
      "word": "premier",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"premier\" na passagem."
    },
    "en": {
      "word": "premier",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"premier\" in passage."
    },
    "ja": {
      "word": "premier",
      "pronunciation": "premier",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"premier\" no texto."
    },
    "fr": {
      "word": "premier",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"premier\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"premier\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"premier\"."
  },
  "g1_uma": {
    "pt": {
      "word": "uma",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"uma\" na passagem."
    },
    "en": {
      "word": "uma",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"uma\" in passage."
    },
    "ja": {
      "word": "uma",
      "pronunciation": "uma",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"uma\" no texto."
    },
    "fr": {
      "word": "uma",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"uma\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"uma\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"uma\"."
  },
  "g1_meio": {
    "pt": {
      "word": "meio",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"meio\" na passagem."
    },
    "en": {
      "word": "meio",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"meio\" in passage."
    },
    "ja": {
      "word": "meio",
      "pronunciation": "meio",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"meio\" no texto."
    },
    "fr": {
      "word": "meio",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"meio\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"meio\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"meio\"."
  },
  "g1_between": {
    "pt": {
      "word": "between",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"between\" na passagem."
    },
    "en": {
      "word": "between",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"between\" in passage."
    },
    "ja": {
      "word": "between",
      "pronunciation": "between",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"between\" no texto."
    },
    "fr": {
      "word": "between",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"between\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"between\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"between\"."
  },
  "g1_to": {
    "pt": {
      "word": "to",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"to\" na passagem."
    },
    "en": {
      "word": "to",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"to\" in passage."
    },
    "ja": {
      "word": "to",
      "pronunciation": "to",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"to\" no texto."
    },
    "fr": {
      "word": "to",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"to\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"to\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"to\"."
  },
  "g1_separate": {
    "pt": {
      "word": "separate",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"separate\" na passagem."
    },
    "en": {
      "word": "separate",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"separate\" in passage."
    },
    "ja": {
      "word": "separate",
      "pronunciation": "separate",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"separate\" no texto."
    },
    "fr": {
      "word": "separate",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"separate\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"separate\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"separate\"."
  },
  "g1_\u5927\u7a7a\u304c": {
    "pt": {
      "word": "\u5927\u7a7a\u304c",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5927\u7a7a\u304c\" na passagem."
    },
    "en": {
      "word": "\u5927\u7a7a\u304c",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5927\u7a7a\u304c\" in passage."
    },
    "ja": {
      "word": "\u5927\u7a7a\u304c",
      "pronunciation": "\u5927\u7a7a\u304c",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5927\u7a7a\u304c\" no texto."
    },
    "fr": {
      "word": "\u5927\u7a7a\u304c",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5927\u7a7a\u304c\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5927\u7a7a\u304c\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5927\u7a7a\u304c\"."
  },
  "g1_\u9593\u3092\u3064\u304f\u308a": {
    "pt": {
      "word": "\u9593\u3092\u3064\u304f\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u9593\u3092\u3064\u304f\u308a\" na passagem."
    },
    "en": {
      "word": "\u9593\u3092\u3064\u304f\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u9593\u3092\u3064\u304f\u308a\" in passage."
    },
    "ja": {
      "word": "\u9593\u3092\u3064\u304f\u308a",
      "pronunciation": "\u9593\u3092\u3064\u304f\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u9593\u3092\u3064\u304f\u308a\" no texto."
    },
    "fr": {
      "word": "\u9593\u3092\u3064\u304f\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u9593\u3092\u3064\u304f\u308a\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u9593\u3092\u3064\u304f\u308a\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u9593\u3092\u3064\u304f\u308a\"."
  },
  "g1_\u6c34\u3068": {
    "pt": {
      "word": "\u6c34\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u6c34\u3068\" na passagem."
    },
    "en": {
      "word": "\u6c34\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u6c34\u3068\" in passage."
    },
    "ja": {
      "word": "\u6c34\u3068",
      "pronunciation": "\u6c34\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u6c34\u3068\" no texto."
    },
    "fr": {
      "word": "\u6c34\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u6c34\u3068\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u6c34\u3068\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u6c34\u3068\"."
  },
  "g1_\u5206\u3051\u3088": {
    "pt": {
      "word": "\u5206\u3051\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5206\u3051\u3088\" na passagem."
    },
    "en": {
      "word": "\u5206\u3051\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5206\u3051\u3088\" in passage."
    },
    "ja": {
      "word": "\u5206\u3051\u3088",
      "pronunciation": "\u5206\u3051\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5206\u3051\u3088\" no texto."
    },
    "fr": {
      "word": "\u5206\u3051\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5206\u3051\u3088\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5206\u3051\u3088\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5206\u3051\u3088\"."
  },
  "g1_qu'il": {
    "pt": {
      "word": "qu'il",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Qu'il\" na passagem."
    },
    "en": {
      "word": "qu'il",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Qu'il\" in passage."
    },
    "ja": {
      "word": "qu'il",
      "pronunciation": "qu'il",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Qu'il\" no texto."
    },
    "fr": {
      "word": "Qu'il",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Qu'il\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Qu'il\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Qu'il\"."
  },
  "g1_ait": {
    "pt": {
      "word": "ait",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ait\" na passagem."
    },
    "en": {
      "word": "ait",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"ait\" in passage."
    },
    "ja": {
      "word": "ait",
      "pronunciation": "ait",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ait\" no texto."
    },
    "fr": {
      "word": "ait",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"ait\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"ait\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"ait\"."
  },
  "g1_une": {
    "pt": {
      "word": "une",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"une\" na passagem."
    },
    "en": {
      "word": "une",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"une\" in passage."
    },
    "ja": {
      "word": "une",
      "pronunciation": "une",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"une\" no texto."
    },
    "fr": {
      "word": "une",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"une\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"une\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"une\"."
  },
  "g1_qu'elle": {
    "pt": {
      "word": "qu'elle",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"qu'elle\" na passagem."
    },
    "en": {
      "word": "qu'elle",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"qu'elle\" in passage."
    },
    "ja": {
      "word": "qu'elle",
      "pronunciation": "qu'elle",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"qu'elle\" no texto."
    },
    "fr": {
      "word": "qu'elle",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"qu'elle\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"qu'elle\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"qu'elle\"."
  },
  "g1_s\u00e9pare": {
    "pt": {
      "word": "s\u00e9pare",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"s\u00e9pare\" na passagem."
    },
    "en": {
      "word": "s\u00e9pare",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"s\u00e9pare\" in passage."
    },
    "ja": {
      "word": "s\u00e9pare",
      "pronunciation": "s\u00e9pare",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"s\u00e9pare\" no texto."
    },
    "fr": {
      "word": "s\u00e9pare",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"s\u00e9pare\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"s\u00e9pare\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"s\u00e9pare\"."
  },
  "g1_estavam": {
    "pt": {
      "word": "estavam",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"estavam\" na passagem."
    },
    "en": {
      "word": "estavam",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"estavam\" in passage."
    },
    "ja": {
      "word": "estavam",
      "pronunciation": "estavam",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"estavam\" no texto."
    },
    "fr": {
      "word": "estavam",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"estavam\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"estavam\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"estavam\"."
  },
  "g1_debaixo": {
    "pt": {
      "word": "debaixo",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"debaixo\" na passagem."
    },
    "en": {
      "word": "debaixo",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"debaixo\" in passage."
    },
    "ja": {
      "word": "debaixo",
      "pronunciation": "debaixo",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"debaixo\" no texto."
    },
    "fr": {
      "word": "debaixo",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"debaixo\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"debaixo\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"debaixo\"."
  },
  "g1_da": {
    "pt": {
      "word": "da",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"da\" na passagem."
    },
    "en": {
      "word": "da",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"da\" in passage."
    },
    "ja": {
      "word": "da",
      "pronunciation": "da",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"da\" no texto."
    },
    "fr": {
      "word": "da",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"da\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"da\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"da\"."
  },
  "g1_assim": {
    "pt": {
      "word": "assim",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"assim\" na passagem."
    },
    "en": {
      "word": "assim",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"assim\" in passage."
    },
    "ja": {
      "word": "assim",
      "pronunciation": "assim",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"assim\" no texto."
    },
    "fr": {
      "word": "assim",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"assim\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"assim\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"assim\"."
  },
  "g1_so": {
    "pt": {
      "word": "so",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"So\" na passagem."
    },
    "en": {
      "word": "So",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"So\" in passage."
    },
    "ja": {
      "word": "so",
      "pronunciation": "so",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"So\" no texto."
    },
    "fr": {
      "word": "so",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"So\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"So\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"So\"."
  },
  "g1_made": {
    "pt": {
      "word": "made",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"made\" na passagem."
    },
    "en": {
      "word": "made",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"made\" in passage."
    },
    "ja": {
      "word": "made",
      "pronunciation": "made",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"made\" no texto."
    },
    "fr": {
      "word": "made",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"made\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"made\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"made\"."
  },
  "g1_under": {
    "pt": {
      "word": "under",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"under\" na passagem."
    },
    "en": {
      "word": "under",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"under\" in passage."
    },
    "ja": {
      "word": "under",
      "pronunciation": "under",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"under\" no texto."
    },
    "fr": {
      "word": "under",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"under\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"under\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"under\"."
  },
  "g1_above": {
    "pt": {
      "word": "above",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"above\" na passagem."
    },
    "en": {
      "word": "above",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"above\" in passage."
    },
    "ja": {
      "word": "above",
      "pronunciation": "above",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"above\" no texto."
    },
    "fr": {
      "word": "above",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"above\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"above\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"above\"."
  },
  "g1_it": {
    "pt": {
      "word": "it",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"it.\" na passagem."
    },
    "en": {
      "word": "it.",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"it.\" in passage."
    },
    "ja": {
      "word": "it",
      "pronunciation": "it",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"it.\" no texto."
    },
    "fr": {
      "word": "it",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"it.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"it.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"it.\"."
  },
  "g1_\u3064\u304f\u308a": {
    "pt": {
      "word": "\u3064\u304f\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3064\u304f\u308a\" na passagem."
    },
    "en": {
      "word": "\u3064\u304f\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3064\u304f\u308a\" in passage."
    },
    "ja": {
      "word": "\u3064\u304f\u308a",
      "pronunciation": "\u3064\u304f\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3064\u304f\u308a\" no texto."
    },
    "fr": {
      "word": "\u3064\u304f\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3064\u304f\u308a\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3064\u304f\u308a\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3064\u304f\u308a\"."
  },
  "g1_\u4e0b": {
    "pt": {
      "word": "\u4e0b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4e0b\" na passagem."
    },
    "en": {
      "word": "\u4e0b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u4e0b\" in passage."
    },
    "ja": {
      "word": "\u4e0b",
      "pronunciation": "\u4e0b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4e0b\" no texto."
    },
    "fr": {
      "word": "\u4e0b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u4e0b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u4e0b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u4e0b\"."
  },
  "g1_\u306e": {
    "pt": {
      "word": "\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u306e\" na passagem."
    },
    "en": {
      "word": "\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u306e\" in passage."
    },
    "ja": {
      "word": "\u306e",
      "pronunciation": "\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u306e\" no texto."
    },
    "fr": {
      "word": "\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u306e\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u306e\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u306e\"."
  },
  "g1_\u4e0a": {
    "pt": {
      "word": "\u4e0a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4e0a\" na passagem."
    },
    "en": {
      "word": "\u4e0a",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u4e0a\" in passage."
    },
    "ja": {
      "word": "\u4e0a",
      "pronunciation": "\u4e0a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4e0a\" no texto."
    },
    "fr": {
      "word": "\u4e0a",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u4e0a\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u4e0a\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u4e0a\"."
  },
  "g1_\u3068": {
    "pt": {
      "word": "\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3068\" na passagem."
    },
    "en": {
      "word": "\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3068\" in passage."
    },
    "ja": {
      "word": "\u3068",
      "pronunciation": "\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3068\" no texto."
    },
    "fr": {
      "word": "\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3068\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3068\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3068\"."
  },
  "g1_\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f": {
    "pt": {
      "word": "\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f\" na passagem."
    },
    "en": {
      "word": "\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f\" in passage."
    },
    "ja": {
      "word": "\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f",
      "pronunciation": "\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f\" no texto."
    },
    "fr": {
      "word": "\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f\"."
  },
  "g1_fit": {
    "pt": {
      "word": "fit",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fit\" na passagem."
    },
    "en": {
      "word": "fit",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"fit\" in passage."
    },
    "ja": {
      "word": "fit",
      "pronunciation": "fit",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fit\" no texto."
    },
    "fr": {
      "word": "fit",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"fit\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"fit\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"fit\"."
  },
  "g1_qui": {
    "pt": {
      "word": "qui",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"qui\" na passagem."
    },
    "en": {
      "word": "qui",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"qui\" in passage."
    },
    "ja": {
      "word": "qui",
      "pronunciation": "qui",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"qui\" no texto."
    },
    "fr": {
      "word": "qui",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"qui\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"qui\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"qui\"."
  },
  "g1_sont": {
    "pt": {
      "word": "sont",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sont\" na passagem."
    },
    "en": {
      "word": "sont",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"sont\" in passage."
    },
    "ja": {
      "word": "sont",
      "pronunciation": "sont",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sont\" no texto."
    },
    "fr": {
      "word": "sont",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"sont\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"sont\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"sont\"."
  },
  "g1_au-dessous": {
    "pt": {
      "word": "au-dessous",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"au-dessous\" na passagem."
    },
    "en": {
      "word": "au-dessous",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"au-dessous\" in passage."
    },
    "ja": {
      "word": "au-dessous",
      "pronunciation": "au-dessous",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"au-dessous\" no texto."
    },
    "fr": {
      "word": "au-dessous",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"au-dessous\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"au-dessous\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"au-dessous\"."
  },
  "g1_cela": {
    "pt": {
      "word": "cela",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"cela\" na passagem."
    },
    "en": {
      "word": "cela",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"cela\" in passage."
    },
    "ja": {
      "word": "cela",
      "pronunciation": "cela",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"cela\" no texto."
    },
    "fr": {
      "word": "cela",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"cela\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"cela\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"cela\"."
  },
  "g1_segundo": {
    "pt": {
      "word": "segundo.",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"segundo.\" na passagem."
    },
    "en": {
      "word": "segundo",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"segundo.\" in passage."
    },
    "ja": {
      "word": "segundo",
      "pronunciation": "segundo",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"segundo.\" no texto."
    },
    "fr": {
      "word": "segundo",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"segundo.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"segundo.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"segundo.\"."
  },
  "g1_second": {
    "pt": {
      "word": "second",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"second\" na passagem."
    },
    "en": {
      "word": "second",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"second\" in passage."
    },
    "ja": {
      "word": "second",
      "pronunciation": "second",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"second\" no texto."
    },
    "fr": {
      "word": "second",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"second\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"second\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"second\"."
  },
  "g1_ciel": {
    "pt": {
      "word": "ciel",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ciel.\" na passagem."
    },
    "en": {
      "word": "ciel",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"ciel.\" in passage."
    },
    "ja": {
      "word": "ciel",
      "pronunciation": "ciel",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ciel.\" no texto."
    },
    "fr": {
      "word": "ciel.",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"ciel.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"ciel.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"ciel.\"."
  },
  "g1_ajuntem-se": {
    "pt": {
      "word": "Ajuntem-se",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Ajuntem-se\" na passagem."
    },
    "en": {
      "word": "ajuntem-se",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Ajuntem-se\" in passage."
    },
    "ja": {
      "word": "ajuntem-se",
      "pronunciation": "ajuntem-se",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Ajuntem-se\" no texto."
    },
    "fr": {
      "word": "ajuntem-se",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Ajuntem-se\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Ajuntem-se\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Ajuntem-se\"."
  },
  "g1_dos": {
    "pt": {
      "word": "dos",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dos\" na passagem."
    },
    "en": {
      "word": "dos",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"dos\" in passage."
    },
    "ja": {
      "word": "dos",
      "pronunciation": "dos",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dos\" no texto."
    },
    "fr": {
      "word": "dos",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"dos\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"dos\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"dos\"."
  },
  "g1_num": {
    "pt": {
      "word": "num",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"num\" na passagem."
    },
    "en": {
      "word": "num",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"num\" in passage."
    },
    "ja": {
      "word": "num",
      "pronunciation": "num",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"num\" no texto."
    },
    "fr": {
      "word": "num",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"num\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"num\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"num\"."
  },
  "g1_lugar": {
    "pt": {
      "word": "lugar;",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"lugar;\" na passagem."
    },
    "en": {
      "word": "lugar",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"lugar;\" in passage."
    },
    "ja": {
      "word": "lugar",
      "pronunciation": "lugar",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"lugar;\" no texto."
    },
    "fr": {
      "word": "lugar",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"lugar;\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"lugar;\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"lugar;\"."
  },
  "g1_apare\u00e7a": {
    "pt": {
      "word": "apare\u00e7a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"apare\u00e7a\" na passagem."
    },
    "en": {
      "word": "apare\u00e7a",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"apare\u00e7a\" in passage."
    },
    "ja": {
      "word": "apare\u00e7a",
      "pronunciation": "apare\u00e7a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"apare\u00e7a\" no texto."
    },
    "fr": {
      "word": "apare\u00e7a",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"apare\u00e7a\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"apare\u00e7a\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"apare\u00e7a\"."
  },
  "g1_por\u00e7\u00e3o": {
    "pt": {
      "word": "por\u00e7\u00e3o",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"por\u00e7\u00e3o\" na passagem."
    },
    "en": {
      "word": "por\u00e7\u00e3o",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"por\u00e7\u00e3o\" in passage."
    },
    "ja": {
      "word": "por\u00e7\u00e3o",
      "pronunciation": "por\u00e7\u00e3o",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"por\u00e7\u00e3o\" no texto."
    },
    "fr": {
      "word": "por\u00e7\u00e3o",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"por\u00e7\u00e3o\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"por\u00e7\u00e3o\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"por\u00e7\u00e3o\"."
  },
  "g1_seca": {
    "pt": {
      "word": "seca;",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"seca;\" na passagem."
    },
    "en": {
      "word": "seca",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"seca;\" in passage."
    },
    "ja": {
      "word": "seca",
      "pronunciation": "seca",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"seca;\" no texto."
    },
    "fr": {
      "word": "seca",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"seca;\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"seca;\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"seca;\"."
  },
  "g1_gathered": {
    "pt": {
      "word": "gathered",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"gathered\" na passagem."
    },
    "en": {
      "word": "gathered",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"gathered\" in passage."
    },
    "ja": {
      "word": "gathered",
      "pronunciation": "gathered",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"gathered\" no texto."
    },
    "fr": {
      "word": "gathered",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"gathered\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"gathered\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"gathered\"."
  },
  "g1_one": {
    "pt": {
      "word": "one",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"one\" na passagem."
    },
    "en": {
      "word": "one",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"one\" in passage."
    },
    "ja": {
      "word": "one",
      "pronunciation": "one",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"one\" no texto."
    },
    "fr": {
      "word": "one",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"one\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"one\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"one\"."
  },
  "g1_place": {
    "pt": {
      "word": "place",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"place,\" na passagem."
    },
    "en": {
      "word": "place,",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"place,\" in passage."
    },
    "ja": {
      "word": "place",
      "pronunciation": "place",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"place,\" no texto."
    },
    "fr": {
      "word": "place",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"place,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"place,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"place,\"."
  },
  "g1_dry": {
    "pt": {
      "word": "dry",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dry\" na passagem."
    },
    "en": {
      "word": "dry",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"dry\" in passage."
    },
    "ja": {
      "word": "dry",
      "pronunciation": "dry",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dry\" no texto."
    },
    "fr": {
      "word": "dry",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"dry\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"dry\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"dry\"."
  },
  "g1_ground": {
    "pt": {
      "word": "ground",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ground\" na passagem."
    },
    "en": {
      "word": "ground",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"ground\" in passage."
    },
    "ja": {
      "word": "ground",
      "pronunciation": "ground",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ground\" no texto."
    },
    "fr": {
      "word": "ground",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"ground\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"ground\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"ground\"."
  },
  "g1_appear": {
    "pt": {
      "word": "appear",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"appear.\"\" na passagem."
    },
    "en": {
      "word": "appear.\"",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"appear.\"\" in passage."
    },
    "ja": {
      "word": "appear",
      "pronunciation": "appear",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"appear.\"\" no texto."
    },
    "fr": {
      "word": "appear",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"appear.\"\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"appear.\"\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"appear.\"\"."
  },
  "g1_\u304c": {
    "pt": {
      "word": "\u304c",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u304c\" na passagem."
    },
    "en": {
      "word": "\u304c",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u304c\" in passage."
    },
    "ja": {
      "word": "\u304c",
      "pronunciation": "\u304c",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u304c\" no texto."
    },
    "fr": {
      "word": "\u304c",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u304c\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u304c\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u304c\"."
  },
  "g1_\u4e00\u6240\u306b": {
    "pt": {
      "word": "\u4e00\u6240\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4e00\u6240\u306b\" na passagem."
    },
    "en": {
      "word": "\u4e00\u6240\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u4e00\u6240\u306b\" in passage."
    },
    "ja": {
      "word": "\u4e00\u6240\u306b",
      "pronunciation": "\u4e00\u6240\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4e00\u6240\u306b\" no texto."
    },
    "fr": {
      "word": "\u4e00\u6240\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u4e00\u6240\u306b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u4e00\u6240\u306b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u4e00\u6240\u306b\"."
  },
  "g1_\u96c6\u307e\u308a": {
    "pt": {
      "word": "\u96c6\u307e\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u96c6\u307e\u308a\" na passagem."
    },
    "en": {
      "word": "\u96c6\u307e\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u96c6\u307e\u308a\" in passage."
    },
    "ja": {
      "word": "\u96c6\u307e\u308a",
      "pronunciation": "\u96c6\u307e\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u96c6\u307e\u308a\" no texto."
    },
    "fr": {
      "word": "\u96c6\u307e\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u96c6\u307e\u308a\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u96c6\u307e\u308a\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u96c6\u307e\u308a\"."
  },
  "g1_\u304b\u308f\u3044\u305f": {
    "pt": {
      "word": "\u304b\u308f\u3044\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u304b\u308f\u3044\u305f\" na passagem."
    },
    "en": {
      "word": "\u304b\u308f\u3044\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u304b\u308f\u3044\u305f\" in passage."
    },
    "ja": {
      "word": "\u304b\u308f\u3044\u305f",
      "pronunciation": "\u304b\u308f\u3044\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u304b\u308f\u3044\u305f\" no texto."
    },
    "fr": {
      "word": "\u304b\u308f\u3044\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u304b\u308f\u3044\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u304b\u308f\u3044\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u304b\u308f\u3044\u305f\"."
  },
  "g1_\u73fe\u308c\u3088": {
    "pt": {
      "word": "\u73fe\u308c\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u73fe\u308c\u3088\" na passagem."
    },
    "en": {
      "word": "\u73fe\u308c\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u73fe\u308c\u3088\" in passage."
    },
    "ja": {
      "word": "\u73fe\u308c\u3088",
      "pronunciation": "\u73fe\u308c\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u73fe\u308c\u3088\" no texto."
    },
    "fr": {
      "word": "\u73fe\u308c\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u73fe\u308c\u3088\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u73fe\u308c\u3088\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u73fe\u308c\u3088\"."
  },
  "g1_du": {
    "pt": {
      "word": "du",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"du\" na passagem."
    },
    "en": {
      "word": "du",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"du\" in passage."
    },
    "ja": {
      "word": "du",
      "pronunciation": "du",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"du\" no texto."
    },
    "fr": {
      "word": "du",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"du\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"du\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"du\"."
  },
  "g1_rassemblent": {
    "pt": {
      "word": "rassemblent",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"rassemblent\" na passagem."
    },
    "en": {
      "word": "rassemblent",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"rassemblent\" in passage."
    },
    "ja": {
      "word": "rassemblent",
      "pronunciation": "rassemblent",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"rassemblent\" no texto."
    },
    "fr": {
      "word": "rassemblent",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"rassemblent\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"rassemblent\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"rassemblent\"."
  },
  "g1_en": {
    "pt": {
      "word": "en",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"en\" na passagem."
    },
    "en": {
      "word": "en",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"en\" in passage."
    },
    "ja": {
      "word": "en",
      "pronunciation": "en",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"en\" no texto."
    },
    "fr": {
      "word": "en",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"en\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"en\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"en\"."
  },
  "g1_seul": {
    "pt": {
      "word": "seul",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"seul\" na passagem."
    },
    "en": {
      "word": "seul",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"seul\" in passage."
    },
    "ja": {
      "word": "seul",
      "pronunciation": "seul",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"seul\" no texto."
    },
    "fr": {
      "word": "seul",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"seul\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"seul\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"seul\"."
  },
  "g1_lieu": {
    "pt": {
      "word": "lieu",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"lieu,\" na passagem."
    },
    "en": {
      "word": "lieu",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"lieu,\" in passage."
    },
    "ja": {
      "word": "lieu",
      "pronunciation": "lieu",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"lieu,\" no texto."
    },
    "fr": {
      "word": "lieu,",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"lieu,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"lieu,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"lieu,\"."
  },
  "g1_sec": {
    "pt": {
      "word": "sec",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sec\" na passagem."
    },
    "en": {
      "word": "sec",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"sec\" in passage."
    },
    "ja": {
      "word": "sec",
      "pronunciation": "sec",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sec\" no texto."
    },
    "fr": {
      "word": "sec",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"sec\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"sec\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"sec\"."
  },
  "g1_paraisse": {
    "pt": {
      "word": "paraisse",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"paraisse.\" na passagem."
    },
    "en": {
      "word": "paraisse",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"paraisse.\" in passage."
    },
    "ja": {
      "word": "paraisse",
      "pronunciation": "paraisse",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"paraisse.\" no texto."
    },
    "fr": {
      "word": "paraisse.",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"paraisse.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"paraisse.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"paraisse.\"."
  },
  "g1_ao": {
    "pt": {
      "word": "ao",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ao\" na passagem."
    },
    "en": {
      "word": "ao",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"ao\" in passage."
    },
    "ja": {
      "word": "ao",
      "pronunciation": "ao",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ao\" no texto."
    },
    "fr": {
      "word": "ao",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"ao\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"ao\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"ao\"."
  },
  "g1_ajuntamento": {
    "pt": {
      "word": "ajuntamento",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ajuntamento\" na passagem."
    },
    "en": {
      "word": "ajuntamento",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"ajuntamento\" in passage."
    },
    "ja": {
      "word": "ajuntamento",
      "pronunciation": "ajuntamento",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ajuntamento\" no texto."
    },
    "fr": {
      "word": "ajuntamento",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"ajuntamento\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"ajuntamento\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"ajuntamento\"."
  },
  "g1_mares": {
    "pt": {
      "word": "Mares;",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Mares;\" na passagem."
    },
    "en": {
      "word": "mares",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Mares;\" in passage."
    },
    "ja": {
      "word": "mares",
      "pronunciation": "mares",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Mares;\" no texto."
    },
    "fr": {
      "word": "mares",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Mares;\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Mares;\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Mares;\"."
  },
  "g1_land": {
    "pt": {
      "word": "land",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\"land,\"\" na passagem."
    },
    "en": {
      "word": "\"land,\"",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\"land,\"\" in passage."
    },
    "ja": {
      "word": "land",
      "pronunciation": "land",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\"land,\"\" no texto."
    },
    "fr": {
      "word": "land",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\"land,\"\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\"land,\"\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\"land,\"\"."
  },
  "g1_seas": {
    "pt": {
      "word": "seas",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\"seas.\"\" na passagem."
    },
    "en": {
      "word": "\"seas.\"",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\"seas.\"\" in passage."
    },
    "ja": {
      "word": "seas",
      "pronunciation": "seas",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\"seas.\"\" no texto."
    },
    "fr": {
      "word": "seas",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\"seas.\"\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\"seas.\"\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\"seas.\"\"."
  },
  "g1_\u9678\u3068": {
    "pt": {
      "word": "\u9678\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u9678\u3068\" na passagem."
    },
    "en": {
      "word": "\u9678\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u9678\u3068\" in passage."
    },
    "ja": {
      "word": "\u9678\u3068",
      "pronunciation": "\u9678\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u9678\u3068\" no texto."
    },
    "fr": {
      "word": "\u9678\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u9678\u3068\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u9678\u3068\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u9678\u3068\"."
  },
  "g1_\u96c6\u307e\u3063\u305f": {
    "pt": {
      "word": "\u96c6\u307e\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u96c6\u307e\u3063\u305f\" na passagem."
    },
    "en": {
      "word": "\u96c6\u307e\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u96c6\u307e\u3063\u305f\" in passage."
    },
    "ja": {
      "word": "\u96c6\u307e\u3063\u305f",
      "pronunciation": "\u96c6\u307e\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u96c6\u307e\u3063\u305f\" no texto."
    },
    "fr": {
      "word": "\u96c6\u307e\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u96c6\u307e\u3063\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u96c6\u307e\u3063\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u96c6\u307e\u3063\u305f\"."
  },
  "g1_\u6240\u3092": {
    "pt": {
      "word": "\u6240\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u6240\u3092\" na passagem."
    },
    "en": {
      "word": "\u6240\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u6240\u3092\" in passage."
    },
    "ja": {
      "word": "\u6240\u3092",
      "pronunciation": "\u6240\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u6240\u3092\" no texto."
    },
    "fr": {
      "word": "\u6240\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u6240\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u6240\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u6240\u3092\"."
  },
  "g1_\u6d77\u3068": {
    "pt": {
      "word": "\u6d77\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u6d77\u3068\" na passagem."
    },
    "en": {
      "word": "\u6d77\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u6d77\u3068\" in passage."
    },
    "ja": {
      "word": "\u6d77\u3068",
      "pronunciation": "\u6d77\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u6d77\u3068\" no texto."
    },
    "fr": {
      "word": "\u6d77\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u6d77\u3068\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u6d77\u3068\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u6d77\u3068\"."
  },
  "g1_\u305d\u308c\u3092": {
    "pt": {
      "word": "\u305d\u308c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305d\u308c\u3092\" na passagem."
    },
    "en": {
      "word": "\u305d\u308c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u305d\u308c\u3092\" in passage."
    },
    "ja": {
      "word": "\u305d\u308c\u3092",
      "pronunciation": "\u305d\u308c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305d\u308c\u3092\" no texto."
    },
    "fr": {
      "word": "\u305d\u308c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u305d\u308c\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u305d\u308c\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u305d\u308c\u3092\"."
  },
  "g1_amas": {
    "pt": {
      "word": "amas",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"l'amas\" na passagem."
    },
    "en": {
      "word": "amas",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"l'amas\" in passage."
    },
    "ja": {
      "word": "amas",
      "pronunciation": "amas",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"l'amas\" no texto."
    },
    "fr": {
      "word": "l'amas",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"l'amas\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"l'amas\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"l'amas\"."
  },
  "g1_mers": {
    "pt": {
      "word": "mers",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"mers.\" na passagem."
    },
    "en": {
      "word": "mers",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"mers.\" in passage."
    },
    "ja": {
      "word": "mers",
      "pronunciation": "mers",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"mers.\" no texto."
    },
    "fr": {
      "word": "mers.",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"mers.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"mers.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"mers.\"."
  },
  "g1_produza": {
    "pt": {
      "word": "Produza",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Produza\" na passagem."
    },
    "en": {
      "word": "produza",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Produza\" in passage."
    },
    "ja": {
      "word": "produza",
      "pronunciation": "produza",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Produza\" no texto."
    },
    "fr": {
      "word": "produza",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Produza\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Produza\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Produza\"."
  },
  "g1_erva": {
    "pt": {
      "word": "erva",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"erva\" na passagem."
    },
    "en": {
      "word": "erva",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"erva\" in passage."
    },
    "ja": {
      "word": "erva",
      "pronunciation": "erva",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"erva\" no texto."
    },
    "fr": {
      "word": "erva",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"erva\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"erva\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"erva\"."
  },
  "g1_verde": {
    "pt": {
      "word": "verde,",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"verde,\" na passagem."
    },
    "en": {
      "word": "verde",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"verde,\" in passage."
    },
    "ja": {
      "word": "verde",
      "pronunciation": "verde",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"verde,\" no texto."
    },
    "fr": {
      "word": "verde",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"verde,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"verde,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"verde,\"."
  },
  "g1_d\u00ea": {
    "pt": {
      "word": "d\u00ea",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"d\u00ea\" na passagem."
    },
    "en": {
      "word": "d\u00ea",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"d\u00ea\" in passage."
    },
    "ja": {
      "word": "d\u00ea",
      "pronunciation": "d\u00ea",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"d\u00ea\" no texto."
    },
    "fr": {
      "word": "d\u00ea",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"d\u00ea\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"d\u00ea\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"d\u00ea\"."
  },
  "g1_semente": {
    "pt": {
      "word": "semente,",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"semente,\" na passagem."
    },
    "en": {
      "word": "semente",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"semente,\" in passage."
    },
    "ja": {
      "word": "semente",
      "pronunciation": "semente",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"semente,\" no texto."
    },
    "fr": {
      "word": "semente",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"semente,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"semente,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"semente,\"."
  },
  "g1_frut\u00edfera": {
    "pt": {
      "word": "frut\u00edfera",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"frut\u00edfera\" na passagem."
    },
    "en": {
      "word": "frut\u00edfera",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"frut\u00edfera\" in passage."
    },
    "ja": {
      "word": "frut\u00edfera",
      "pronunciation": "frut\u00edfera",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"frut\u00edfera\" no texto."
    },
    "fr": {
      "word": "frut\u00edfera",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"frut\u00edfera\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"frut\u00edfera\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"frut\u00edfera\"."
  },
  "g1_fruto": {
    "pt": {
      "word": "fruto",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fruto\" na passagem."
    },
    "en": {
      "word": "fruto",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"fruto\" in passage."
    },
    "ja": {
      "word": "fruto",
      "pronunciation": "fruto",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fruto\" no texto."
    },
    "fr": {
      "word": "fruto",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"fruto\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"fruto\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"fruto\"."
  },
  "g1_sua": {
    "pt": {
      "word": "sua",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sua\" na passagem."
    },
    "en": {
      "word": "sua",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"sua\" in passage."
    },
    "ja": {
      "word": "sua",
      "pronunciation": "sua",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sua\" no texto."
    },
    "fr": {
      "word": "sua",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"sua\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"sua\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"sua\"."
  },
  "g1_esp\u00e9cie": {
    "pt": {
      "word": "esp\u00e9cie,",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"esp\u00e9cie,\" na passagem."
    },
    "en": {
      "word": "esp\u00e9cie",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"esp\u00e9cie,\" in passage."
    },
    "ja": {
      "word": "esp\u00e9cie",
      "pronunciation": "esp\u00e9cie",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"esp\u00e9cie,\" no texto."
    },
    "fr": {
      "word": "esp\u00e9cie",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"esp\u00e9cie,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"esp\u00e9cie,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"esp\u00e9cie,\"."
  },
  "g1_cuja": {
    "pt": {
      "word": "cuja",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"cuja\" na passagem."
    },
    "en": {
      "word": "cuja",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"cuja\" in passage."
    },
    "ja": {
      "word": "cuja",
      "pronunciation": "cuja",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"cuja\" no texto."
    },
    "fr": {
      "word": "cuja",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"cuja\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"cuja\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"cuja\"."
  },
  "g1_esteja": {
    "pt": {
      "word": "esteja",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"esteja\" na passagem."
    },
    "en": {
      "word": "esteja",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"esteja\" in passage."
    },
    "ja": {
      "word": "esteja",
      "pronunciation": "esteja",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"esteja\" no texto."
    },
    "fr": {
      "word": "esteja",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"esteja\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"esteja\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"esteja\"."
  },
  "g1_nela": {
    "pt": {
      "word": "nela",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"nela\" na passagem."
    },
    "en": {
      "word": "nela",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"nela\" in passage."
    },
    "ja": {
      "word": "nela",
      "pronunciation": "nela",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"nela\" no texto."
    },
    "fr": {
      "word": "nela",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"nela\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"nela\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"nela\"."
  },
  "g1_then": {
    "pt": {
      "word": "then",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Then\" na passagem."
    },
    "en": {
      "word": "Then",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Then\" in passage."
    },
    "ja": {
      "word": "then",
      "pronunciation": "then",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Then\" no texto."
    },
    "fr": {
      "word": "then",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Then\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Then\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Then\"."
  },
  "g1_produce": {
    "pt": {
      "word": "produce",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produce\" na passagem."
    },
    "en": {
      "word": "produce",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"produce\" in passage."
    },
    "ja": {
      "word": "produce",
      "pronunciation": "produce",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produce\" no texto."
    },
    "fr": {
      "word": "produce",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"produce\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"produce\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"produce\"."
  },
  "g1_seed-bearing": {
    "pt": {
      "word": "seed-bearing",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"seed-bearing\" na passagem."
    },
    "en": {
      "word": "seed-bearing",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"seed-bearing\" in passage."
    },
    "ja": {
      "word": "seed-bearing",
      "pronunciation": "seed-bearing",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"seed-bearing\" no texto."
    },
    "fr": {
      "word": "seed-bearing",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"seed-bearing\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"seed-bearing\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"seed-bearing\"."
  },
  "g1_on": {
    "pt": {
      "word": "on",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"on\" na passagem."
    },
    "en": {
      "word": "on",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"on\" in passage."
    },
    "ja": {
      "word": "on",
      "pronunciation": "on",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"on\" no texto."
    },
    "fr": {
      "word": "on",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"on\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"on\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"on\"."
  },
  "g1_bear": {
    "pt": {
      "word": "bear",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"bear\" na passagem."
    },
    "en": {
      "word": "bear",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"bear\" in passage."
    },
    "ja": {
      "word": "bear",
      "pronunciation": "bear",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"bear\" no texto."
    },
    "fr": {
      "word": "bear",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"bear\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"bear\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"bear\"."
  },
  "g1_fruit": {
    "pt": {
      "word": "fruit",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fruit\" na passagem."
    },
    "en": {
      "word": "fruit",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"fruit\" in passage."
    },
    "ja": {
      "word": "fruit",
      "pronunciation": "fruit",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fruit\" no texto."
    },
    "fr": {
      "word": "fruit",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"fruit\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"fruit\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"fruit\"."
  },
  "g1_with": {
    "pt": {
      "word": "with",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"with\" na passagem."
    },
    "en": {
      "word": "with",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"with\" in passage."
    },
    "ja": {
      "word": "with",
      "pronunciation": "with",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"with\" no texto."
    },
    "fr": {
      "word": "with",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"with\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"with\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"with\"."
  },
  "g1_seed": {
    "pt": {
      "word": "seed",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"seed\" na passagem."
    },
    "en": {
      "word": "seed",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"seed\" in passage."
    },
    "ja": {
      "word": "seed",
      "pronunciation": "seed",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"seed\" no texto."
    },
    "fr": {
      "word": "seed",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"seed\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"seed\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"seed\"."
  },
  "g1_according": {
    "pt": {
      "word": "according",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"according\" na passagem."
    },
    "en": {
      "word": "according",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"according\" in passage."
    },
    "ja": {
      "word": "according",
      "pronunciation": "according",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"according\" no texto."
    },
    "fr": {
      "word": "according",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"according\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"according\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"according\"."
  },
  "g1_their": {
    "pt": {
      "word": "their",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"their\" na passagem."
    },
    "en": {
      "word": "their",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"their\" in passage."
    },
    "ja": {
      "word": "their",
      "pronunciation": "their",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"their\" no texto."
    },
    "fr": {
      "word": "their",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"their\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"their\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"their\"."
  },
  "g1_various": {
    "pt": {
      "word": "various",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"various\" na passagem."
    },
    "en": {
      "word": "various",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"various\" in passage."
    },
    "ja": {
      "word": "various",
      "pronunciation": "various",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"various\" no texto."
    },
    "fr": {
      "word": "various",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"various\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"various\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"various\"."
  },
  "g1_kinds": {
    "pt": {
      "word": "kinds",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"kinds.\"\" na passagem."
    },
    "en": {
      "word": "kinds.\"",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"kinds.\"\" in passage."
    },
    "ja": {
      "word": "kinds",
      "pronunciation": "kinds",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"kinds.\"\" no texto."
    },
    "fr": {
      "word": "kinds",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"kinds.\"\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"kinds.\"\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"kinds.\"\"."
  },
  "g1_\u7a2e\u3092": {
    "pt": {
      "word": "\u7a2e\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7a2e\u3092\" na passagem."
    },
    "en": {
      "word": "\u7a2e\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7a2e\u3092\" in passage."
    },
    "ja": {
      "word": "\u7a2e\u3092",
      "pronunciation": "\u7a2e\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7a2e\u3092\" no texto."
    },
    "fr": {
      "word": "\u7a2e\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7a2e\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7a2e\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7a2e\u3092\"."
  },
  "g1_\u751f\u3058\u308b": {
    "pt": {
      "word": "\u751f\u3058\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u751f\u3058\u308b\" na passagem."
    },
    "en": {
      "word": "\u751f\u3058\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u751f\u3058\u308b\" in passage."
    },
    "ja": {
      "word": "\u751f\u3058\u308b",
      "pronunciation": "\u751f\u3058\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u751f\u3058\u308b\" no texto."
    },
    "fr": {
      "word": "\u751f\u3058\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u751f\u3058\u308b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u751f\u3058\u308b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u751f\u3058\u308b\"."
  },
  "g1_\u7a2e\u306e\u3042\u308b": {
    "pt": {
      "word": "\u7a2e\u306e\u3042\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7a2e\u306e\u3042\u308b\" na passagem."
    },
    "en": {
      "word": "\u7a2e\u306e\u3042\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7a2e\u306e\u3042\u308b\" in passage."
    },
    "ja": {
      "word": "\u7a2e\u306e\u3042\u308b",
      "pronunciation": "\u7a2e\u306e\u3042\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7a2e\u306e\u3042\u308b\" no texto."
    },
    "fr": {
      "word": "\u7a2e\u306e\u3042\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7a2e\u306e\u3042\u308b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7a2e\u306e\u3042\u308b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7a2e\u306e\u3042\u308b\"."
  },
  "g1_\u5b9f\u3092\u7d50\u3076": {
    "pt": {
      "word": "\u5b9f\u3092\u7d50\u3076",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5b9f\u3092\u7d50\u3076\" na passagem."
    },
    "en": {
      "word": "\u5b9f\u3092\u7d50\u3076",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5b9f\u3092\u7d50\u3076\" in passage."
    },
    "ja": {
      "word": "\u5b9f\u3092\u7d50\u3076",
      "pronunciation": "\u5b9f\u3092\u7d50\u3076",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5b9f\u3092\u7d50\u3076\" no texto."
    },
    "fr": {
      "word": "\u5b9f\u3092\u7d50\u3076",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5b9f\u3092\u7d50\u3076\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5b9f\u3092\u7d50\u3076\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5b9f\u3092\u7d50\u3076\"."
  },
  "g1_\u305d\u308c\u305e\u308c\u306e": {
    "pt": {
      "word": "\u305d\u308c\u305e\u308c\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305d\u308c\u305e\u308c\u306e\" na passagem."
    },
    "en": {
      "word": "\u305d\u308c\u305e\u308c\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u305d\u308c\u305e\u308c\u306e\" in passage."
    },
    "ja": {
      "word": "\u305d\u308c\u305e\u308c\u306e",
      "pronunciation": "\u305d\u308c\u305e\u308c\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305d\u308c\u305e\u308c\u306e\" no texto."
    },
    "fr": {
      "word": "\u305d\u308c\u305e\u308c\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u305d\u308c\u305e\u308c\u306e\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u305d\u308c\u305e\u308c\u306e\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u305d\u308c\u305e\u308c\u306e\"."
  },
  "g1_\u7a2e": {
    "pt": {
      "word": "\u7a2e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7a2e\" na passagem."
    },
    "en": {
      "word": "\u7a2e",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7a2e\" in passage."
    },
    "ja": {
      "word": "\u7a2e",
      "pronunciation": "\u7a2e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7a2e\" no texto."
    },
    "fr": {
      "word": "\u7a2e",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7a2e\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7a2e\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7a2e\"."
  },
  "g1_\u985e\u306b\u3057\u305f\u304c\u3063\u3066": {
    "pt": {
      "word": "\u985e\u306b\u3057\u305f\u304c\u3063\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u985e\u306b\u3057\u305f\u304c\u3063\u3066\" na passagem."
    },
    "en": {
      "word": "\u985e\u306b\u3057\u305f\u304c\u3063\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u985e\u306b\u3057\u305f\u304c\u3063\u3066\" in passage."
    },
    "ja": {
      "word": "\u985e\u306b\u3057\u305f\u304c\u3063\u3066",
      "pronunciation": "\u985e\u306b\u3057\u305f\u304c\u3063\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u985e\u306b\u3057\u305f\u304c\u3063\u3066\" no texto."
    },
    "fr": {
      "word": "\u985e\u306b\u3057\u305f\u304c\u3063\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u985e\u306b\u3057\u305f\u304c\u3063\u3066\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u985e\u306b\u3057\u305f\u304c\u3063\u3066\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u985e\u306b\u3057\u305f\u304c\u3063\u3066\"."
  },
  "g1_\u751f\u305c\u3088": {
    "pt": {
      "word": "\u751f\u305c\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u751f\u305c\u3088\" na passagem."
    },
    "en": {
      "word": "\u751f\u305c\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u751f\u305c\u3088\" in passage."
    },
    "ja": {
      "word": "\u751f\u305c\u3088",
      "pronunciation": "\u751f\u305c\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u751f\u305c\u3088\" no texto."
    },
    "fr": {
      "word": "\u751f\u305c\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u751f\u305c\u3088\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u751f\u305c\u3088\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u751f\u305c\u3088\"."
  },
  "g1_puis": {
    "pt": {
      "word": "puis",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Puis\" na passagem."
    },
    "en": {
      "word": "puis",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Puis\" in passage."
    },
    "ja": {
      "word": "puis",
      "pronunciation": "puis",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Puis\" no texto."
    },
    "fr": {
      "word": "Puis",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Puis\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Puis\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Puis\"."
  },
  "g1_produise": {
    "pt": {
      "word": "produise",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produise\" na passagem."
    },
    "en": {
      "word": "produise",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"produise\" in passage."
    },
    "ja": {
      "word": "produise",
      "pronunciation": "produise",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produise\" no texto."
    },
    "fr": {
      "word": "produise",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"produise\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"produise\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"produise\"."
  },
  "g1_verdure": {
    "pt": {
      "word": "verdure",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"verdure,\" na passagem."
    },
    "en": {
      "word": "verdure",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"verdure,\" in passage."
    },
    "ja": {
      "word": "verdure",
      "pronunciation": "verdure",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"verdure,\" no texto."
    },
    "fr": {
      "word": "verdure,",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"verdure,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"verdure,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"verdure,\"."
  },
  "g1_herbe": {
    "pt": {
      "word": "herbe",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"l'herbe\" na passagem."
    },
    "en": {
      "word": "herbe",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"l'herbe\" in passage."
    },
    "ja": {
      "word": "herbe",
      "pronunciation": "herbe",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"l'herbe\" no texto."
    },
    "fr": {
      "word": "l'herbe",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"l'herbe\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"l'herbe\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"l'herbe\"."
  },
  "g1_portant": {
    "pt": {
      "word": "portant",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"portant\" na passagem."
    },
    "en": {
      "word": "portant",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"portant\" in passage."
    },
    "ja": {
      "word": "portant",
      "pronunciation": "portant",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"portant\" no texto."
    },
    "fr": {
      "word": "portant",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"portant\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"portant\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"portant\"."
  },
  "g1_semence": {
    "pt": {
      "word": "semence",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"semence,\" na passagem."
    },
    "en": {
      "word": "semence",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"semence,\" in passage."
    },
    "ja": {
      "word": "semence",
      "pronunciation": "semence",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"semence,\" no texto."
    },
    "fr": {
      "word": "semence,",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"semence,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"semence,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"semence,\"."
  },
  "g1_fruitiers": {
    "pt": {
      "word": "fruitiers",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fruitiers\" na passagem."
    },
    "en": {
      "word": "fruitiers",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"fruitiers\" in passage."
    },
    "ja": {
      "word": "fruitiers",
      "pronunciation": "fruitiers",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fruitiers\" no texto."
    },
    "fr": {
      "word": "fruitiers",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"fruitiers\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"fruitiers\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"fruitiers\"."
  },
  "g1_donnant": {
    "pt": {
      "word": "donnant",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"donnant\" na passagem."
    },
    "en": {
      "word": "donnant",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"donnant\" in passage."
    },
    "ja": {
      "word": "donnant",
      "pronunciation": "donnant",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"donnant\" no texto."
    },
    "fr": {
      "word": "donnant",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"donnant\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"donnant\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"donnant\"."
  },
  "g1_selon": {
    "pt": {
      "word": "selon",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"selon\" na passagem."
    },
    "en": {
      "word": "selon",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"selon\" in passage."
    },
    "ja": {
      "word": "selon",
      "pronunciation": "selon",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"selon\" no texto."
    },
    "fr": {
      "word": "selon",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"selon\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"selon\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"selon\"."
  },
  "g1_leur": {
    "pt": {
      "word": "leur",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"leur\" na passagem."
    },
    "en": {
      "word": "leur",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"leur\" in passage."
    },
    "ja": {
      "word": "leur",
      "pronunciation": "leur",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"leur\" no texto."
    },
    "fr": {
      "word": "leur",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"leur\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"leur\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"leur\"."
  },
  "g1_esp\u00e8ce": {
    "pt": {
      "word": "esp\u00e8ce",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"esp\u00e8ce\" na passagem."
    },
    "en": {
      "word": "esp\u00e8ce",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"esp\u00e8ce\" in passage."
    },
    "ja": {
      "word": "esp\u00e8ce",
      "pronunciation": "esp\u00e8ce",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"esp\u00e8ce\" no texto."
    },
    "fr": {
      "word": "esp\u00e8ce",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"esp\u00e8ce\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"esp\u00e8ce\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"esp\u00e8ce\"."
  },
  "g1_ayant": {
    "pt": {
      "word": "ayant",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ayant\" na passagem."
    },
    "en": {
      "word": "ayant",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"ayant\" in passage."
    },
    "ja": {
      "word": "ayant",
      "pronunciation": "ayant",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ayant\" no texto."
    },
    "fr": {
      "word": "ayant",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"ayant\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"ayant\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"ayant\"."
  },
  "g1_eux": {
    "pt": {
      "word": "eux",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"eux\" na passagem."
    },
    "en": {
      "word": "eux",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"eux\" in passage."
    },
    "ja": {
      "word": "eux",
      "pronunciation": "eux",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"eux\" no texto."
    },
    "fr": {
      "word": "eux",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"eux\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"eux\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"eux\"."
  },
  "g1_sur": {
    "pt": {
      "word": "sur",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sur\" na passagem."
    },
    "en": {
      "word": "sur",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"sur\" in passage."
    },
    "ja": {
      "word": "sur",
      "pronunciation": "sur",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sur\" no texto."
    },
    "fr": {
      "word": "sur",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"sur\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"sur\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"sur\"."
  },
  "g1_produziu": {
    "pt": {
      "word": "produziu",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produziu\" na passagem."
    },
    "en": {
      "word": "produziu",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"produziu\" in passage."
    },
    "ja": {
      "word": "produziu",
      "pronunciation": "produziu",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produziu\" no texto."
    },
    "fr": {
      "word": "produziu",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"produziu\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"produziu\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"produziu\"."
  },
  "g1_dando": {
    "pt": {
      "word": "dando",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dando\" na passagem."
    },
    "en": {
      "word": "dando",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"dando\" in passage."
    },
    "ja": {
      "word": "dando",
      "pronunciation": "dando",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dando\" no texto."
    },
    "fr": {
      "word": "dando",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"dando\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"dando\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"dando\"."
  },
  "g1_conforme": {
    "pt": {
      "word": "conforme",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"conforme\" na passagem."
    },
    "en": {
      "word": "conforme",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"conforme\" in passage."
    },
    "ja": {
      "word": "conforme",
      "pronunciation": "conforme",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"conforme\" no texto."
    },
    "fr": {
      "word": "conforme",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"conforme\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"conforme\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"conforme\"."
  },
  "g1_estava": {
    "pt": {
      "word": "estava",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"estava\" na passagem."
    },
    "en": {
      "word": "estava",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"estava\" in passage."
    },
    "ja": {
      "word": "estava",
      "pronunciation": "estava",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"estava\" no texto."
    },
    "fr": {
      "word": "estava",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"estava\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"estava\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"estava\"."
  },
  "g1_produced": {
    "pt": {
      "word": "produced",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produced\" na passagem."
    },
    "en": {
      "word": "produced",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"produced\" in passage."
    },
    "ja": {
      "word": "produced",
      "pronunciation": "produced",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produced\" no texto."
    },
    "fr": {
      "word": "produced",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"produced\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"produced\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"produced\"."
  },
  "g1_bearing": {
    "pt": {
      "word": "bearing",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"bearing\" na passagem."
    },
    "en": {
      "word": "bearing",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"bearing\" in passage."
    },
    "ja": {
      "word": "bearing",
      "pronunciation": "bearing",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"bearing\" no texto."
    },
    "fr": {
      "word": "bearing",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"bearing\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"bearing\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"bearing\"."
  },
  "g1_\u3059\u306a\u308f\u3061": {
    "pt": {
      "word": "\u3059\u306a\u308f\u3061",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3059\u306a\u308f\u3061\" na passagem."
    },
    "en": {
      "word": "\u3059\u306a\u308f\u3061",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3059\u306a\u308f\u3061\" in passage."
    },
    "ja": {
      "word": "\u3059\u306a\u308f\u3061",
      "pronunciation": "\u3059\u306a\u308f\u3061",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3059\u306a\u308f\u3061\" no texto."
    },
    "fr": {
      "word": "\u3059\u306a\u308f\u3061",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3059\u306a\u308f\u3061\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3059\u306a\u308f\u3061\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3059\u306a\u308f\u3061\"."
  },
  "g1_\u307e\u305f": {
    "pt": {
      "word": "\u307e\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u307e\u305f\" na passagem."
    },
    "en": {
      "word": "\u307e\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u307e\u305f\" in passage."
    },
    "ja": {
      "word": "\u307e\u305f",
      "pronunciation": "\u307e\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u307e\u305f\" no texto."
    },
    "fr": {
      "word": "\u307e\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u307e\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u307e\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u307e\u305f\"."
  },
  "g1_\u751f\u3058\u3055\u305b\u305f": {
    "pt": {
      "word": "\u751f\u3058\u3055\u305b\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u751f\u3058\u3055\u305b\u305f\" na passagem."
    },
    "en": {
      "word": "\u751f\u3058\u3055\u305b\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u751f\u3058\u3055\u305b\u305f\" in passage."
    },
    "ja": {
      "word": "\u751f\u3058\u3055\u305b\u305f",
      "pronunciation": "\u751f\u3058\u3055\u305b\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u751f\u3058\u3055\u305b\u305f\" no texto."
    },
    "fr": {
      "word": "\u751f\u3058\u3055\u305b\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u751f\u3058\u3055\u305b\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u751f\u3058\u3055\u305b\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u751f\u3058\u3055\u305b\u305f\"."
  },
  "g1_produisit": {
    "pt": {
      "word": "produisit",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produisit\" na passagem."
    },
    "en": {
      "word": "produisit",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"produisit\" in passage."
    },
    "ja": {
      "word": "produisit",
      "pronunciation": "produisit",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produisit\" no texto."
    },
    "fr": {
      "word": "produisit",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"produisit\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"produisit\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"produisit\"."
  },
  "g1_son": {
    "pt": {
      "word": "son",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"son\" na passagem."
    },
    "en": {
      "word": "son",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"son\" in passage."
    },
    "ja": {
      "word": "son",
      "pronunciation": "son",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"son\" no texto."
    },
    "fr": {
      "word": "son",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"son\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"son\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"son\"."
  },
  "g1_terceiro": {
    "pt": {
      "word": "terceiro.",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"terceiro.\" na passagem."
    },
    "en": {
      "word": "terceiro",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"terceiro.\" in passage."
    },
    "ja": {
      "word": "terceiro",
      "pronunciation": "terceiro",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"terceiro.\" no texto."
    },
    "fr": {
      "word": "terceiro",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"terceiro.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"terceiro.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"terceiro.\"."
  },
  "g1_third": {
    "pt": {
      "word": "third",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"third\" na passagem."
    },
    "en": {
      "word": "third",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"third\" in passage."
    },
    "ja": {
      "word": "third",
      "pronunciation": "third",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"third\" no texto."
    },
    "fr": {
      "word": "third",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"third\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"third\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"third\"."
  },
  "g1_troisi\u00e8me": {
    "pt": {
      "word": "troisi\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"troisi\u00e8me\" na passagem."
    },
    "en": {
      "word": "troisi\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"troisi\u00e8me\" in passage."
    },
    "ja": {
      "word": "troisi\u00e8me",
      "pronunciation": "troisi\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"troisi\u00e8me\" no texto."
    },
    "fr": {
      "word": "troisi\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"troisi\u00e8me\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"troisi\u00e8me\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"troisi\u00e8me\"."
  },
  "g1_na": {
    "pt": {
      "word": "na",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"na\" na passagem."
    },
    "en": {
      "word": "na",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"na\" in passage."
    },
    "ja": {
      "word": "na",
      "pronunciation": "na",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"na\" no texto."
    },
    "fr": {
      "word": "na",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"na\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"na\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"na\"."
  },
  "g1_para": {
    "pt": {
      "word": "para",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"para\" na passagem."
    },
    "en": {
      "word": "para",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"para\" in passage."
    },
    "ja": {
      "word": "para",
      "pronunciation": "para",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"para\" no texto."
    },
    "fr": {
      "word": "para",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"para\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"para\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"para\"."
  },
  "g1_haver": {
    "pt": {
      "word": "haver",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"haver\" na passagem."
    },
    "en": {
      "word": "haver",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"haver\" in passage."
    },
    "ja": {
      "word": "haver",
      "pronunciation": "haver",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"haver\" no texto."
    },
    "fr": {
      "word": "haver",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"haver\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"haver\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"haver\"."
  },
  "g1_sejam": {
    "pt": {
      "word": "sejam",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sejam\" na passagem."
    },
    "en": {
      "word": "sejam",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"sejam\" in passage."
    },
    "ja": {
      "word": "sejam",
      "pronunciation": "sejam",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sejam\" no texto."
    },
    "fr": {
      "word": "sejam",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"sejam\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"sejam\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"sejam\"."
  },
  "g1_eles": {
    "pt": {
      "word": "eles",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"eles\" na passagem."
    },
    "en": {
      "word": "eles",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"eles\" in passage."
    },
    "ja": {
      "word": "eles",
      "pronunciation": "eles",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"eles\" no texto."
    },
    "fr": {
      "word": "eles",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"eles\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"eles\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"eles\"."
  },
  "g1_sinais": {
    "pt": {
      "word": "sinais",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sinais\" na passagem."
    },
    "en": {
      "word": "sinais",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"sinais\" in passage."
    },
    "ja": {
      "word": "sinais",
      "pronunciation": "sinais",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sinais\" no texto."
    },
    "fr": {
      "word": "sinais",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"sinais\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"sinais\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"sinais\"."
  },
  "g1_tempos": {
    "pt": {
      "word": "tempos",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"tempos\" na passagem."
    },
    "en": {
      "word": "tempos",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"tempos\" in passage."
    },
    "ja": {
      "word": "tempos",
      "pronunciation": "tempos",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"tempos\" no texto."
    },
    "fr": {
      "word": "tempos",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"tempos\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"tempos\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"tempos\"."
  },
  "g1_determinados": {
    "pt": {
      "word": "determinados",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"determinados\" na passagem."
    },
    "en": {
      "word": "determinados",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"determinados\" in passage."
    },
    "ja": {
      "word": "determinados",
      "pronunciation": "determinados",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"determinados\" no texto."
    },
    "fr": {
      "word": "determinados",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"determinados\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"determinados\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"determinados\"."
  },
  "g1_dias": {
    "pt": {
      "word": "dias",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dias\" na passagem."
    },
    "en": {
      "word": "dias",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"dias\" in passage."
    },
    "ja": {
      "word": "dias",
      "pronunciation": "dias",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dias\" no texto."
    },
    "fr": {
      "word": "dias",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"dias\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"dias\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"dias\"."
  },
  "g1_anos": {
    "pt": {
      "word": "anos.",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"anos.\" na passagem."
    },
    "en": {
      "word": "anos",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"anos.\" in passage."
    },
    "ja": {
      "word": "anos",
      "pronunciation": "anos",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"anos.\" no texto."
    },
    "fr": {
      "word": "anos",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"anos.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"anos.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"anos.\"."
  },
  "g1_them": {
    "pt": {
      "word": "them",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"them\" na passagem."
    },
    "en": {
      "word": "them",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"them\" in passage."
    },
    "ja": {
      "word": "them",
      "pronunciation": "them",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"them\" no texto."
    },
    "fr": {
      "word": "them",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"them\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"them\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"them\"."
  },
  "g1_serve": {
    "pt": {
      "word": "serve",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"serve\" na passagem."
    },
    "en": {
      "word": "serve",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"serve\" in passage."
    },
    "ja": {
      "word": "serve",
      "pronunciation": "serve",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"serve\" no texto."
    },
    "fr": {
      "word": "serve",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"serve\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"serve\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"serve\"."
  },
  "g1_signs": {
    "pt": {
      "word": "signs",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"signs\" na passagem."
    },
    "en": {
      "word": "signs",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"signs\" in passage."
    },
    "ja": {
      "word": "signs",
      "pronunciation": "signs",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"signs\" no texto."
    },
    "fr": {
      "word": "signs",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"signs\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"signs\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"signs\"."
  },
  "g1_mark": {
    "pt": {
      "word": "mark",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"mark\" na passagem."
    },
    "en": {
      "word": "mark",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"mark\" in passage."
    },
    "ja": {
      "word": "mark",
      "pronunciation": "mark",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"mark\" no texto."
    },
    "fr": {
      "word": "mark",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"mark\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"mark\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"mark\"."
  },
  "g1_sacred": {
    "pt": {
      "word": "sacred",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sacred\" na passagem."
    },
    "en": {
      "word": "sacred",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"sacred\" in passage."
    },
    "ja": {
      "word": "sacred",
      "pronunciation": "sacred",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sacred\" no texto."
    },
    "fr": {
      "word": "sacred",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"sacred\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"sacred\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"sacred\"."
  },
  "g1_times": {
    "pt": {
      "word": "times",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"times,\" na passagem."
    },
    "en": {
      "word": "times,",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"times,\" in passage."
    },
    "ja": {
      "word": "times",
      "pronunciation": "times",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"times,\" no texto."
    },
    "fr": {
      "word": "times",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"times,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"times,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"times,\"."
  },
  "g1_days": {
    "pt": {
      "word": "days",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"days\" na passagem."
    },
    "en": {
      "word": "days",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"days\" in passage."
    },
    "ja": {
      "word": "days",
      "pronunciation": "days",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"days\" no texto."
    },
    "fr": {
      "word": "days",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"days\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"days\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"days\"."
  },
  "g1_years": {
    "pt": {
      "word": "years",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"years,\"\" na passagem."
    },
    "en": {
      "word": "years,\"",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"years,\"\" in passage."
    },
    "ja": {
      "word": "years",
      "pronunciation": "years",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"years,\"\" no texto."
    },
    "fr": {
      "word": "years",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"years,\"\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"years,\"\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"years,\"\"."
  },
  "g1_\u5927\u7a7a\u306b": {
    "pt": {
      "word": "\u5927\u7a7a\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5927\u7a7a\u306b\" na passagem."
    },
    "en": {
      "word": "\u5927\u7a7a\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5927\u7a7a\u306b\" in passage."
    },
    "ja": {
      "word": "\u5927\u7a7a\u306b",
      "pronunciation": "\u5927\u7a7a\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5927\u7a7a\u306b\" no texto."
    },
    "fr": {
      "word": "\u5927\u7a7a\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5927\u7a7a\u306b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5927\u7a7a\u306b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5927\u7a7a\u306b\"."
  },
  "g1_\u5149\u308b": {
    "pt": {
      "word": "\u5149\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5149\u308b\" na passagem."
    },
    "en": {
      "word": "\u5149\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5149\u308b\" in passage."
    },
    "ja": {
      "word": "\u5149\u308b",
      "pronunciation": "\u5149\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5149\u308b\" no texto."
    },
    "fr": {
      "word": "\u5149\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5149\u308b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5149\u308b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5149\u308b\"."
  },
  "g1_\u7269\u304c\u3042\u3063\u3066": {
    "pt": {
      "word": "\u7269\u304c\u3042\u3063\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7269\u304c\u3042\u3063\u3066\" na passagem."
    },
    "en": {
      "word": "\u7269\u304c\u3042\u3063\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7269\u304c\u3042\u3063\u3066\" in passage."
    },
    "ja": {
      "word": "\u7269\u304c\u3042\u3063\u3066",
      "pronunciation": "\u7269\u304c\u3042\u3063\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7269\u304c\u3042\u3063\u3066\" no texto."
    },
    "fr": {
      "word": "\u7269\u304c\u3042\u3063\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7269\u304c\u3042\u3063\u3066\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7269\u304c\u3042\u3063\u3066\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7269\u304c\u3042\u3063\u3066\"."
  },
  "g1_\u5b63\u7bc0": {
    "pt": {
      "word": "\u5b63\u7bc0",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5b63\u7bc0\" na passagem."
    },
    "en": {
      "word": "\u5b63\u7bc0",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5b63\u7bc0\" in passage."
    },
    "ja": {
      "word": "\u5b63\u7bc0",
      "pronunciation": "\u5b63\u7bc0",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5b63\u7bc0\" no texto."
    },
    "fr": {
      "word": "\u5b63\u7bc0",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5b63\u7bc0\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5b63\u7bc0\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5b63\u7bc0\"."
  },
  "g1_\u5e74\u306e": {
    "pt": {
      "word": "\u5e74\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5e74\u306e\" na passagem."
    },
    "en": {
      "word": "\u5e74\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5e74\u306e\" in passage."
    },
    "ja": {
      "word": "\u5e74\u306e",
      "pronunciation": "\u5e74\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5e74\u306e\" no texto."
    },
    "fr": {
      "word": "\u5e74\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5e74\u306e\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5e74\u306e\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5e74\u306e\"."
  },
  "g1_\u305f\u3081\u306e\u3057\u308b\u3057\u3068\u306a\u308c": {
    "pt": {
      "word": "\u305f\u3081\u306e\u3057\u308b\u3057\u3068\u306a\u308c",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305f\u3081\u306e\u3057\u308b\u3057\u3068\u306a\u308c\" na passagem."
    },
    "en": {
      "word": "\u305f\u3081\u306e\u3057\u308b\u3057\u3068\u306a\u308c",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u305f\u3081\u306e\u3057\u308b\u3057\u3068\u306a\u308c\" in passage."
    },
    "ja": {
      "word": "\u305f\u3081\u306e\u3057\u308b\u3057\u3068\u306a\u308c",
      "pronunciation": "\u305f\u3081\u306e\u3057\u308b\u3057\u3068\u306a\u308c",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305f\u3081\u306e\u3057\u308b\u3057\u3068\u306a\u308c\" no texto."
    },
    "fr": {
      "word": "\u305f\u3081\u306e\u3057\u308b\u3057\u3068\u306a\u308c",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u305f\u3081\u306e\u3057\u308b\u3057\u3068\u306a\u308c\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u305f\u3081\u306e\u3057\u308b\u3057\u3068\u306a\u308c\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u305f\u3081\u306e\u3057\u308b\u3057\u3068\u306a\u308c\"."
  },
  "g1_dans": {
    "pt": {
      "word": "dans",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dans\" na passagem."
    },
    "en": {
      "word": "dans",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"dans\" in passage."
    },
    "ja": {
      "word": "dans",
      "pronunciation": "dans",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dans\" no texto."
    },
    "fr": {
      "word": "dans",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"dans\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"dans\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"dans\"."
  },
  "g1_pour": {
    "pt": {
      "word": "pour",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"pour\" na passagem."
    },
    "en": {
      "word": "pour",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"pour\" in passage."
    },
    "ja": {
      "word": "pour",
      "pronunciation": "pour",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"pour\" no texto."
    },
    "fr": {
      "word": "pour",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"pour\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"pour\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"pour\"."
  },
  "g1_s\u00e9parer": {
    "pt": {
      "word": "s\u00e9parer",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"s\u00e9parer\" na passagem."
    },
    "en": {
      "word": "s\u00e9parer",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"s\u00e9parer\" in passage."
    },
    "ja": {
      "word": "s\u00e9parer",
      "pronunciation": "s\u00e9parer",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"s\u00e9parer\" no texto."
    },
    "fr": {
      "word": "s\u00e9parer",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"s\u00e9parer\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"s\u00e9parer\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"s\u00e9parer\"."
  },
  "g1_soient": {
    "pt": {
      "word": "soient",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"soient\" na passagem."
    },
    "en": {
      "word": "soient",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"soient\" in passage."
    },
    "ja": {
      "word": "soient",
      "pronunciation": "soient",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"soient\" no texto."
    },
    "fr": {
      "word": "soient",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"soient\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"soient\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"soient\"."
  },
  "g1_signes": {
    "pt": {
      "word": "signes",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"signes\" na passagem."
    },
    "en": {
      "word": "signes",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"signes\" in passage."
    },
    "ja": {
      "word": "signes",
      "pronunciation": "signes",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"signes\" no texto."
    },
    "fr": {
      "word": "signes",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"signes\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"signes\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"signes\"."
  },
  "g1_marquer": {
    "pt": {
      "word": "marquer",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"marquer\" na passagem."
    },
    "en": {
      "word": "marquer",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"marquer\" in passage."
    },
    "ja": {
      "word": "marquer",
      "pronunciation": "marquer",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"marquer\" no texto."
    },
    "fr": {
      "word": "marquer",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"marquer\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"marquer\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"marquer\"."
  },
  "g1_\u00e9poques": {
    "pt": {
      "word": "\u00e9poques",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u00e9poques,\" na passagem."
    },
    "en": {
      "word": "\u00e9poques",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u00e9poques,\" in passage."
    },
    "ja": {
      "word": "\u00e9poques",
      "pronunciation": "\u00e9poques",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u00e9poques,\" no texto."
    },
    "fr": {
      "word": "\u00e9poques,",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u00e9poques,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u00e9poques,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u00e9poques,\"."
  },
  "g1_jours": {
    "pt": {
      "word": "jours",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"jours\" na passagem."
    },
    "en": {
      "word": "jours",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"jours\" in passage."
    },
    "ja": {
      "word": "jours",
      "pronunciation": "jours",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"jours\" no texto."
    },
    "fr": {
      "word": "jours",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"jours\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"jours\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"jours\"."
  },
  "g1_ann\u00e9es": {
    "pt": {
      "word": "ann\u00e9es",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ann\u00e9es;\" na passagem."
    },
    "en": {
      "word": "ann\u00e9es",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"ann\u00e9es;\" in passage."
    },
    "ja": {
      "word": "ann\u00e9es",
      "pronunciation": "ann\u00e9es",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ann\u00e9es;\" no texto."
    },
    "fr": {
      "word": "ann\u00e9es;",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"ann\u00e9es;\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"ann\u00e9es;\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"ann\u00e9es;\"."
  },
  "g1_iluminar": {
    "pt": {
      "word": "iluminar",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"iluminar\" na passagem."
    },
    "en": {
      "word": "iluminar",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"iluminar\" in passage."
    },
    "ja": {
      "word": "iluminar",
      "pronunciation": "iluminar",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"iluminar\" no texto."
    },
    "fr": {
      "word": "iluminar",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"iluminar\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"iluminar\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"iluminar\"."
  },
  "g1_give": {
    "pt": {
      "word": "give",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"give\" na passagem."
    },
    "en": {
      "word": "give",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"give\" in passage."
    },
    "ja": {
      "word": "give",
      "pronunciation": "give",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"give\" no texto."
    },
    "fr": {
      "word": "give",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"give\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"give\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"give\"."
  },
  "g1_\u305d\u308c\u3089\u306f": {
    "pt": {
      "word": "\u305d\u308c\u3089\u306f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305d\u308c\u3089\u306f\" na passagem."
    },
    "en": {
      "word": "\u305d\u308c\u3089\u306f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u305d\u308c\u3089\u306f\" in passage."
    },
    "ja": {
      "word": "\u305d\u308c\u3089\u306f",
      "pronunciation": "\u305d\u308c\u3089\u306f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305d\u308c\u3089\u306f\" no texto."
    },
    "fr": {
      "word": "\u305d\u308c\u3089\u306f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u305d\u308c\u3089\u306f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u305d\u308c\u3089\u306f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u305d\u308c\u3089\u306f\"."
  },
  "g1_\u3067": {
    "pt": {
      "word": "\u3067",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3067\" na passagem."
    },
    "en": {
      "word": "\u3067",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3067\" in passage."
    },
    "ja": {
      "word": "\u3067",
      "pronunciation": "\u3067",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3067\" no texto."
    },
    "fr": {
      "word": "\u3067",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3067\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3067\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3067\"."
  },
  "g1_\u7269\u3068\u306a\u308a": {
    "pt": {
      "word": "\u7269\u3068\u306a\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7269\u3068\u306a\u308a\" na passagem."
    },
    "en": {
      "word": "\u7269\u3068\u306a\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7269\u3068\u306a\u308a\" in passage."
    },
    "ja": {
      "word": "\u7269\u3068\u306a\u308a",
      "pronunciation": "\u7269\u3068\u306a\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7269\u3068\u306a\u308a\" no texto."
    },
    "fr": {
      "word": "\u7269\u3068\u306a\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7269\u3068\u306a\u308a\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7269\u3068\u306a\u308a\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7269\u3068\u306a\u308a\"."
  },
  "g1_\u7167\u3089\u305b": {
    "pt": {
      "word": "\u7167\u3089\u305b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7167\u3089\u305b\" na passagem."
    },
    "en": {
      "word": "\u7167\u3089\u305b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7167\u3089\u305b\" in passage."
    },
    "ja": {
      "word": "\u7167\u3089\u305b",
      "pronunciation": "\u7167\u3089\u305b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7167\u3089\u305b\" no texto."
    },
    "fr": {
      "word": "\u7167\u3089\u305b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7167\u3089\u305b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7167\u3089\u305b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7167\u3089\u305b\"."
  },
  "g1_qu'ils": {
    "pt": {
      "word": "qu'ils",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"qu'ils\" na passagem."
    },
    "en": {
      "word": "qu'ils",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"qu'ils\" in passage."
    },
    "ja": {
      "word": "qu'ils",
      "pronunciation": "qu'ils",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"qu'ils\" no texto."
    },
    "fr": {
      "word": "qu'ils",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"qu'ils\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"qu'ils\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"qu'ils\"."
  },
  "g1_servent": {
    "pt": {
      "word": "servent",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"servent\" na passagem."
    },
    "en": {
      "word": "servent",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"servent\" in passage."
    },
    "ja": {
      "word": "servent",
      "pronunciation": "servent",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"servent\" no texto."
    },
    "fr": {
      "word": "servent",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"servent\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"servent\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"servent\"."
  },
  "g1_\u00e9clairer": {
    "pt": {
      "word": "\u00e9clairer",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u00e9clairer\" na passagem."
    },
    "en": {
      "word": "\u00e9clairer",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u00e9clairer\" in passage."
    },
    "ja": {
      "word": "\u00e9clairer",
      "pronunciation": "\u00e9clairer",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u00e9clairer\" no texto."
    },
    "fr": {
      "word": "\u00e9clairer",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u00e9clairer\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u00e9clairer\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u00e9clairer\"."
  },
  "g1_dois": {
    "pt": {
      "word": "dois",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dois\" na passagem."
    },
    "en": {
      "word": "dois",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"dois\" in passage."
    },
    "ja": {
      "word": "dois",
      "pronunciation": "dois",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dois\" no texto."
    },
    "fr": {
      "word": "dois",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"dois\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"dois\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"dois\"."
  },
  "g1_grandes": {
    "pt": {
      "word": "grandes",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"grandes\" na passagem."
    },
    "en": {
      "word": "grandes",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"grandes\" in passage."
    },
    "ja": {
      "word": "grandes",
      "pronunciation": "grandes",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"grandes\" no texto."
    },
    "fr": {
      "word": "grandes",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"grandes\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"grandes\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"grandes\"."
  },
  "g1_luminar": {
    "pt": {
      "word": "luminar",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"luminar\" na passagem."
    },
    "en": {
      "word": "luminar",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"luminar\" in passage."
    },
    "ja": {
      "word": "luminar",
      "pronunciation": "luminar",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"luminar\" no texto."
    },
    "fr": {
      "word": "luminar",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"luminar\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"luminar\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"luminar\"."
  },
  "g1_maior": {
    "pt": {
      "word": "maior",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"maior\" na passagem."
    },
    "en": {
      "word": "maior",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"maior\" in passage."
    },
    "ja": {
      "word": "maior",
      "pronunciation": "maior",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"maior\" no texto."
    },
    "fr": {
      "word": "maior",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"maior\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"maior\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"maior\"."
  },
  "g1_governar": {
    "pt": {
      "word": "governar",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"governar\" na passagem."
    },
    "en": {
      "word": "governar",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"governar\" in passage."
    },
    "ja": {
      "word": "governar",
      "pronunciation": "governar",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"governar\" no texto."
    },
    "fr": {
      "word": "governar",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"governar\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"governar\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"governar\"."
  },
  "g1_menor": {
    "pt": {
      "word": "menor",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"menor\" na passagem."
    },
    "en": {
      "word": "menor",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"menor\" in passage."
    },
    "ja": {
      "word": "menor",
      "pronunciation": "menor",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"menor\" no texto."
    },
    "fr": {
      "word": "menor",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"menor\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"menor\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"menor\"."
  },
  "g1_estrelas": {
    "pt": {
      "word": "estrelas.",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"estrelas.\" na passagem."
    },
    "en": {
      "word": "estrelas",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"estrelas.\" in passage."
    },
    "ja": {
      "word": "estrelas",
      "pronunciation": "estrelas",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"estrelas.\" no texto."
    },
    "fr": {
      "word": "estrelas",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"estrelas.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"estrelas.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"estrelas.\"."
  },
  "g1_two": {
    "pt": {
      "word": "two",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"two\" na passagem."
    },
    "en": {
      "word": "two",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"two\" in passage."
    },
    "ja": {
      "word": "two",
      "pronunciation": "two",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"two\" no texto."
    },
    "fr": {
      "word": "two",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"two\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"two\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"two\"."
  },
  "g1_great": {
    "pt": {
      "word": "great",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"great\" na passagem."
    },
    "en": {
      "word": "great",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"great\" in passage."
    },
    "ja": {
      "word": "great",
      "pronunciation": "great",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"great\" no texto."
    },
    "fr": {
      "word": "great",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"great\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"great\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"great\"."
  },
  "g1_lightsthe": {
    "pt": {
      "word": "lightsthe",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"lights\u2014the\" na passagem."
    },
    "en": {
      "word": "lights\u2014the",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"lights\u2014the\" in passage."
    },
    "ja": {
      "word": "lightsthe",
      "pronunciation": "lightsthe",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"lights\u2014the\" no texto."
    },
    "fr": {
      "word": "lightsthe",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"lights\u2014the\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"lights\u2014the\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"lights\u2014the\"."
  },
  "g1_greater": {
    "pt": {
      "word": "greater",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"greater\" na passagem."
    },
    "en": {
      "word": "greater",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"greater\" in passage."
    },
    "ja": {
      "word": "greater",
      "pronunciation": "greater",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"greater\" no texto."
    },
    "fr": {
      "word": "greater",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"greater\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"greater\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"greater\"."
  },
  "g1_govern": {
    "pt": {
      "word": "govern",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"govern\" na passagem."
    },
    "en": {
      "word": "govern",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"govern\" in passage."
    },
    "ja": {
      "word": "govern",
      "pronunciation": "govern",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"govern\" no texto."
    },
    "fr": {
      "word": "govern",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"govern\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"govern\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"govern\"."
  },
  "g1_lesser": {
    "pt": {
      "word": "lesser",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"lesser\" na passagem."
    },
    "en": {
      "word": "lesser",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"lesser\" in passage."
    },
    "ja": {
      "word": "lesser",
      "pronunciation": "lesser",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"lesser\" no texto."
    },
    "fr": {
      "word": "lesser",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"lesser\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"lesser\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"lesser\"."
  },
  "g1_also": {
    "pt": {
      "word": "also",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"also\" na passagem."
    },
    "en": {
      "word": "also",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"also\" in passage."
    },
    "ja": {
      "word": "also",
      "pronunciation": "also",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"also\" no texto."
    },
    "fr": {
      "word": "also",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"also\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"also\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"also\"."
  },
  "g1_\u4e8c\u3064\u306e": {
    "pt": {
      "word": "\u4e8c\u3064\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4e8c\u3064\u306e\" na passagem."
    },
    "en": {
      "word": "\u4e8c\u3064\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u4e8c\u3064\u306e\" in passage."
    },
    "ja": {
      "word": "\u4e8c\u3064\u306e",
      "pronunciation": "\u4e8c\u3064\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4e8c\u3064\u306e\" no texto."
    },
    "fr": {
      "word": "\u4e8c\u3064\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u4e8c\u3064\u306e\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u4e8c\u3064\u306e\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u4e8c\u3064\u306e\"."
  },
  "g1_\u5927\u304d\u306a": {
    "pt": {
      "word": "\u5927\u304d\u306a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5927\u304d\u306a\" na passagem."
    },
    "en": {
      "word": "\u5927\u304d\u306a",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5927\u304d\u306a\" in passage."
    },
    "ja": {
      "word": "\u5927\u304d\u306a",
      "pronunciation": "\u5927\u304d\u306a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5927\u304d\u306a\" no texto."
    },
    "fr": {
      "word": "\u5927\u304d\u306a",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5927\u304d\u306a\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5927\u304d\u306a\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5927\u304d\u306a\"."
  },
  "g1_\u7269\u3092": {
    "pt": {
      "word": "\u7269\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7269\u3092\" na passagem."
    },
    "en": {
      "word": "\u7269\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7269\u3092\" in passage."
    },
    "ja": {
      "word": "\u7269\u3092",
      "pronunciation": "\u7269\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7269\u3092\" no texto."
    },
    "fr": {
      "word": "\u7269\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7269\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7269\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7269\u3092\"."
  },
  "g1_\u9020\u3089\u308c\u305f": {
    "pt": {
      "word": "\u9020\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u9020\u3089\u308c\u305f\" na passagem."
    },
    "en": {
      "word": "\u9020\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u9020\u3089\u308c\u305f\" in passage."
    },
    "ja": {
      "word": "\u9020\u3089\u308c\u305f",
      "pronunciation": "\u9020\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u9020\u3089\u308c\u305f\" no texto."
    },
    "fr": {
      "word": "\u9020\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u9020\u3089\u308c\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u9020\u3089\u308c\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u9020\u3089\u308c\u305f\"."
  },
  "g1_\u5927\u304d\u3044\u307b\u3046\u306e": {
    "pt": {
      "word": "\u5927\u304d\u3044\u307b\u3046\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5927\u304d\u3044\u307b\u3046\u306e\" na passagem."
    },
    "en": {
      "word": "\u5927\u304d\u3044\u307b\u3046\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5927\u304d\u3044\u307b\u3046\u306e\" in passage."
    },
    "ja": {
      "word": "\u5927\u304d\u3044\u307b\u3046\u306e",
      "pronunciation": "\u5927\u304d\u3044\u307b\u3046\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5927\u304d\u3044\u307b\u3046\u306e\" no texto."
    },
    "fr": {
      "word": "\u5927\u304d\u3044\u307b\u3046\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5927\u304d\u3044\u307b\u3046\u306e\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5927\u304d\u3044\u307b\u3046\u306e\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5927\u304d\u3044\u307b\u3046\u306e\"."
  },
  "g1_\u7269\u306b\u306f": {
    "pt": {
      "word": "\u7269\u306b\u306f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7269\u306b\u306f\" na passagem."
    },
    "en": {
      "word": "\u7269\u306b\u306f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7269\u306b\u306f\" in passage."
    },
    "ja": {
      "word": "\u7269\u306b\u306f",
      "pronunciation": "\u7269\u306b\u306f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7269\u306b\u306f\" no texto."
    },
    "fr": {
      "word": "\u7269\u306b\u306f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7269\u306b\u306f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7269\u306b\u306f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7269\u306b\u306f\"."
  },
  "g1_\u663c\u3092": {
    "pt": {
      "word": "\u663c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u663c\u3092\" na passagem."
    },
    "en": {
      "word": "\u663c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u663c\u3092\" in passage."
    },
    "ja": {
      "word": "\u663c\u3092",
      "pronunciation": "\u663c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u663c\u3092\" no texto."
    },
    "fr": {
      "word": "\u663c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u663c\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u663c\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u663c\u3092\"."
  },
  "g1_\u53f8\u3089\u305b": {
    "pt": {
      "word": "\u53f8\u3089\u305b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u53f8\u3089\u305b\" na passagem."
    },
    "en": {
      "word": "\u53f8\u3089\u305b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u53f8\u3089\u305b\" in passage."
    },
    "ja": {
      "word": "\u53f8\u3089\u305b",
      "pronunciation": "\u53f8\u3089\u305b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u53f8\u3089\u305b\" no texto."
    },
    "fr": {
      "word": "\u53f8\u3089\u305b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u53f8\u3089\u305b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u53f8\u3089\u305b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u53f8\u3089\u305b\"."
  },
  "g1_\u5c0f\u3055\u3044": {
    "pt": {
      "word": "\u5c0f\u3055\u3044",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5c0f\u3055\u3044\" na passagem."
    },
    "en": {
      "word": "\u5c0f\u3055\u3044",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5c0f\u3055\u3044\" in passage."
    },
    "ja": {
      "word": "\u5c0f\u3055\u3044",
      "pronunciation": "\u5c0f\u3055\u3044",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5c0f\u3055\u3044\" no texto."
    },
    "fr": {
      "word": "\u5c0f\u3055\u3044",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5c0f\u3055\u3044\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5c0f\u3055\u3044\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5c0f\u3055\u3044\"."
  },
  "g1_\u307b\u3046\u306e": {
    "pt": {
      "word": "\u307b\u3046\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u307b\u3046\u306e\" na passagem."
    },
    "en": {
      "word": "\u307b\u3046\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u307b\u3046\u306e\" in passage."
    },
    "ja": {
      "word": "\u307b\u3046\u306e",
      "pronunciation": "\u307b\u3046\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u307b\u3046\u306e\" no texto."
    },
    "fr": {
      "word": "\u307b\u3046\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u307b\u3046\u306e\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u307b\u3046\u306e\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u307b\u3046\u306e\"."
  },
  "g1_\u591c\u3092": {
    "pt": {
      "word": "\u591c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u591c\u3092\" na passagem."
    },
    "en": {
      "word": "\u591c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u591c\u3092\" in passage."
    },
    "ja": {
      "word": "\u591c\u3092",
      "pronunciation": "\u591c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u591c\u3092\" no texto."
    },
    "fr": {
      "word": "\u591c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u591c\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u591c\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u591c\u3092\"."
  },
  "g1_\u3089\u308c\u305f": {
    "pt": {
      "word": "\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3089\u308c\u305f\" na passagem."
    },
    "en": {
      "word": "\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3089\u308c\u305f\" in passage."
    },
    "ja": {
      "word": "\u3089\u308c\u305f",
      "pronunciation": "\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3089\u308c\u305f\" no texto."
    },
    "fr": {
      "word": "\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3089\u308c\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3089\u308c\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3089\u308c\u305f\"."
  },
  "g1_\u661f\u3092": {
    "pt": {
      "word": "\u661f\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u661f\u3092\" na passagem."
    },
    "en": {
      "word": "\u661f\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u661f\u3092\" in passage."
    },
    "ja": {
      "word": "\u661f\u3092",
      "pronunciation": "\u661f\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u661f\u3092\" no texto."
    },
    "fr": {
      "word": "\u661f\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u661f\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u661f\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u661f\u3092\"."
  },
  "g1_deux": {
    "pt": {
      "word": "deux",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"deux\" na passagem."
    },
    "en": {
      "word": "deux",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"deux\" in passage."
    },
    "ja": {
      "word": "deux",
      "pronunciation": "deux",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"deux\" no texto."
    },
    "fr": {
      "word": "deux",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"deux\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"deux\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"deux\"."
  },
  "g1_grands": {
    "pt": {
      "word": "grands",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"grands\" na passagem."
    },
    "en": {
      "word": "grands",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"grands\" in passage."
    },
    "ja": {
      "word": "grands",
      "pronunciation": "grands",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"grands\" no texto."
    },
    "fr": {
      "word": "grands",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"grands\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"grands\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"grands\"."
  },
  "g1_plus": {
    "pt": {
      "word": "plus",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"plus\" na passagem."
    },
    "en": {
      "word": "plus",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"plus\" in passage."
    },
    "ja": {
      "word": "plus",
      "pronunciation": "plus",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"plus\" no texto."
    },
    "fr": {
      "word": "plus",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"plus\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"plus\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"plus\"."
  },
  "g1_grand": {
    "pt": {
      "word": "grand",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"grand\" na passagem."
    },
    "en": {
      "word": "grand",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"grand\" in passage."
    },
    "ja": {
      "word": "grand",
      "pronunciation": "grand",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"grand\" no texto."
    },
    "fr": {
      "word": "grand",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"grand\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"grand\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"grand\"."
  },
  "g1_luminaire": {
    "pt": {
      "word": "luminaire",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"luminaire\" na passagem."
    },
    "en": {
      "word": "luminaire",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"luminaire\" in passage."
    },
    "ja": {
      "word": "luminaire",
      "pronunciation": "luminaire",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"luminaire\" no texto."
    },
    "fr": {
      "word": "luminaire",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"luminaire\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"luminaire\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"luminaire\"."
  },
  "g1_pr\u00e9sider": {
    "pt": {
      "word": "pr\u00e9sider",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"pr\u00e9sider\" na passagem."
    },
    "en": {
      "word": "pr\u00e9sider",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"pr\u00e9sider\" in passage."
    },
    "ja": {
      "word": "pr\u00e9sider",
      "pronunciation": "pr\u00e9sider",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"pr\u00e9sider\" no texto."
    },
    "fr": {
      "word": "pr\u00e9sider",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"pr\u00e9sider\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"pr\u00e9sider\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"pr\u00e9sider\"."
  },
  "g1_petit": {
    "pt": {
      "word": "petit",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"petit\" na passagem."
    },
    "en": {
      "word": "petit",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"petit\" in passage."
    },
    "ja": {
      "word": "petit",
      "pronunciation": "petit",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"petit\" no texto."
    },
    "fr": {
      "word": "petit",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"petit\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"petit\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"petit\"."
  },
  "g1_aussi": {
    "pt": {
      "word": "aussi",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"aussi\" na passagem."
    },
    "en": {
      "word": "aussi",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"aussi\" in passage."
    },
    "ja": {
      "word": "aussi",
      "pronunciation": "aussi",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"aussi\" no texto."
    },
    "fr": {
      "word": "aussi",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"aussi\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"aussi\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"aussi\"."
  },
  "g1_\u00e9toiles": {
    "pt": {
      "word": "\u00e9toiles",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u00e9toiles.\" na passagem."
    },
    "en": {
      "word": "\u00e9toiles",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u00e9toiles.\" in passage."
    },
    "ja": {
      "word": "\u00e9toiles",
      "pronunciation": "\u00e9toiles",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u00e9toiles.\" no texto."
    },
    "fr": {
      "word": "\u00e9toiles.",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u00e9toiles.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u00e9toiles.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u00e9toiles.\"."
  },
  "g1_p\u00f4s": {
    "pt": {
      "word": "p\u00f4s",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"p\u00f4s\" na passagem."
    },
    "en": {
      "word": "p\u00f4s",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"p\u00f4s\" in passage."
    },
    "ja": {
      "word": "p\u00f4s",
      "pronunciation": "p\u00f4s",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"p\u00f4s\" no texto."
    },
    "fr": {
      "word": "p\u00f4s",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"p\u00f4s\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"p\u00f4s\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"p\u00f4s\"."
  },
  "g1_set": {
    "pt": {
      "word": "set",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"set\" na passagem."
    },
    "en": {
      "word": "set",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"set\" in passage."
    },
    "ja": {
      "word": "set",
      "pronunciation": "set",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"set\" no texto."
    },
    "fr": {
      "word": "set",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"set\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"set\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"set\"."
  },
  "g1_\u305d\u308c\u3089\u3092": {
    "pt": {
      "word": "\u305d\u308c\u3089\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305d\u308c\u3089\u3092\" na passagem."
    },
    "en": {
      "word": "\u305d\u308c\u3089\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u305d\u308c\u3089\u3092\" in passage."
    },
    "ja": {
      "word": "\u305d\u308c\u3089\u3092",
      "pronunciation": "\u305d\u308c\u3089\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305d\u308c\u3089\u3092\" no texto."
    },
    "fr": {
      "word": "\u305d\u308c\u3089\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u305d\u308c\u3089\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u305d\u308c\u3089\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u305d\u308c\u3089\u3092\"."
  },
  "g1_\u7f6e\u304d": {
    "pt": {
      "word": "\u7f6e\u304d",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7f6e\u304d\" na passagem."
    },
    "en": {
      "word": "\u7f6e\u304d",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7f6e\u304d\" in passage."
    },
    "ja": {
      "word": "\u7f6e\u304d",
      "pronunciation": "\u7f6e\u304d",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7f6e\u304d\" no texto."
    },
    "fr": {
      "word": "\u7f6e\u304d",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7f6e\u304d\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7f6e\u304d\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7f6e\u304d\"."
  },
  "g1_\u7167\u3089\u3055\u305b": {
    "pt": {
      "word": "\u7167\u3089\u3055\u305b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7167\u3089\u3055\u305b\" na passagem."
    },
    "en": {
      "word": "\u7167\u3089\u3055\u305b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7167\u3089\u3055\u305b\" in passage."
    },
    "ja": {
      "word": "\u7167\u3089\u3055\u305b",
      "pronunciation": "\u7167\u3089\u3055\u305b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7167\u3089\u3055\u305b\" no texto."
    },
    "fr": {
      "word": "\u7167\u3089\u3055\u305b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7167\u3089\u3055\u305b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7167\u3089\u3055\u305b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7167\u3089\u3055\u305b\"."
  },
  "g1_pla\u00e7a": {
    "pt": {
      "word": "pla\u00e7a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"pla\u00e7a\" na passagem."
    },
    "en": {
      "word": "pla\u00e7a",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"pla\u00e7a\" in passage."
    },
    "ja": {
      "word": "pla\u00e7a",
      "pronunciation": "pla\u00e7a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"pla\u00e7a\" no texto."
    },
    "fr": {
      "word": "pla\u00e7a",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"pla\u00e7a\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"pla\u00e7a\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"pla\u00e7a\"."
  },
  "g1_fazer": {
    "pt": {
      "word": "fazer",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fazer\" na passagem."
    },
    "en": {
      "word": "fazer",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"fazer\" in passage."
    },
    "ja": {
      "word": "fazer",
      "pronunciation": "fazer",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fazer\" no texto."
    },
    "fr": {
      "word": "fazer",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"fazer\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"fazer\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"fazer\"."
  },
  "g1_\u3068\u3092": {
    "pt": {
      "word": "\u3068\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3068\u3092\" na passagem."
    },
    "en": {
      "word": "\u3068\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3068\u3092\" in passage."
    },
    "ja": {
      "word": "\u3068\u3092",
      "pronunciation": "\u3068\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3068\u3092\" no texto."
    },
    "fr": {
      "word": "\u3068\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3068\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3068\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3068\u3092\"."
  },
  "g1_\u5206\u3051\u3055\u305b\u3089\u308c\u305f": {
    "pt": {
      "word": "\u5206\u3051\u3055\u305b\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5206\u3051\u3055\u305b\u3089\u308c\u305f\" na passagem."
    },
    "en": {
      "word": "\u5206\u3051\u3055\u305b\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5206\u3051\u3055\u305b\u3089\u308c\u305f\" in passage."
    },
    "ja": {
      "word": "\u5206\u3051\u3055\u305b\u3089\u308c\u305f",
      "pronunciation": "\u5206\u3051\u3055\u305b\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5206\u3051\u3055\u305b\u3089\u308c\u305f\" no texto."
    },
    "fr": {
      "word": "\u5206\u3051\u3055\u305b\u3089\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5206\u3051\u3055\u305b\u3089\u308c\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5206\u3051\u3055\u305b\u3089\u308c\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5206\u3051\u3055\u305b\u3089\u308c\u305f\"."
  },
  "g1_quarto": {
    "pt": {
      "word": "quarto.",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"quarto.\" na passagem."
    },
    "en": {
      "word": "quarto",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"quarto.\" in passage."
    },
    "ja": {
      "word": "quarto",
      "pronunciation": "quarto",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"quarto.\" no texto."
    },
    "fr": {
      "word": "quarto",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"quarto.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"quarto.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"quarto.\"."
  },
  "g1_fourth": {
    "pt": {
      "word": "fourth",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fourth\" na passagem."
    },
    "en": {
      "word": "fourth",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"fourth\" in passage."
    },
    "ja": {
      "word": "fourth",
      "pronunciation": "fourth",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fourth\" no texto."
    },
    "fr": {
      "word": "fourth",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"fourth\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"fourth\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"fourth\"."
  },
  "g1_quatri\u00e8me": {
    "pt": {
      "word": "quatri\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"quatri\u00e8me\" na passagem."
    },
    "en": {
      "word": "quatri\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"quatri\u00e8me\" in passage."
    },
    "ja": {
      "word": "quatri\u00e8me",
      "pronunciation": "quatri\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"quatri\u00e8me\" no texto."
    },
    "fr": {
      "word": "quatri\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"quatri\u00e8me\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"quatri\u00e8me\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"quatri\u00e8me\"."
  },
  "g1_produzam": {
    "pt": {
      "word": "Produzam",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Produzam\" na passagem."
    },
    "en": {
      "word": "produzam",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Produzam\" in passage."
    },
    "ja": {
      "word": "produzam",
      "pronunciation": "produzam",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Produzam\" no texto."
    },
    "fr": {
      "word": "produzam",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Produzam\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Produzam\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Produzam\"."
  },
  "g1_abundantemente": {
    "pt": {
      "word": "abundantemente",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"abundantemente\" na passagem."
    },
    "en": {
      "word": "abundantemente",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"abundantemente\" in passage."
    },
    "ja": {
      "word": "abundantemente",
      "pronunciation": "abundantemente",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"abundantemente\" no texto."
    },
    "fr": {
      "word": "abundantemente",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"abundantemente\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"abundantemente\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"abundantemente\"."
  },
  "g1_seres": {
    "pt": {
      "word": "seres",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"seres\" na passagem."
    },
    "en": {
      "word": "seres",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"seres\" in passage."
    },
    "ja": {
      "word": "seres",
      "pronunciation": "seres",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"seres\" no texto."
    },
    "fr": {
      "word": "seres",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"seres\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"seres\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"seres\"."
  },
  "g1_viventes": {
    "pt": {
      "word": "viventes;",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"viventes;\" na passagem."
    },
    "en": {
      "word": "viventes",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"viventes;\" in passage."
    },
    "ja": {
      "word": "viventes",
      "pronunciation": "viventes",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"viventes;\" no texto."
    },
    "fr": {
      "word": "viventes",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"viventes;\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"viventes;\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"viventes;\"."
  },
  "g1_voem": {
    "pt": {
      "word": "voem",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"voem\" na passagem."
    },
    "en": {
      "word": "voem",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"voem\" in passage."
    },
    "ja": {
      "word": "voem",
      "pronunciation": "voem",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"voem\" no texto."
    },
    "fr": {
      "word": "voem",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"voem\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"voem\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"voem\"."
  },
  "g1_expostas": {
    "pt": {
      "word": "expostas",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"expostas\" na passagem."
    },
    "en": {
      "word": "expostas",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"expostas\" in passage."
    },
    "ja": {
      "word": "expostas",
      "pronunciation": "expostas",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"expostas\" no texto."
    },
    "fr": {
      "word": "expostas",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"expostas\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"expostas\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"expostas\"."
  },
  "g1_teem": {
    "pt": {
      "word": "teem",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"teem\" na passagem."
    },
    "en": {
      "word": "teem",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"teem\" in passage."
    },
    "ja": {
      "word": "teem",
      "pronunciation": "teem",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"teem\" no texto."
    },
    "fr": {
      "word": "teem",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"teem\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"teem\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"teem\"."
  },
  "g1_living": {
    "pt": {
      "word": "living",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"living\" na passagem."
    },
    "en": {
      "word": "living",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"living\" in passage."
    },
    "ja": {
      "word": "living",
      "pronunciation": "living",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"living\" no texto."
    },
    "fr": {
      "word": "living",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"living\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"living\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"living\"."
  },
  "g1_creatures": {
    "pt": {
      "word": "creatures",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"creatures,\" na passagem."
    },
    "en": {
      "word": "creatures,",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"creatures,\" in passage."
    },
    "ja": {
      "word": "creatures",
      "pronunciation": "creatures",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"creatures,\" no texto."
    },
    "fr": {
      "word": "creatures",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"creatures,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"creatures,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"creatures,\"."
  },
  "g1_fly": {
    "pt": {
      "word": "fly",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fly\" na passagem."
    },
    "en": {
      "word": "fly",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"fly\" in passage."
    },
    "ja": {
      "word": "fly",
      "pronunciation": "fly",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fly\" no texto."
    },
    "fr": {
      "word": "fly",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"fly\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"fly\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"fly\"."
  },
  "g1_across": {
    "pt": {
      "word": "across",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"across\" na passagem."
    },
    "en": {
      "word": "across",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"across\" in passage."
    },
    "ja": {
      "word": "across",
      "pronunciation": "across",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"across\" no texto."
    },
    "fr": {
      "word": "across",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"across\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"across\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"across\"."
  },
  "g1_\u7fa4\u308c\u3092": {
    "pt": {
      "word": "\u7fa4\u308c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7fa4\u308c\u3092\" na passagem."
    },
    "en": {
      "word": "\u7fa4\u308c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7fa4\u308c\u3092\" in passage."
    },
    "ja": {
      "word": "\u7fa4\u308c\u3092",
      "pronunciation": "\u7fa4\u308c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7fa4\u308c\u3092\" no texto."
    },
    "fr": {
      "word": "\u7fa4\u308c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7fa4\u308c\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7fa4\u308c\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7fa4\u308c\u3092\"."
  },
  "g1_\u7fa4\u304c\u308a": {
    "pt": {
      "word": "\u7fa4\u304c\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7fa4\u304c\u308a\" na passagem."
    },
    "en": {
      "word": "\u7fa4\u304c\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7fa4\u304c\u308a\" in passage."
    },
    "ja": {
      "word": "\u7fa4\u304c\u308a",
      "pronunciation": "\u7fa4\u304c\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7fa4\u304c\u308a\" no texto."
    },
    "fr": {
      "word": "\u7fa4\u304c\u308a",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7fa4\u304c\u308a\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7fa4\u304c\u308a\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7fa4\u304c\u308a\"."
  },
  "g1_\u751f\u3058\u3055\u305b\u3088": {
    "pt": {
      "word": "\u751f\u3058\u3055\u305b\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u751f\u3058\u3055\u305b\u3088\" na passagem."
    },
    "en": {
      "word": "\u751f\u3058\u3055\u305b\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u751f\u3058\u3055\u305b\u3088\" in passage."
    },
    "ja": {
      "word": "\u751f\u3058\u3055\u305b\u3088",
      "pronunciation": "\u751f\u3058\u3055\u305b\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u751f\u3058\u3055\u305b\u3088\" no texto."
    },
    "fr": {
      "word": "\u751f\u3058\u3055\u305b\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u751f\u3058\u3055\u305b\u3088\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u751f\u3058\u3055\u305b\u3088\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u751f\u3058\u3055\u305b\u3088\"."
  },
  "g1_\u98db\u3079": {
    "pt": {
      "word": "\u98db\u3079",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u98db\u3079\" na passagem."
    },
    "en": {
      "word": "\u98db\u3079",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u98db\u3079\" in passage."
    },
    "ja": {
      "word": "\u98db\u3079",
      "pronunciation": "\u98db\u3079",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u98db\u3079\" no texto."
    },
    "fr": {
      "word": "\u98db\u3079",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u98db\u3079\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u98db\u3079\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u98db\u3079\"."
  },
  "g1_produisent": {
    "pt": {
      "word": "produisent",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produisent\" na passagem."
    },
    "en": {
      "word": "produisent",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"produisent\" in passage."
    },
    "ja": {
      "word": "produisent",
      "pronunciation": "produisent",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produisent\" no texto."
    },
    "fr": {
      "word": "produisent",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"produisent\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"produisent\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"produisent\"."
  },
  "g1_abondance": {
    "pt": {
      "word": "abondance",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"abondance\" na passagem."
    },
    "en": {
      "word": "abondance",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"abondance\" in passage."
    },
    "ja": {
      "word": "abondance",
      "pronunciation": "abondance",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"abondance\" no texto."
    },
    "fr": {
      "word": "abondance",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"abondance\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"abondance\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"abondance\"."
  },
  "g1_vivants": {
    "pt": {
      "word": "vivants",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vivants,\" na passagem."
    },
    "en": {
      "word": "vivants",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"vivants,\" in passage."
    },
    "ja": {
      "word": "vivants",
      "pronunciation": "vivants",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vivants,\" no texto."
    },
    "fr": {
      "word": "vivants,",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"vivants,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"vivants,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"vivants,\"."
  },
  "g1_volent": {
    "pt": {
      "word": "volent",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"volent\" na passagem."
    },
    "en": {
      "word": "volent",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"volent\" in passage."
    },
    "ja": {
      "word": "volent",
      "pronunciation": "volent",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"volent\" no texto."
    },
    "fr": {
      "word": "volent",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"volent\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"volent\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"volent\"."
  },
  "g1_vers": {
    "pt": {
      "word": "vers",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vers\" na passagem."
    },
    "en": {
      "word": "vers",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"vers\" in passage."
    },
    "ja": {
      "word": "vers",
      "pronunciation": "vers",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vers\" no texto."
    },
    "fr": {
      "word": "vers",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"vers\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"vers\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"vers\"."
  },
  "g1_baleias": {
    "pt": {
      "word": "baleias,",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"baleias,\" na passagem."
    },
    "en": {
      "word": "baleias",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"baleias,\" in passage."
    },
    "ja": {
      "word": "baleias",
      "pronunciation": "baleias",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"baleias,\" no texto."
    },
    "fr": {
      "word": "baleias",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"baleias,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"baleias,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"baleias,\"."
  },
  "g1_todo": {
    "pt": {
      "word": "todo",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"todo\" na passagem."
    },
    "en": {
      "word": "todo",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"todo\" in passage."
    },
    "ja": {
      "word": "todo",
      "pronunciation": "todo",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"todo\" no texto."
    },
    "fr": {
      "word": "todo",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"todo\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"todo\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"todo\"."
  },
  "g1_ser": {
    "pt": {
      "word": "ser",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ser\" na passagem."
    },
    "en": {
      "word": "ser",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"ser\" in passage."
    },
    "ja": {
      "word": "ser",
      "pronunciation": "ser",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ser\" no texto."
    },
    "fr": {
      "word": "ser",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"ser\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"ser\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"ser\"."
  },
  "g1_vivo": {
    "pt": {
      "word": "vivo",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vivo\" na passagem."
    },
    "en": {
      "word": "vivo",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"vivo\" in passage."
    },
    "ja": {
      "word": "vivo",
      "pronunciation": "vivo",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vivo\" no texto."
    },
    "fr": {
      "word": "vivo",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"vivo\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"vivo\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"vivo\"."
  },
  "g1_move": {
    "pt": {
      "word": "move,",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"move,\" na passagem."
    },
    "en": {
      "word": "move",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"move,\" in passage."
    },
    "ja": {
      "word": "move",
      "pronunciation": "move",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"move,\" no texto."
    },
    "fr": {
      "word": "move",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"move,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"move,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"move,\"."
  },
  "g1_produziram": {
    "pt": {
      "word": "produziram",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produziram\" na passagem."
    },
    "en": {
      "word": "produziram",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"produziram\" in passage."
    },
    "ja": {
      "word": "produziram",
      "pronunciation": "produziram",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produziram\" no texto."
    },
    "fr": {
      "word": "produziram",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"produziram\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"produziram\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"produziram\"."
  },
  "g1_suas": {
    "pt": {
      "word": "suas",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"suas\" na passagem."
    },
    "en": {
      "word": "suas",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"suas\" in passage."
    },
    "ja": {
      "word": "suas",
      "pronunciation": "suas",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"suas\" no texto."
    },
    "fr": {
      "word": "suas",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"suas\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"suas\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"suas\"."
  },
  "g1_esp\u00e9cies": {
    "pt": {
      "word": "esp\u00e9cies;",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"esp\u00e9cies;\" na passagem."
    },
    "en": {
      "word": "esp\u00e9cies",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"esp\u00e9cies;\" in passage."
    },
    "ja": {
      "word": "esp\u00e9cies",
      "pronunciation": "esp\u00e9cies",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"esp\u00e9cies;\" no texto."
    },
    "fr": {
      "word": "esp\u00e9cies",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"esp\u00e9cies;\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"esp\u00e9cies;\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"esp\u00e9cies;\"."
  },
  "g1_toda": {
    "pt": {
      "word": "toda",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"toda\" na passagem."
    },
    "en": {
      "word": "toda",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"toda\" in passage."
    },
    "ja": {
      "word": "toda",
      "pronunciation": "toda",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"toda\" no texto."
    },
    "fr": {
      "word": "toda",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"toda\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"toda\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"toda\"."
  },
  "g1_ave": {
    "pt": {
      "word": "ave",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ave\" na passagem."
    },
    "en": {
      "word": "ave",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"ave\" in passage."
    },
    "ja": {
      "word": "ave",
      "pronunciation": "ave",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ave\" no texto."
    },
    "fr": {
      "word": "ave",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"ave\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"ave\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"ave\"."
  },
  "g1_asas": {
    "pt": {
      "word": "asas",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"asas\" na passagem."
    },
    "en": {
      "word": "asas",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"asas\" in passage."
    },
    "ja": {
      "word": "asas",
      "pronunciation": "asas",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"asas\" no texto."
    },
    "fr": {
      "word": "asas",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"asas\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"asas\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"asas\"."
  },
  "g1_sea": {
    "pt": {
      "word": "sea",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sea\" na passagem."
    },
    "en": {
      "word": "sea",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"sea\" in passage."
    },
    "ja": {
      "word": "sea",
      "pronunciation": "sea",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sea\" no texto."
    },
    "fr": {
      "word": "sea",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"sea\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"sea\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"sea\"."
  },
  "g1_every": {
    "pt": {
      "word": "every",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"every\" na passagem."
    },
    "en": {
      "word": "every",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"every\" in passage."
    },
    "ja": {
      "word": "every",
      "pronunciation": "every",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"every\" no texto."
    },
    "fr": {
      "word": "every",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"every\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"every\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"every\"."
  },
  "g1_thing": {
    "pt": {
      "word": "thing",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"thing\" na passagem."
    },
    "en": {
      "word": "thing",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"thing\" in passage."
    },
    "ja": {
      "word": "thing",
      "pronunciation": "thing",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"thing\" no texto."
    },
    "fr": {
      "word": "thing",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"thing\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"thing\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"thing\"."
  },
  "g1_which": {
    "pt": {
      "word": "which",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"which\" na passagem."
    },
    "en": {
      "word": "which",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"which\" in passage."
    },
    "ja": {
      "word": "which",
      "pronunciation": "which",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"which\" no texto."
    },
    "fr": {
      "word": "which",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"which\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"which\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"which\"."
  },
  "g1_teems": {
    "pt": {
      "word": "teems",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"teems\" na passagem."
    },
    "en": {
      "word": "teems",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"teems\" in passage."
    },
    "ja": {
      "word": "teems",
      "pronunciation": "teems",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"teems\" no texto."
    },
    "fr": {
      "word": "teems",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"teems\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"teems\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"teems\"."
  },
  "g1_moves": {
    "pt": {
      "word": "moves",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"moves\" na passagem."
    },
    "en": {
      "word": "moves",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"moves\" in passage."
    },
    "ja": {
      "word": "moves",
      "pronunciation": "moves",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"moves\" no texto."
    },
    "fr": {
      "word": "moves",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"moves\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"moves\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"moves\"."
  },
  "g1_about": {
    "pt": {
      "word": "about",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"about\" na passagem."
    },
    "en": {
      "word": "about",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"about\" in passage."
    },
    "ja": {
      "word": "about",
      "pronunciation": "about",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"about\" no texto."
    },
    "fr": {
      "word": "about",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"about\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"about\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"about\"."
  },
  "g1_winged": {
    "pt": {
      "word": "winged",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"winged\" na passagem."
    },
    "en": {
      "word": "winged",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"winged\" in passage."
    },
    "ja": {
      "word": "winged",
      "pronunciation": "winged",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"winged\" no texto."
    },
    "fr": {
      "word": "winged",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"winged\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"winged\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"winged\"."
  },
  "g1_bird": {
    "pt": {
      "word": "bird",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"bird\" na passagem."
    },
    "en": {
      "word": "bird",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"bird\" in passage."
    },
    "ja": {
      "word": "bird",
      "pronunciation": "bird",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"bird\" no texto."
    },
    "fr": {
      "word": "bird",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"bird\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"bird\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"bird\"."
  },
  "g1_its": {
    "pt": {
      "word": "its",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"its\" na passagem."
    },
    "en": {
      "word": "its",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"its\" in passage."
    },
    "ja": {
      "word": "its",
      "pronunciation": "its",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"its\" no texto."
    },
    "fr": {
      "word": "its",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"its\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"its\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"its\"."
  },
  "g1_kind": {
    "pt": {
      "word": "kind",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"kind.\" na passagem."
    },
    "en": {
      "word": "kind.",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"kind.\" in passage."
    },
    "ja": {
      "word": "kind",
      "pronunciation": "kind",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"kind.\" no texto."
    },
    "fr": {
      "word": "kind",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"kind.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"kind.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"kind.\"."
  },
  "g1_\u7363\u3068": {
    "pt": {
      "word": "\u7363\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7363\u3068\" na passagem."
    },
    "en": {
      "word": "\u7363\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7363\u3068\" in passage."
    },
    "ja": {
      "word": "\u7363\u3068",
      "pronunciation": "\u7363\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7363\u3068\" no texto."
    },
    "fr": {
      "word": "\u7363\u3068",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7363\u3068\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7363\u3068\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7363\u3068\"."
  },
  "g1_\u6c34\u306b": {
    "pt": {
      "word": "\u6c34\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u6c34\u306b\" na passagem."
    },
    "en": {
      "word": "\u6c34\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u6c34\u306b\" in passage."
    },
    "ja": {
      "word": "\u6c34\u306b",
      "pronunciation": "\u6c34\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u6c34\u306b\" no texto."
    },
    "fr": {
      "word": "\u6c34\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u6c34\u306b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u6c34\u306b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u6c34\u306b\"."
  },
  "g1_\u7fa4\u304c\u308b": {
    "pt": {
      "word": "\u7fa4\u304c\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7fa4\u304c\u308b\" na passagem."
    },
    "en": {
      "word": "\u7fa4\u304c\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7fa4\u304c\u308b\" in passage."
    },
    "ja": {
      "word": "\u7fa4\u304c\u308b",
      "pronunciation": "\u7fa4\u304c\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7fa4\u304c\u308b\" no texto."
    },
    "fr": {
      "word": "\u7fa4\u304c\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7fa4\u304c\u308b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7fa4\u304c\u308b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7fa4\u304c\u308b\"."
  },
  "g1_\u3059\u3079\u3066": {
    "pt": {
      "word": "\u3059\u3079\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3059\u3079\u3066\" na passagem."
    },
    "en": {
      "word": "\u3059\u3079\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3059\u3079\u3066\" in passage."
    },
    "ja": {
      "word": "\u3059\u3079\u3066",
      "pronunciation": "\u3059\u3079\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3059\u3079\u3066\" no texto."
    },
    "fr": {
      "word": "\u3059\u3079\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3059\u3079\u3066\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3059\u3079\u3066\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3059\u3079\u3066\"."
  },
  "g1_\u52d5\u304f": {
    "pt": {
      "word": "\u52d5\u304f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u52d5\u304f\" na passagem."
    },
    "en": {
      "word": "\u52d5\u304f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u52d5\u304f\" in passage."
    },
    "ja": {
      "word": "\u52d5\u304f",
      "pronunciation": "\u52d5\u304f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u52d5\u304f\" no texto."
    },
    "fr": {
      "word": "\u52d5\u304f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u52d5\u304f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u52d5\u304f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u52d5\u304f\"."
  },
  "g1_\u5275\u9020\u3057": {
    "pt": {
      "word": "\u5275\u9020\u3057",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5275\u9020\u3057\" na passagem."
    },
    "en": {
      "word": "\u5275\u9020\u3057",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5275\u9020\u3057\" in passage."
    },
    "ja": {
      "word": "\u5275\u9020\u3057",
      "pronunciation": "\u5275\u9020\u3057",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5275\u9020\u3057\" no texto."
    },
    "fr": {
      "word": "\u5275\u9020\u3057",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5275\u9020\u3057\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5275\u9020\u3057\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5275\u9020\u3057\"."
  },
  "g1_\u7ffc\u306e\u3042\u308b": {
    "pt": {
      "word": "\u7ffc\u306e\u3042\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7ffc\u306e\u3042\u308b\" na passagem."
    },
    "en": {
      "word": "\u7ffc\u306e\u3042\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7ffc\u306e\u3042\u308b\" in passage."
    },
    "ja": {
      "word": "\u7ffc\u306e\u3042\u308b",
      "pronunciation": "\u7ffc\u306e\u3042\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7ffc\u306e\u3042\u308b\" no texto."
    },
    "fr": {
      "word": "\u7ffc\u306e\u3042\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7ffc\u306e\u3042\u308b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7ffc\u306e\u3042\u308b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7ffc\u306e\u3042\u308b\"."
  },
  "g1_\u5275\u9020\u3055\u308c\u305f": {
    "pt": {
      "word": "\u5275\u9020\u3055\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5275\u9020\u3055\u308c\u305f\" na passagem."
    },
    "en": {
      "word": "\u5275\u9020\u3055\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5275\u9020\u3055\u308c\u305f\" in passage."
    },
    "ja": {
      "word": "\u5275\u9020\u3055\u308c\u305f",
      "pronunciation": "\u5275\u9020\u3055\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5275\u9020\u3055\u308c\u305f\" no texto."
    },
    "fr": {
      "word": "\u5275\u9020\u3055\u308c\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5275\u9020\u3055\u308c\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5275\u9020\u3055\u308c\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5275\u9020\u3055\u308c\u305f\"."
  },
  "g1_tous": {
    "pt": {
      "word": "tous",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"tous\" na passagem."
    },
    "en": {
      "word": "tous",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"tous\" in passage."
    },
    "ja": {
      "word": "tous",
      "pronunciation": "tous",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"tous\" no texto."
    },
    "fr": {
      "word": "tous",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"tous\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"tous\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"tous\"."
  },
  "g1_meuvent": {
    "pt": {
      "word": "meuvent",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"meuvent\" na passagem."
    },
    "en": {
      "word": "meuvent",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"meuvent\" in passage."
    },
    "ja": {
      "word": "meuvent",
      "pronunciation": "meuvent",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"meuvent\" no texto."
    },
    "fr": {
      "word": "meuvent",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"meuvent\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"meuvent\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"meuvent\"."
  },
  "g1_produisirent": {
    "pt": {
      "word": "produisirent",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produisirent\" na passagem."
    },
    "en": {
      "word": "produisirent",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"produisirent\" in passage."
    },
    "ja": {
      "word": "produisirent",
      "pronunciation": "produisirent",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"produisirent\" no texto."
    },
    "fr": {
      "word": "produisirent",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"produisirent\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"produisirent\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"produisirent\"."
  },
  "g1_leurs": {
    "pt": {
      "word": "leurs",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"leurs\" na passagem."
    },
    "en": {
      "word": "leurs",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"leurs\" in passage."
    },
    "ja": {
      "word": "leurs",
      "pronunciation": "leurs",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"leurs\" no texto."
    },
    "fr": {
      "word": "leurs",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"leurs\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"leurs\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"leurs\"."
  },
  "g1_esp\u00e8ces": {
    "pt": {
      "word": "esp\u00e8ces",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"esp\u00e8ces;\" na passagem."
    },
    "en": {
      "word": "esp\u00e8ces",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"esp\u00e8ces;\" in passage."
    },
    "ja": {
      "word": "esp\u00e8ces",
      "pronunciation": "esp\u00e8ces",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"esp\u00e8ces;\" no texto."
    },
    "fr": {
      "word": "esp\u00e8ces;",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"esp\u00e8ces;\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"esp\u00e8ces;\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"esp\u00e8ces;\"."
  },
  "g1_tout": {
    "pt": {
      "word": "tout",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"tout\" na passagem."
    },
    "en": {
      "word": "tout",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"tout\" in passage."
    },
    "ja": {
      "word": "tout",
      "pronunciation": "tout",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"tout\" no texto."
    },
    "fr": {
      "word": "tout",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"tout\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"tout\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"tout\"."
  },
  "g1_oiseau": {
    "pt": {
      "word": "oiseau",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"oiseau\" na passagem."
    },
    "en": {
      "word": "oiseau",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"oiseau\" in passage."
    },
    "ja": {
      "word": "oiseau",
      "pronunciation": "oiseau",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"oiseau\" no texto."
    },
    "fr": {
      "word": "oiseau",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"oiseau\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"oiseau\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"oiseau\"."
  },
  "g1_ail\u00e9": {
    "pt": {
      "word": "ail\u00e9",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ail\u00e9\" na passagem."
    },
    "en": {
      "word": "ail\u00e9",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"ail\u00e9\" in passage."
    },
    "ja": {
      "word": "ail\u00e9",
      "pronunciation": "ail\u00e9",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ail\u00e9\" no texto."
    },
    "fr": {
      "word": "ail\u00e9",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"ail\u00e9\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"ail\u00e9\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"ail\u00e9\"."
  },
  "g1_dizendo": {
    "pt": {
      "word": "dizendo:",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dizendo:\" na passagem."
    },
    "en": {
      "word": "dizendo",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"dizendo:\" in passage."
    },
    "ja": {
      "word": "dizendo",
      "pronunciation": "dizendo",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dizendo:\" no texto."
    },
    "fr": {
      "word": "dizendo",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"dizendo:\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"dizendo:\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"dizendo:\"."
  },
  "g1_frutificai": {
    "pt": {
      "word": "Frutificai",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Frutificai\" na passagem."
    },
    "en": {
      "word": "frutificai",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Frutificai\" in passage."
    },
    "ja": {
      "word": "frutificai",
      "pronunciation": "frutificai",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Frutificai\" no texto."
    },
    "fr": {
      "word": "frutificai",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Frutificai\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Frutificai\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Frutificai\"."
  },
  "g1_multiplicai-vos": {
    "pt": {
      "word": "multiplicai-vos,",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"multiplicai-vos,\" na passagem."
    },
    "en": {
      "word": "multiplicai-vos",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"multiplicai-vos,\" in passage."
    },
    "ja": {
      "word": "multiplicai-vos",
      "pronunciation": "multiplicai-vos",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"multiplicai-vos,\" no texto."
    },
    "fr": {
      "word": "multiplicai-vos",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"multiplicai-vos,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"multiplicai-vos,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"multiplicai-vos,\"."
  },
  "g1_enchei": {
    "pt": {
      "word": "enchei",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"enchei\" na passagem."
    },
    "en": {
      "word": "enchei",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"enchei\" in passage."
    },
    "ja": {
      "word": "enchei",
      "pronunciation": "enchei",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"enchei\" no texto."
    },
    "fr": {
      "word": "enchei",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"enchei\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"enchei\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"enchei\"."
  },
  "g1_nos": {
    "pt": {
      "word": "nos",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"nos\" na passagem."
    },
    "en": {
      "word": "nos",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"nos\" in passage."
    },
    "ja": {
      "word": "nos",
      "pronunciation": "nos",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"nos\" no texto."
    },
    "fr": {
      "word": "nos",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"nos\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"nos\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"nos\"."
  },
  "g1_multipliquem": {
    "pt": {
      "word": "multipliquem",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"multipliquem\" na passagem."
    },
    "en": {
      "word": "multipliquem",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"multipliquem\" in passage."
    },
    "ja": {
      "word": "multipliquem",
      "pronunciation": "multipliquem",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"multipliquem\" no texto."
    },
    "fr": {
      "word": "multipliquem",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"multipliquem\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"multipliquem\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"multipliquem\"."
  },
  "g1_fruitful": {
    "pt": {
      "word": "fruitful",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fruitful\" na passagem."
    },
    "en": {
      "word": "fruitful",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"fruitful\" in passage."
    },
    "ja": {
      "word": "fruitful",
      "pronunciation": "fruitful",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fruitful\" no texto."
    },
    "fr": {
      "word": "fruitful",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"fruitful\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"fruitful\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"fruitful\"."
  },
  "g1_increase": {
    "pt": {
      "word": "increase",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"increase\" na passagem."
    },
    "en": {
      "word": "increase",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"increase\" in passage."
    },
    "ja": {
      "word": "increase",
      "pronunciation": "increase",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"increase\" no texto."
    },
    "fr": {
      "word": "increase",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"increase\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"increase\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"increase\"."
  },
  "g1_number": {
    "pt": {
      "word": "number",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"number\" na passagem."
    },
    "en": {
      "word": "number",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"number\" in passage."
    },
    "ja": {
      "word": "number",
      "pronunciation": "number",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"number\" no texto."
    },
    "fr": {
      "word": "number",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"number\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"number\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"number\"."
  },
  "g1_fill": {
    "pt": {
      "word": "fill",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fill\" na passagem."
    },
    "en": {
      "word": "fill",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"fill\" in passage."
    },
    "ja": {
      "word": "fill",
      "pronunciation": "fill",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fill\" no texto."
    },
    "fr": {
      "word": "fill",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"fill\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"fill\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"fill\"."
  },
  "g1_\u751f\u3081\u3088": {
    "pt": {
      "word": "\u751f\u3081\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u751f\u3081\u3088\" na passagem."
    },
    "en": {
      "word": "\u751f\u3081\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u751f\u3081\u3088\" in passage."
    },
    "ja": {
      "word": "\u751f\u3081\u3088",
      "pronunciation": "\u751f\u3081\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u751f\u3081\u3088\" no texto."
    },
    "fr": {
      "word": "\u751f\u3081\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u751f\u3081\u3088\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u751f\u3081\u3088\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u751f\u3081\u3088\"."
  },
  "g1_\u5897\u3048\u3088": {
    "pt": {
      "word": "\u5897\u3048\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5897\u3048\u3088\" na passagem."
    },
    "en": {
      "word": "\u5897\u3048\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5897\u3048\u3088\" in passage."
    },
    "ja": {
      "word": "\u5897\u3048\u3088",
      "pronunciation": "\u5897\u3048\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5897\u3048\u3088\" no texto."
    },
    "fr": {
      "word": "\u5897\u3048\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5897\u3048\u3088\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5897\u3048\u3088\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5897\u3048\u3088\"."
  },
  "g1_\u6e80\u3061\u3088": {
    "pt": {
      "word": "\u6e80\u3061\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u6e80\u3061\u3088\" na passagem."
    },
    "en": {
      "word": "\u6e80\u3061\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u6e80\u3061\u3088\" in passage."
    },
    "ja": {
      "word": "\u6e80\u3061\u3088",
      "pronunciation": "\u6e80\u3061\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u6e80\u3061\u3088\" no texto."
    },
    "fr": {
      "word": "\u6e80\u3061\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u6e80\u3061\u3088\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u6e80\u3061\u3088\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u6e80\u3061\u3088\"."
  },
  "g1_disant": {
    "pt": {
      "word": "disant",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"disant:\" na passagem."
    },
    "en": {
      "word": "disant",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"disant:\" in passage."
    },
    "ja": {
      "word": "disant",
      "pronunciation": "disant",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"disant:\" no texto."
    },
    "fr": {
      "word": "disant:",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"disant:\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"disant:\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"disant:\"."
  },
  "g1_soyez": {
    "pt": {
      "word": "soyez",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Soyez\" na passagem."
    },
    "en": {
      "word": "soyez",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Soyez\" in passage."
    },
    "ja": {
      "word": "soyez",
      "pronunciation": "soyez",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Soyez\" no texto."
    },
    "fr": {
      "word": "Soyez",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Soyez\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Soyez\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Soyez\"."
  },
  "g1_f\u00e9conds": {
    "pt": {
      "word": "f\u00e9conds",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"f\u00e9conds,\" na passagem."
    },
    "en": {
      "word": "f\u00e9conds",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"f\u00e9conds,\" in passage."
    },
    "ja": {
      "word": "f\u00e9conds",
      "pronunciation": "f\u00e9conds",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"f\u00e9conds,\" no texto."
    },
    "fr": {
      "word": "f\u00e9conds,",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"f\u00e9conds,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"f\u00e9conds,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"f\u00e9conds,\"."
  },
  "g1_multipliez": {
    "pt": {
      "word": "multipliez",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"multipliez,\" na passagem."
    },
    "en": {
      "word": "multipliez",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"multipliez,\" in passage."
    },
    "ja": {
      "word": "multipliez",
      "pronunciation": "multipliez",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"multipliez,\" no texto."
    },
    "fr": {
      "word": "multipliez,",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"multipliez,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"multipliez,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"multipliez,\"."
  },
  "g1_remplissez": {
    "pt": {
      "word": "remplissez",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"remplissez\" na passagem."
    },
    "en": {
      "word": "remplissez",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"remplissez\" in passage."
    },
    "ja": {
      "word": "remplissez",
      "pronunciation": "remplissez",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"remplissez\" no texto."
    },
    "fr": {
      "word": "remplissez",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"remplissez\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"remplissez\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"remplissez\"."
  },
  "g1_multiplient": {
    "pt": {
      "word": "multiplient",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"multiplient\" na passagem."
    },
    "en": {
      "word": "multiplient",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"multiplient\" in passage."
    },
    "ja": {
      "word": "multiplient",
      "pronunciation": "multiplient",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"multiplient\" no texto."
    },
    "fr": {
      "word": "multiplient",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"multiplient\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"multiplient\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"multiplient\"."
  },
  "g1_quinto": {
    "pt": {
      "word": "quinto.",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"quinto.\" na passagem."
    },
    "en": {
      "word": "quinto",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"quinto.\" in passage."
    },
    "ja": {
      "word": "quinto",
      "pronunciation": "quinto",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"quinto.\" no texto."
    },
    "fr": {
      "word": "quinto",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"quinto.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"quinto.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"quinto.\"."
  },
  "g1_fifth": {
    "pt": {
      "word": "fifth",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fifth\" na passagem."
    },
    "en": {
      "word": "fifth",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"fifth\" in passage."
    },
    "ja": {
      "word": "fifth",
      "pronunciation": "fifth",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fifth\" no texto."
    },
    "fr": {
      "word": "fifth",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"fifth\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"fifth\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"fifth\"."
  },
  "g1_cinqui\u00e8me": {
    "pt": {
      "word": "cinqui\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"cinqui\u00e8me\" na passagem."
    },
    "en": {
      "word": "cinqui\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"cinqui\u00e8me\" in passage."
    },
    "ja": {
      "word": "cinqui\u00e8me",
      "pronunciation": "cinqui\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"cinqui\u00e8me\" no texto."
    },
    "fr": {
      "word": "cinqui\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"cinqui\u00e8me\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"cinqui\u00e8me\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"cinqui\u00e8me\"."
  },
  "g1_gado": {
    "pt": {
      "word": "gado,",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"gado,\" na passagem."
    },
    "en": {
      "word": "gado",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"gado,\" in passage."
    },
    "ja": {
      "word": "gado",
      "pronunciation": "gado",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"gado,\" no texto."
    },
    "fr": {
      "word": "gado",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"gado,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"gado,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"gado,\"."
  },
  "g1_r\u00e9pteis": {
    "pt": {
      "word": "r\u00e9pteis",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"r\u00e9pteis\" na passagem."
    },
    "en": {
      "word": "r\u00e9pteis",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"r\u00e9pteis\" in passage."
    },
    "ja": {
      "word": "r\u00e9pteis",
      "pronunciation": "r\u00e9pteis",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"r\u00e9pteis\" no texto."
    },
    "fr": {
      "word": "r\u00e9pteis",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"r\u00e9pteis\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"r\u00e9pteis\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"r\u00e9pteis\"."
  },
  "g1_feras": {
    "pt": {
      "word": "feras",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"feras\" na passagem."
    },
    "en": {
      "word": "feras",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"feras\" in passage."
    },
    "ja": {
      "word": "feras",
      "pronunciation": "feras",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"feras\" no texto."
    },
    "fr": {
      "word": "feras",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"feras\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"feras\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"feras\"."
  },
  "g1_along": {
    "pt": {
      "word": "along",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"along\" na passagem."
    },
    "en": {
      "word": "along",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"along\" in passage."
    },
    "ja": {
      "word": "along",
      "pronunciation": "along",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"along\" no texto."
    },
    "fr": {
      "word": "along",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"along\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"along\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"along\"."
  },
  "g1_wild": {
    "pt": {
      "word": "wild",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"wild\" na passagem."
    },
    "en": {
      "word": "wild",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"wild\" in passage."
    },
    "ja": {
      "word": "wild",
      "pronunciation": "wild",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"wild\" no texto."
    },
    "fr": {
      "word": "wild",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"wild\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"wild\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"wild\"."
  },
  "g1_each": {
    "pt": {
      "word": "each",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"each\" na passagem."
    },
    "en": {
      "word": "each",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"each\" in passage."
    },
    "ja": {
      "word": "each",
      "pronunciation": "each",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"each\" no texto."
    },
    "fr": {
      "word": "each",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"each\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"each\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"each\"."
  },
  "g1_\u751f\u304d\u7269\u3092": {
    "pt": {
      "word": "\u751f\u304d\u7269\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u751f\u304d\u7269\u3092\" na passagem."
    },
    "en": {
      "word": "\u751f\u304d\u7269\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u751f\u304d\u7269\u3092\" in passage."
    },
    "ja": {
      "word": "\u751f\u304d\u7269\u3092",
      "pronunciation": "\u751f\u304d\u7269\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u751f\u304d\u7269\u3092\" no texto."
    },
    "fr": {
      "word": "\u751f\u304d\u7269\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u751f\u304d\u7269\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u751f\u304d\u7269\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u751f\u304d\u7269\u3092\"."
  },
  "g1_\u5bb6\u755c\u3084": {
    "pt": {
      "word": "\u5bb6\u755c\u3084",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5bb6\u755c\u3084\" na passagem."
    },
    "en": {
      "word": "\u5bb6\u755c\u3084",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5bb6\u755c\u3084\" in passage."
    },
    "ja": {
      "word": "\u5bb6\u755c\u3084",
      "pronunciation": "\u5bb6\u755c\u3084",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5bb6\u755c\u3084\" no texto."
    },
    "fr": {
      "word": "\u5bb6\u755c\u3084",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5bb6\u755c\u3084\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5bb6\u755c\u3084\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5bb6\u755c\u3084\"."
  },
  "g1_\u306f\u3046\u3082\u306e": {
    "pt": {
      "word": "\u306f\u3046\u3082\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u306f\u3046\u3082\u306e\" na passagem."
    },
    "en": {
      "word": "\u306f\u3046\u3082\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u306f\u3046\u3082\u306e\" in passage."
    },
    "ja": {
      "word": "\u306f\u3046\u3082\u306e",
      "pronunciation": "\u306f\u3046\u3082\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u306f\u3046\u3082\u306e\" no texto."
    },
    "fr": {
      "word": "\u306f\u3046\u3082\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u306f\u3046\u3082\u306e\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u306f\u3046\u3082\u306e\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u306f\u3046\u3082\u306e\"."
  },
  "g1_\u7363\u3092": {
    "pt": {
      "word": "\u7363\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7363\u3092\" na passagem."
    },
    "en": {
      "word": "\u7363\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7363\u3092\" in passage."
    },
    "ja": {
      "word": "\u7363\u3092",
      "pronunciation": "\u7363\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7363\u3092\" no texto."
    },
    "fr": {
      "word": "\u7363\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7363\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7363\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7363\u3092\"."
  },
  "g1_reptiles": {
    "pt": {
      "word": "reptiles",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"reptiles\" na passagem."
    },
    "en": {
      "word": "reptiles",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"reptiles\" in passage."
    },
    "ja": {
      "word": "reptiles",
      "pronunciation": "reptiles",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"reptiles\" no texto."
    },
    "fr": {
      "word": "reptiles",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"reptiles\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"reptiles\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"reptiles\"."
  },
  "g1_terrestres": {
    "pt": {
      "word": "terrestres",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"terrestres\" na passagem."
    },
    "en": {
      "word": "terrestres",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"terrestres\" in passage."
    },
    "ja": {
      "word": "terrestres",
      "pronunciation": "terrestres",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"terrestres\" no texto."
    },
    "fr": {
      "word": "terrestres",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"terrestres\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"terrestres\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"terrestres\"."
  },
  "g1_r\u00e9ptil": {
    "pt": {
      "word": "r\u00e9ptil",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"r\u00e9ptil\" na passagem."
    },
    "en": {
      "word": "r\u00e9ptil",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"r\u00e9ptil\" in passage."
    },
    "ja": {
      "word": "r\u00e9ptil",
      "pronunciation": "r\u00e9ptil",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"r\u00e9ptil\" no texto."
    },
    "fr": {
      "word": "r\u00e9ptil",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"r\u00e9ptil\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"r\u00e9ptil\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"r\u00e9ptil\"."
  },
  "g1_all": {
    "pt": {
      "word": "all",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"all\" na passagem."
    },
    "en": {
      "word": "all",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"all\" in passage."
    },
    "ja": {
      "word": "all",
      "pronunciation": "all",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"all\" no texto."
    },
    "fr": {
      "word": "all",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"all\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"all\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"all\"."
  },
  "g1_\u5bb6\u755c\u3092": {
    "pt": {
      "word": "\u5bb6\u755c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5bb6\u755c\u3092\" na passagem."
    },
    "en": {
      "word": "\u5bb6\u755c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5bb6\u755c\u3092\" in passage."
    },
    "ja": {
      "word": "\u5bb6\u755c\u3092",
      "pronunciation": "\u5bb6\u755c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5bb6\u755c\u3092\" no texto."
    },
    "fr": {
      "word": "\u5bb6\u755c\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5bb6\u755c\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5bb6\u755c\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5bb6\u755c\u3092\"."
  },
  "g1_\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u305d\u308c\u305e\u308c\u306e": {
    "pt": {
      "word": "\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u305d\u308c\u305e\u308c\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u305d\u308c\u305e\u308c\u306e\" na passagem."
    },
    "en": {
      "word": "\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u305d\u308c\u305e\u308c\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u305d\u308c\u305e\u308c\u306e\" in passage."
    },
    "ja": {
      "word": "\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u305d\u308c\u305e\u308c\u306e",
      "pronunciation": "\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u305d\u308c\u305e\u308c\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u305d\u308c\u305e\u308c\u306e\" no texto."
    },
    "fr": {
      "word": "\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u305d\u308c\u305e\u308c\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u305d\u308c\u305e\u308c\u306e\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u305d\u308c\u305e\u308c\u306e\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u305d\u308c\u305e\u308c\u306e\"."
  },
  "g1_fa\u00e7amos": {
    "pt": {
      "word": "Fa\u00e7amos",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Fa\u00e7amos\" na passagem."
    },
    "en": {
      "word": "fa\u00e7amos",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Fa\u00e7amos\" in passage."
    },
    "ja": {
      "word": "fa\u00e7amos",
      "pronunciation": "fa\u00e7amos",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Fa\u00e7amos\" no texto."
    },
    "fr": {
      "word": "fa\u00e7amos",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Fa\u00e7amos\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Fa\u00e7amos\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Fa\u00e7amos\"."
  },
  "g1_nossa": {
    "pt": {
      "word": "nossa",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"nossa\" na passagem."
    },
    "en": {
      "word": "nossa",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"nossa\" in passage."
    },
    "ja": {
      "word": "nossa",
      "pronunciation": "nossa",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"nossa\" no texto."
    },
    "fr": {
      "word": "nossa",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"nossa\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"nossa\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"nossa\"."
  },
  "g1_semelhan\u00e7a": {
    "pt": {
      "word": "semelhan\u00e7a;",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"semelhan\u00e7a;\" na passagem."
    },
    "en": {
      "word": "semelhan\u00e7a",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"semelhan\u00e7a;\" in passage."
    },
    "ja": {
      "word": "semelhan\u00e7a",
      "pronunciation": "semelhan\u00e7a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"semelhan\u00e7a;\" no texto."
    },
    "fr": {
      "word": "semelhan\u00e7a",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"semelhan\u00e7a;\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"semelhan\u00e7a;\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"semelhan\u00e7a;\"."
  },
  "g1_domine": {
    "pt": {
      "word": "domine",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"domine\" na passagem."
    },
    "en": {
      "word": "domine",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"domine\" in passage."
    },
    "ja": {
      "word": "domine",
      "pronunciation": "domine",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"domine\" no texto."
    },
    "fr": {
      "word": "domine",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"domine\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"domine\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"domine\"."
  },
  "g1_mar": {
    "pt": {
      "word": "mar,",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"mar,\" na passagem."
    },
    "en": {
      "word": "mar",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"mar,\" in passage."
    },
    "ja": {
      "word": "mar",
      "pronunciation": "mar",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"mar,\" no texto."
    },
    "fr": {
      "word": "mar",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"mar,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"mar,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"mar,\"."
  },
  "g1_us": {
    "pt": {
      "word": "us",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"us\" na passagem."
    },
    "en": {
      "word": "us",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"us\" in passage."
    },
    "ja": {
      "word": "us",
      "pronunciation": "us",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"us\" no texto."
    },
    "fr": {
      "word": "us",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"us\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"us\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"us\"."
  },
  "g1_make": {
    "pt": {
      "word": "make",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"make\" na passagem."
    },
    "en": {
      "word": "make",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"make\" in passage."
    },
    "ja": {
      "word": "make",
      "pronunciation": "make",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"make\" no texto."
    },
    "fr": {
      "word": "make",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"make\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"make\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"make\"."
  },
  "g1_our": {
    "pt": {
      "word": "our",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"our\" na passagem."
    },
    "en": {
      "word": "our",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"our\" in passage."
    },
    "ja": {
      "word": "our",
      "pronunciation": "our",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"our\" no texto."
    },
    "fr": {
      "word": "our",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"our\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"our\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"our\"."
  },
  "g1_likeness": {
    "pt": {
      "word": "likeness",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"likeness,\" na passagem."
    },
    "en": {
      "word": "likeness,",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"likeness,\" in passage."
    },
    "ja": {
      "word": "likeness",
      "pronunciation": "likeness",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"likeness,\" no texto."
    },
    "fr": {
      "word": "likeness",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"likeness,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"likeness,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"likeness,\"."
  },
  "g1_they": {
    "pt": {
      "word": "they",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"they\" na passagem."
    },
    "en": {
      "word": "they",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"they\" in passage."
    },
    "ja": {
      "word": "they",
      "pronunciation": "they",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"they\" no texto."
    },
    "fr": {
      "word": "they",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"they\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"they\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"they\"."
  },
  "g1_may": {
    "pt": {
      "word": "may",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"may\" na passagem."
    },
    "en": {
      "word": "may",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"may\" in passage."
    },
    "ja": {
      "word": "may",
      "pronunciation": "may",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"may\" no texto."
    },
    "fr": {
      "word": "may",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"may\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"may\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"may\"."
  },
  "g1_rule": {
    "pt": {
      "word": "rule",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"rule\" na passagem."
    },
    "en": {
      "word": "rule",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"rule\" in passage."
    },
    "ja": {
      "word": "rule",
      "pronunciation": "rule",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"rule\" no texto."
    },
    "fr": {
      "word": "rule",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"rule\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"rule\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"rule\"."
  },
  "g1_\u3055\u3042": {
    "pt": {
      "word": "\u3055\u3042",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3055\u3042\" na passagem."
    },
    "en": {
      "word": "\u3055\u3042",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3055\u3042\" in passage."
    },
    "ja": {
      "word": "\u3055\u3042",
      "pronunciation": "\u3055\u3042",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3055\u3042\" no texto."
    },
    "fr": {
      "word": "\u3055\u3042",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3055\u3042\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3055\u3042\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3055\u3042\"."
  },
  "g1_\u3092\u308f\u308c\u308f\u308c\u306e\u306e\u304b\u305f\u3061\u3068\u3057\u3066": {
    "pt": {
      "word": "\u3092\u308f\u308c\u308f\u308c\u306e\u306e\u304b\u305f\u3061\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3092\u308f\u308c\u308f\u308c\u306e\u306e\u304b\u305f\u3061\u3068\u3057\u3066\" na passagem."
    },
    "en": {
      "word": "\u3092\u308f\u308c\u308f\u308c\u306e\u306e\u304b\u305f\u3061\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3092\u308f\u308c\u308f\u308c\u306e\u306e\u304b\u305f\u3061\u3068\u3057\u3066\" in passage."
    },
    "ja": {
      "word": "\u3092\u308f\u308c\u308f\u308c\u306e\u306e\u304b\u305f\u3061\u3068\u3057\u3066",
      "pronunciation": "\u3092\u308f\u308c\u308f\u308c\u306e\u306e\u304b\u305f\u3061\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3092\u308f\u308c\u308f\u308c\u306e\u306e\u304b\u305f\u3061\u3068\u3057\u3066\" no texto."
    },
    "fr": {
      "word": "\u3092\u308f\u308c\u308f\u308c\u306e\u306e\u304b\u305f\u3061\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3092\u308f\u308c\u308f\u308c\u306e\u306e\u304b\u305f\u3061\u3068\u3057\u3066\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3092\u308f\u308c\u308f\u308c\u306e\u306e\u304b\u305f\u3061\u3068\u3057\u3066\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3092\u308f\u308c\u308f\u308c\u306e\u306e\u304b\u305f\u3061\u3068\u3057\u3066\"."
  },
  "g1_\u308f\u308c\u308f\u308c\u306e\u306e": {
    "pt": {
      "word": "\u308f\u308c\u308f\u308c\u306e\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u308f\u308c\u308f\u308c\u306e\u306e\" na passagem."
    },
    "en": {
      "word": "\u308f\u308c\u308f\u308c\u306e\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u308f\u308c\u308f\u308c\u306e\u306e\" in passage."
    },
    "ja": {
      "word": "\u308f\u308c\u308f\u308c\u306e\u306e",
      "pronunciation": "\u308f\u308c\u308f\u308c\u306e\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u308f\u308c\u308f\u308c\u306e\u306e\" no texto."
    },
    "fr": {
      "word": "\u308f\u308c\u308f\u308c\u306e\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u308f\u308c\u308f\u308c\u306e\u306e\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u308f\u308c\u308f\u308c\u306e\u306e\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u308f\u308c\u308f\u308c\u306e\u306e\"."
  },
  "g1_\u306b": {
    "pt": {
      "word": "\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u306b\" na passagem."
    },
    "en": {
      "word": "\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u306b\" in passage."
    },
    "ja": {
      "word": "\u306b",
      "pronunciation": "\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u306b\" no texto."
    },
    "fr": {
      "word": "\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u306b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u306b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u306b\"."
  },
  "g1_\u9020\u308d\u3046": {
    "pt": {
      "word": "\u9020\u308d\u3046",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u9020\u308d\u3046\" na passagem."
    },
    "en": {
      "word": "\u9020\u308d\u3046",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u9020\u308d\u3046\" in passage."
    },
    "ja": {
      "word": "\u9020\u308d\u3046",
      "pronunciation": "\u9020\u308d\u3046",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u9020\u308d\u3046\" no texto."
    },
    "fr": {
      "word": "\u9020\u308d\u3046",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u9020\u308d\u3046\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u9020\u308d\u3046\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u9020\u308d\u3046\"."
  },
  "g1_\u5f7c\u3089\u306b": {
    "pt": {
      "word": "\u5f7c\u3089\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5f7c\u3089\u306b\" na passagem."
    },
    "en": {
      "word": "\u5f7c\u3089\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5f7c\u3089\u306b\" in passage."
    },
    "ja": {
      "word": "\u5f7c\u3089\u306b",
      "pronunciation": "\u5f7c\u3089\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5f7c\u3089\u306b\" no texto."
    },
    "fr": {
      "word": "\u5f7c\u3089\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5f7c\u3089\u306b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5f7c\u3089\u306b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5f7c\u3089\u306b\"."
  },
  "g1_\u5168\u4f53": {
    "pt": {
      "word": "\u5168\u4f53",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5168\u4f53\" na passagem."
    },
    "en": {
      "word": "\u5168\u4f53",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5168\u4f53\" in passage."
    },
    "ja": {
      "word": "\u5168\u4f53",
      "pronunciation": "\u5168\u4f53",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5168\u4f53\" no texto."
    },
    "fr": {
      "word": "\u5168\u4f53",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5168\u4f53\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5168\u4f53\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5168\u4f53\"."
  },
  "g1_\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092": {
    "pt": {
      "word": "\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\" na passagem."
    },
    "en": {
      "word": "\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\" in passage."
    },
    "ja": {
      "word": "\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092",
      "pronunciation": "\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\" no texto."
    },
    "fr": {
      "word": "\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\"."
  },
  "g1_\u6cbb\u3081\u3055\u305b\u3088\u3046": {
    "pt": {
      "word": "\u6cbb\u3081\u3055\u305b\u3088\u3046",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u6cbb\u3081\u3055\u305b\u3088\u3046\" na passagem."
    },
    "en": {
      "word": "\u6cbb\u3081\u3055\u305b\u3088\u3046",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u6cbb\u3081\u3055\u305b\u3088\u3046\" in passage."
    },
    "ja": {
      "word": "\u6cbb\u3081\u3055\u305b\u3088\u3046",
      "pronunciation": "\u6cbb\u3081\u3055\u305b\u3088\u3046",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u6cbb\u3081\u3055\u305b\u3088\u3046\" no texto."
    },
    "fr": {
      "word": "\u6cbb\u3081\u3055\u305b\u3088\u3046",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u6cbb\u3081\u3055\u305b\u3088\u3046\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u6cbb\u3081\u3055\u305b\u3088\u3046\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u6cbb\u3081\u3055\u305b\u3088\u3046\"."
  },
  "g1_faisons": {
    "pt": {
      "word": "faisons",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Faisons\" na passagem."
    },
    "en": {
      "word": "faisons",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Faisons\" in passage."
    },
    "ja": {
      "word": "faisons",
      "pronunciation": "faisons",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Faisons\" no texto."
    },
    "fr": {
      "word": "Faisons",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Faisons\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Faisons\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Faisons\"."
  },
  "g1_notre": {
    "pt": {
      "word": "notre",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"notre\" na passagem."
    },
    "en": {
      "word": "notre",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"notre\" in passage."
    },
    "ja": {
      "word": "notre",
      "pronunciation": "notre",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"notre\" no texto."
    },
    "fr": {
      "word": "notre",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"notre\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"notre\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"notre\"."
  },
  "g1_ressemblance": {
    "pt": {
      "word": "ressemblance",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ressemblance,\" na passagem."
    },
    "en": {
      "word": "ressemblance",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"ressemblance,\" in passage."
    },
    "ja": {
      "word": "ressemblance",
      "pronunciation": "ressemblance",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ressemblance,\" no texto."
    },
    "fr": {
      "word": "ressemblance,",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"ressemblance,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"ressemblance,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"ressemblance,\"."
  },
  "g1_mer": {
    "pt": {
      "word": "mer",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"mer,\" na passagem."
    },
    "en": {
      "word": "mer",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"mer,\" in passage."
    },
    "ja": {
      "word": "mer",
      "pronunciation": "mer",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"mer,\" no texto."
    },
    "fr": {
      "word": "mer,",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"mer,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"mer,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"mer,\"."
  },
  "g1_toute": {
    "pt": {
      "word": "toute",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"toute\" na passagem."
    },
    "en": {
      "word": "toute",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"toute\" in passage."
    },
    "ja": {
      "word": "toute",
      "pronunciation": "toute",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"toute\" no texto."
    },
    "fr": {
      "word": "toute",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"toute\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"toute\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"toute\"."
  },
  "g1_rampent": {
    "pt": {
      "word": "rampent",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"rampent\" na passagem."
    },
    "en": {
      "word": "rampent",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"rampent\" in passage."
    },
    "ja": {
      "word": "rampent",
      "pronunciation": "rampent",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"rampent\" no texto."
    },
    "fr": {
      "word": "rampent",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"rampent\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"rampent\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"rampent\"."
  },
  "g1_mulher": {
    "pt": {
      "word": "mulher",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"mulher\" na passagem."
    },
    "en": {
      "word": "mulher",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"mulher\" in passage."
    },
    "ja": {
      "word": "mulher",
      "pronunciation": "mulher",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"mulher\" no texto."
    },
    "fr": {
      "word": "mulher",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"mulher\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"mulher\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"mulher\"."
  },
  "g1_his": {
    "pt": {
      "word": "his",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"his\" na passagem."
    },
    "en": {
      "word": "his",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"his\" in passage."
    },
    "ja": {
      "word": "his",
      "pronunciation": "his",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"his\" no texto."
    },
    "fr": {
      "word": "his",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"his\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"his\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"his\"."
  },
  "g1_own": {
    "pt": {
      "word": "own",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"own\" na passagem."
    },
    "en": {
      "word": "own",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"own\" in passage."
    },
    "ja": {
      "word": "own",
      "pronunciation": "own",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"own\" no texto."
    },
    "fr": {
      "word": "own",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"own\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"own\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"own\"."
  },
  "g1_male": {
    "pt": {
      "word": "male",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"male\" na passagem."
    },
    "en": {
      "word": "male",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"male\" in passage."
    },
    "ja": {
      "word": "male",
      "pronunciation": "male",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"male\" no texto."
    },
    "fr": {
      "word": "male",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"male\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"male\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"male\"."
  },
  "g1_female": {
    "pt": {
      "word": "female",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"female\" na passagem."
    },
    "en": {
      "word": "female",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"female\" in passage."
    },
    "ja": {
      "word": "female",
      "pronunciation": "female",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"female\" no texto."
    },
    "fr": {
      "word": "female",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"female\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"female\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"female\"."
  },
  "g1_\u3092\u3054": {
    "pt": {
      "word": "\u3092\u3054",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3092\u3054\" na passagem."
    },
    "en": {
      "word": "\u3092\u3054",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3092\u3054\" in passage."
    },
    "ja": {
      "word": "\u3092\u3054",
      "pronunciation": "\u3092\u3054",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3092\u3054\" no texto."
    },
    "fr": {
      "word": "\u3092\u3054",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3092\u3054\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3092\u3054\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3092\u3054\"."
  },
  "g1_\u81ea\u8eab\u306e\u304b\u305f\u3061\u3068\u3057\u3066": {
    "pt": {
      "word": "\u81ea\u8eab\u306e\u304b\u305f\u3061\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u81ea\u8eab\u306e\u304b\u305f\u3061\u3068\u3057\u3066\" na passagem."
    },
    "en": {
      "word": "\u81ea\u8eab\u306e\u304b\u305f\u3061\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u81ea\u8eab\u306e\u304b\u305f\u3061\u3068\u3057\u3066\" in passage."
    },
    "ja": {
      "word": "\u81ea\u8eab\u306e\u304b\u305f\u3061\u3068\u3057\u3066",
      "pronunciation": "\u81ea\u8eab\u306e\u304b\u305f\u3061\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u81ea\u8eab\u306e\u304b\u305f\u3061\u3068\u3057\u3066\" no texto."
    },
    "fr": {
      "word": "\u81ea\u8eab\u306e\u304b\u305f\u3061\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u81ea\u8eab\u306e\u304b\u305f\u3061\u3068\u3057\u3066\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u81ea\u8eab\u306e\u304b\u305f\u3061\u3068\u3057\u3066\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u81ea\u8eab\u306e\u304b\u305f\u3061\u3068\u3057\u3066\"."
  },
  "g1_\u304b\u305f\u3061\u3068\u3057\u3066": {
    "pt": {
      "word": "\u304b\u305f\u3061\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u304b\u305f\u3061\u3068\u3057\u3066\" na passagem."
    },
    "en": {
      "word": "\u304b\u305f\u3061\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u304b\u305f\u3061\u3068\u3057\u3066\" in passage."
    },
    "ja": {
      "word": "\u304b\u305f\u3061\u3068\u3057\u3066",
      "pronunciation": "\u304b\u305f\u3061\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u304b\u305f\u3061\u3068\u3057\u3066\" no texto."
    },
    "fr": {
      "word": "\u304b\u305f\u3061\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u304b\u305f\u3061\u3068\u3057\u3066\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u304b\u305f\u3061\u3068\u3057\u3066\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u304b\u305f\u3061\u3068\u3057\u3066\"."
  },
  "g1_\u7537\u3068\u5973": {
    "pt": {
      "word": "\u7537\u3068\u5973",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7537\u3068\u5973\" na passagem."
    },
    "en": {
      "word": "\u7537\u3068\u5973",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7537\u3068\u5973\" in passage."
    },
    "ja": {
      "word": "\u7537\u3068\u5973",
      "pronunciation": "\u7537\u3068\u5973",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7537\u3068\u5973\" no texto."
    },
    "fr": {
      "word": "\u7537\u3068\u5973",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7537\u3068\u5973\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7537\u3068\u5973\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7537\u3068\u5973\"."
  },
  "g1_\u5f7c\u3089\u3092": {
    "pt": {
      "word": "\u5f7c\u3089\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5f7c\u3089\u3092\" na passagem."
    },
    "en": {
      "word": "\u5f7c\u3089\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5f7c\u3089\u3092\" in passage."
    },
    "ja": {
      "word": "\u5f7c\u3089\u3092",
      "pronunciation": "\u5f7c\u3089\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5f7c\u3089\u3092\" no texto."
    },
    "fr": {
      "word": "\u5f7c\u3089\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5f7c\u3089\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5f7c\u3089\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5f7c\u3089\u3092\"."
  },
  "g1_femme": {
    "pt": {
      "word": "femme",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"femme.\" na passagem."
    },
    "en": {
      "word": "femme",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"femme.\" in passage."
    },
    "ja": {
      "word": "femme",
      "pronunciation": "femme",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"femme.\" no texto."
    },
    "fr": {
      "word": "femme.",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"femme.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"femme.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"femme.\"."
  },
  "g1_lhes": {
    "pt": {
      "word": "lhes",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"lhes\" na passagem."
    },
    "en": {
      "word": "lhes",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"lhes\" in passage."
    },
    "ja": {
      "word": "lhes",
      "pronunciation": "lhes",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"lhes\" no texto."
    },
    "fr": {
      "word": "lhes",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"lhes\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"lhes\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"lhes\"."
  },
  "g1_sujeitai-a": {
    "pt": {
      "word": "sujeitai-a;",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sujeitai-a;\" na passagem."
    },
    "en": {
      "word": "sujeitai-a",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"sujeitai-a;\" in passage."
    },
    "ja": {
      "word": "sujeitai-a",
      "pronunciation": "sujeitai-a",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sujeitai-a;\" no texto."
    },
    "fr": {
      "word": "sujeitai-a",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"sujeitai-a;\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"sujeitai-a;\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"sujeitai-a;\"."
  },
  "g1_dominai": {
    "pt": {
      "word": "dominai",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dominai\" na passagem."
    },
    "en": {
      "word": "dominai",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"dominai\" in passage."
    },
    "ja": {
      "word": "dominai",
      "pronunciation": "dominai",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dominai\" no texto."
    },
    "fr": {
      "word": "dominai",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"dominai\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"dominai\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"dominai\"."
  },
  "g1_animal": {
    "pt": {
      "word": "animal",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"animal\" na passagem."
    },
    "en": {
      "word": "animal",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"animal\" in passage."
    },
    "ja": {
      "word": "animal",
      "pronunciation": "animal",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"animal\" no texto."
    },
    "fr": {
      "word": "animal",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"animal\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"animal\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"animal\"."
  },
  "g1_subdue": {
    "pt": {
      "word": "subdue",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"subdue\" na passagem."
    },
    "en": {
      "word": "subdue",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"subdue\" in passage."
    },
    "ja": {
      "word": "subdue",
      "pronunciation": "subdue",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"subdue\" no texto."
    },
    "fr": {
      "word": "subdue",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"subdue\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"subdue\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"subdue\"."
  },
  "g1_creature": {
    "pt": {
      "word": "creature",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"creature\" na passagem."
    },
    "en": {
      "word": "creature",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"creature\" in passage."
    },
    "ja": {
      "word": "creature",
      "pronunciation": "creature",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"creature\" no texto."
    },
    "fr": {
      "word": "creature",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"creature\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"creature\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"creature\"."
  },
  "g1_\u5f93\u3048\u3088": {
    "pt": {
      "word": "\u5f93\u3048\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5f93\u3048\u3088\" na passagem."
    },
    "en": {
      "word": "\u5f93\u3048\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5f93\u3048\u3088\" in passage."
    },
    "ja": {
      "word": "\u5f93\u3048\u3088",
      "pronunciation": "\u5f93\u3048\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5f93\u3048\u3088\" no texto."
    },
    "fr": {
      "word": "\u5f93\u3048\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5f93\u3048\u3088\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5f93\u3048\u3088\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5f93\u3048\u3088\"."
  },
  "g1_\u306f\u3046\u3059\u3079\u3066\u306e": {
    "pt": {
      "word": "\u306f\u3046\u3059\u3079\u3066\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u306f\u3046\u3059\u3079\u3066\u306e\" na passagem."
    },
    "en": {
      "word": "\u306f\u3046\u3059\u3079\u3066\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u306f\u3046\u3059\u3079\u3066\u306e\" in passage."
    },
    "ja": {
      "word": "\u306f\u3046\u3059\u3079\u3066\u306e",
      "pronunciation": "\u306f\u3046\u3059\u3079\u3066\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u306f\u3046\u3059\u3079\u3066\u306e\" no texto."
    },
    "fr": {
      "word": "\u306f\u3046\u3059\u3079\u3066\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u306f\u3046\u3059\u3079\u3066\u306e\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u306f\u3046\u3059\u3079\u3066\u306e\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u306f\u3046\u3059\u3079\u3066\u306e\"."
  },
  "g1_\u6cbb\u3081\u3088": {
    "pt": {
      "word": "\u6cbb\u3081\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u6cbb\u3081\u3088\" na passagem."
    },
    "en": {
      "word": "\u6cbb\u3081\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u6cbb\u3081\u3088\" in passage."
    },
    "ja": {
      "word": "\u6cbb\u3081\u3088",
      "pronunciation": "\u6cbb\u3081\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u6cbb\u3081\u3088\" no texto."
    },
    "fr": {
      "word": "\u6cbb\u3081\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u6cbb\u3081\u3088\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u6cbb\u3081\u3088\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u6cbb\u3081\u3088\"."
  },
  "g1_assujettissez": {
    "pt": {
      "word": "assujettissez",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"l'assujettissez;\" na passagem."
    },
    "en": {
      "word": "assujettissez",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"l'assujettissez;\" in passage."
    },
    "ja": {
      "word": "assujettissez",
      "pronunciation": "assujettissez",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"l'assujettissez;\" no texto."
    },
    "fr": {
      "word": "l'assujettissez;",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"l'assujettissez;\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"l'assujettissez;\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"l'assujettissez;\"."
  },
  "g1_dominez": {
    "pt": {
      "word": "dominez",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dominez\" na passagem."
    },
    "en": {
      "word": "dominez",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"dominez\" in passage."
    },
    "ja": {
      "word": "dominez",
      "pronunciation": "dominez",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dominez\" no texto."
    },
    "fr": {
      "word": "dominez",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"dominez\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"dominez\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"dominez\"."
  },
  "g1_meut": {
    "pt": {
      "word": "meut",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"meut\" na passagem."
    },
    "en": {
      "word": "meut",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"meut\" in passage."
    },
    "ja": {
      "word": "meut",
      "pronunciation": "meut",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"meut\" no texto."
    },
    "fr": {
      "word": "meut",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"meut\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"meut\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"meut\"."
  },
  "g1_eis": {
    "pt": {
      "word": "Eis",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Eis\" na passagem."
    },
    "en": {
      "word": "eis",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Eis\" in passage."
    },
    "ja": {
      "word": "eis",
      "pronunciation": "eis",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Eis\" no texto."
    },
    "fr": {
      "word": "eis",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Eis\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Eis\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Eis\"."
  },
  "g1_vos": {
    "pt": {
      "word": "vos",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vos\" na passagem."
    },
    "en": {
      "word": "vos",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"vos\" in passage."
    },
    "ja": {
      "word": "vos",
      "pronunciation": "vos",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vos\" no texto."
    },
    "fr": {
      "word": "vos",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"vos\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"vos\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"vos\"."
  },
  "g1_tenho": {
    "pt": {
      "word": "tenho",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"tenho\" na passagem."
    },
    "en": {
      "word": "tenho",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"tenho\" in passage."
    },
    "ja": {
      "word": "tenho",
      "pronunciation": "tenho",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"tenho\" no texto."
    },
    "fr": {
      "word": "tenho",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"tenho\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"tenho\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"tenho\"."
  },
  "g1_dado": {
    "pt": {
      "word": "dado",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dado\" na passagem."
    },
    "en": {
      "word": "dado",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"dado\" in passage."
    },
    "ja": {
      "word": "dado",
      "pronunciation": "dado",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"dado\" no texto."
    },
    "fr": {
      "word": "dado",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"dado\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"dado\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"dado\"."
  },
  "g1_est\u00e1": {
    "pt": {
      "word": "est\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"est\u00e1\" na passagem."
    },
    "en": {
      "word": "est\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"est\u00e1\" in passage."
    },
    "ja": {
      "word": "est\u00e1",
      "pronunciation": "est\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"est\u00e1\" no texto."
    },
    "fr": {
      "word": "est\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"est\u00e1\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"est\u00e1\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"est\u00e1\"."
  },
  "g1_em": {
    "pt": {
      "word": "em",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"em\" na passagem."
    },
    "en": {
      "word": "em",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"em\" in passage."
    },
    "ja": {
      "word": "em",
      "pronunciation": "em",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"em\" no texto."
    },
    "fr": {
      "word": "em",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"em\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"em\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"em\"."
  },
  "g1_h\u00e1": {
    "pt": {
      "word": "h\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"h\u00e1\" na passagem."
    },
    "en": {
      "word": "h\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"h\u00e1\" in passage."
    },
    "ja": {
      "word": "h\u00e1",
      "pronunciation": "h\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"h\u00e1\" no texto."
    },
    "fr": {
      "word": "h\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"h\u00e1\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"h\u00e1\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"h\u00e1\"."
  },
  "g1_ser-vos-\u00e1": {
    "pt": {
      "word": "ser-vos-\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ser-vos-\u00e1\" na passagem."
    },
    "en": {
      "word": "ser-vos-\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"ser-vos-\u00e1\" in passage."
    },
    "ja": {
      "word": "ser-vos-\u00e1",
      "pronunciation": "ser-vos-\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ser-vos-\u00e1\" no texto."
    },
    "fr": {
      "word": "ser-vos-\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"ser-vos-\u00e1\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"ser-vos-\u00e1\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"ser-vos-\u00e1\"."
  },
  "g1_mantimento": {
    "pt": {
      "word": "mantimento.",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"mantimento.\" na passagem."
    },
    "en": {
      "word": "mantimento",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"mantimento.\" in passage."
    },
    "ja": {
      "word": "mantimento",
      "pronunciation": "mantimento",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"mantimento.\" no texto."
    },
    "fr": {
      "word": "mantimento",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"mantimento.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"mantimento.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"mantimento.\"."
  },
  "g1_i": {
    "pt": {
      "word": "i",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\"I\" na passagem."
    },
    "en": {
      "word": "\"I",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\"I\" in passage."
    },
    "ja": {
      "word": "i",
      "pronunciation": "i",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\"I\" no texto."
    },
    "fr": {
      "word": "i",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\"I\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\"I\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\"I\"."
  },
  "g1_you": {
    "pt": {
      "word": "you",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"you\" na passagem."
    },
    "en": {
      "word": "you",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"you\" in passage."
    },
    "ja": {
      "word": "you",
      "pronunciation": "you",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"you\" no texto."
    },
    "fr": {
      "word": "you",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"you\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"you\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"you\"."
  },
  "g1_plant": {
    "pt": {
      "word": "plant",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"plant\" na passagem."
    },
    "en": {
      "word": "plant",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"plant\" in passage."
    },
    "ja": {
      "word": "plant",
      "pronunciation": "plant",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"plant\" no texto."
    },
    "fr": {
      "word": "plant",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"plant\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"plant\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"plant\"."
  },
  "g1_whole": {
    "pt": {
      "word": "whole",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"whole\" na passagem."
    },
    "en": {
      "word": "whole",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"whole\" in passage."
    },
    "ja": {
      "word": "whole",
      "pronunciation": "whole",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"whole\" no texto."
    },
    "fr": {
      "word": "whole",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"whole\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"whole\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"whole\"."
  },
  "g1_has": {
    "pt": {
      "word": "has",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"has\" na passagem."
    },
    "en": {
      "word": "has",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"has\" in passage."
    },
    "ja": {
      "word": "has",
      "pronunciation": "has",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"has\" no texto."
    },
    "fr": {
      "word": "has",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"has\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"has\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"has\"."
  },
  "g1_will": {
    "pt": {
      "word": "will",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"will\" na passagem."
    },
    "en": {
      "word": "will",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"will\" in passage."
    },
    "ja": {
      "word": "will",
      "pronunciation": "will",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"will\" no texto."
    },
    "fr": {
      "word": "will",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"will\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"will\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"will\"."
  },
  "g1_yours": {
    "pt": {
      "word": "yours",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"yours\" na passagem."
    },
    "en": {
      "word": "yours",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"yours\" in passage."
    },
    "ja": {
      "word": "yours",
      "pronunciation": "yours",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"yours\" no texto."
    },
    "fr": {
      "word": "yours",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"yours\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"yours\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"yours\"."
  },
  "g1_for": {
    "pt": {
      "word": "for",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"for\" na passagem."
    },
    "en": {
      "word": "for",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"for\" in passage."
    },
    "ja": {
      "word": "for",
      "pronunciation": "for",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"for\" no texto."
    },
    "fr": {
      "word": "for",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"for\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"for\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"for\"."
  },
  "g1_\u898b\u3088": {
    "pt": {
      "word": "\u898b\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u898b\u3088\" na passagem."
    },
    "en": {
      "word": "\u898b\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u898b\u3088\" in passage."
    },
    "ja": {
      "word": "\u898b\u3088",
      "pronunciation": "\u898b\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u898b\u3088\" no texto."
    },
    "fr": {
      "word": "\u898b\u3088",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u898b\u3088\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u898b\u3088\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u898b\u3088\"."
  },
  "g1_\u5168\u5730\u306e": {
    "pt": {
      "word": "\u5168\u5730\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5168\u5730\u306e\" na passagem."
    },
    "en": {
      "word": "\u5168\u5730\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u5168\u5730\u306e\" in passage."
    },
    "ja": {
      "word": "\u5168\u5730\u306e",
      "pronunciation": "\u5168\u5730\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u5168\u5730\u306e\" no texto."
    },
    "fr": {
      "word": "\u5168\u5730\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u5168\u5730\u306e\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u5168\u5730\u306e\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u5168\u5730\u306e\"."
  },
  "g1_\u3042\u308b": {
    "pt": {
      "word": "\u3042\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3042\u308b\" na passagem."
    },
    "en": {
      "word": "\u3042\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3042\u308b\" in passage."
    },
    "ja": {
      "word": "\u3042\u308b",
      "pronunciation": "\u3042\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3042\u308b\" no texto."
    },
    "fr": {
      "word": "\u3042\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3042\u308b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3042\u308b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3042\u308b\"."
  },
  "g1_\u3042\u306a\u305f": {
    "pt": {
      "word": "\u3042\u306a\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3042\u306a\u305f\" na passagem."
    },
    "en": {
      "word": "\u3042\u306a\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3042\u306a\u305f\" in passage."
    },
    "ja": {
      "word": "\u3042\u306a\u305f",
      "pronunciation": "\u3042\u306a\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3042\u306a\u305f\" no texto."
    },
    "fr": {
      "word": "\u3042\u306a\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3042\u306a\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3042\u306a\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3042\u306a\u305f\"."
  },
  "g1_\u65b9\u306b": {
    "pt": {
      "word": "\u65b9\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u65b9\u306b\" na passagem."
    },
    "en": {
      "word": "\u65b9\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u65b9\u306b\" in passage."
    },
    "ja": {
      "word": "\u65b9\u306b",
      "pronunciation": "\u65b9\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u65b9\u306b\" no texto."
    },
    "fr": {
      "word": "\u65b9\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u65b9\u306b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u65b9\u306b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u65b9\u306b\"."
  },
  "g1_\u4e0e\u3048\u308b": {
    "pt": {
      "word": "\u4e0e\u3048\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4e0e\u3048\u308b\" na passagem."
    },
    "en": {
      "word": "\u4e0e\u3048\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u4e0e\u3048\u308b\" in passage."
    },
    "ja": {
      "word": "\u4e0e\u3048\u308b",
      "pronunciation": "\u4e0e\u3048\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u4e0e\u3048\u308b\" no texto."
    },
    "fr": {
      "word": "\u4e0e\u3048\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u4e0e\u3048\u308b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u4e0e\u3048\u308b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u4e0e\u3048\u308b\"."
  },
  "g1_\u305d\u308c\u304c\u3042\u306a\u305f": {
    "pt": {
      "word": "\u305d\u308c\u304c\u3042\u306a\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305d\u308c\u304c\u3042\u306a\u305f\" na passagem."
    },
    "en": {
      "word": "\u305d\u308c\u304c\u3042\u306a\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u305d\u308c\u304c\u3042\u306a\u305f\" in passage."
    },
    "ja": {
      "word": "\u305d\u308c\u304c\u3042\u306a\u305f",
      "pronunciation": "\u305d\u308c\u304c\u3042\u306a\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305d\u308c\u304c\u3042\u306a\u305f\" no texto."
    },
    "fr": {
      "word": "\u305d\u308c\u304c\u3042\u306a\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u305d\u308c\u304c\u3042\u306a\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u305d\u308c\u304c\u3042\u306a\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u305d\u308c\u304c\u3042\u306a\u305f\"."
  },
  "g1_\u65b9": {
    "pt": {
      "word": "\u65b9",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u65b9\" na passagem."
    },
    "en": {
      "word": "\u65b9",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u65b9\" in passage."
    },
    "ja": {
      "word": "\u65b9",
      "pronunciation": "\u65b9",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u65b9\" no texto."
    },
    "fr": {
      "word": "\u65b9",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u65b9\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u65b9\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u65b9\"."
  },
  "g1_\u3068\u306a\u308b": {
    "pt": {
      "word": "\u3068\u306a\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3068\u306a\u308b\u3002\" na passagem."
    },
    "en": {
      "word": "\u3068\u306a\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3068\u306a\u308b\u3002\" in passage."
    },
    "ja": {
      "word": "\u3068\u306a\u308b\u3002",
      "pronunciation": "\u3068\u306a\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3068\u306a\u308b\u3002\" no texto."
    },
    "fr": {
      "word": "\u3068\u306a\u308b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3068\u306a\u308b\u3002\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3068\u306a\u308b\u3002\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3068\u306a\u308b\u3002\"."
  },
  "g1_voici": {
    "pt": {
      "word": "voici",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Voici,\" na passagem."
    },
    "en": {
      "word": "voici",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"Voici,\" in passage."
    },
    "ja": {
      "word": "voici",
      "pronunciation": "voici",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"Voici,\" no texto."
    },
    "fr": {
      "word": "Voici,",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"Voici,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"Voici,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"Voici,\"."
  },
  "g1_je": {
    "pt": {
      "word": "je",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"je\" na passagem."
    },
    "en": {
      "word": "je",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"je\" in passage."
    },
    "ja": {
      "word": "je",
      "pronunciation": "je",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"je\" no texto."
    },
    "fr": {
      "word": "je",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"je\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"je\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"je\"."
  },
  "g1_vous": {
    "pt": {
      "word": "vous",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vous\" na passagem."
    },
    "en": {
      "word": "vous",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"vous\" in passage."
    },
    "ja": {
      "word": "vous",
      "pronunciation": "vous",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vous\" no texto."
    },
    "fr": {
      "word": "vous",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"vous\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"vous\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"vous\"."
  },
  "g1_donne": {
    "pt": {
      "word": "donne",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"donne\" na passagem."
    },
    "en": {
      "word": "donne",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"donne\" in passage."
    },
    "ja": {
      "word": "donne",
      "pronunciation": "donne",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"donne\" no texto."
    },
    "fr": {
      "word": "donne",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"donne\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"donne\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"donne\"."
  },
  "g1_est": {
    "pt": {
      "word": "est",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"est\" na passagem."
    },
    "en": {
      "word": "est",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"est\" in passage."
    },
    "ja": {
      "word": "est",
      "pronunciation": "est",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"est\" no texto."
    },
    "fr": {
      "word": "est",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"est\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"est\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"est\"."
  },
  "g1_lui": {
    "pt": {
      "word": "lui",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"lui\" na passagem."
    },
    "en": {
      "word": "lui",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"lui\" in passage."
    },
    "ja": {
      "word": "lui",
      "pronunciation": "lui",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"lui\" no texto."
    },
    "fr": {
      "word": "lui",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"lui\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"lui\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"lui\"."
  },
  "g1_sera": {
    "pt": {
      "word": "sera",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sera\" na passagem."
    },
    "en": {
      "word": "sera",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"sera\" in passage."
    },
    "ja": {
      "word": "sera",
      "pronunciation": "sera",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sera\" no texto."
    },
    "fr": {
      "word": "sera",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"sera\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"sera\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"sera\"."
  },
  "g1_votre": {
    "pt": {
      "word": "votre",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"votre\" na passagem."
    },
    "en": {
      "word": "votre",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"votre\" in passage."
    },
    "ja": {
      "word": "votre",
      "pronunciation": "votre",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"votre\" no texto."
    },
    "fr": {
      "word": "votre",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"votre\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"votre\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"votre\"."
  },
  "g1_alma": {
    "pt": {
      "word": "alma",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"alma\" na passagem."
    },
    "en": {
      "word": "alma",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"alma\" in passage."
    },
    "ja": {
      "word": "alma",
      "pronunciation": "alma",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"alma\" no texto."
    },
    "fr": {
      "word": "alma",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"alma\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"alma\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"alma\"."
  },
  "g1_vivente": {
    "pt": {
      "word": "vivente,",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vivente,\" na passagem."
    },
    "en": {
      "word": "vivente",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"vivente,\" in passage."
    },
    "ja": {
      "word": "vivente",
      "pronunciation": "vivente",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vivente,\" no texto."
    },
    "fr": {
      "word": "vivente",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"vivente,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"vivente,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"vivente,\"."
  },
  "g1_ser\u00e1": {
    "pt": {
      "word": "ser\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ser\u00e1\" na passagem."
    },
    "en": {
      "word": "ser\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"ser\u00e1\" in passage."
    },
    "ja": {
      "word": "ser\u00e1",
      "pronunciation": "ser\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ser\u00e1\" no texto."
    },
    "fr": {
      "word": "ser\u00e1",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"ser\u00e1\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"ser\u00e1\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"ser\u00e1\"."
  },
  "g1_groundeverything": {
    "pt": {
      "word": "groundeverything",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ground\u2014everything\" na passagem."
    },
    "en": {
      "word": "ground\u2014everything",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"ground\u2014everything\" in passage."
    },
    "ja": {
      "word": "groundeverything",
      "pronunciation": "groundeverything",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"ground\u2014everything\" no texto."
    },
    "fr": {
      "word": "groundeverything",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"ground\u2014everything\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"ground\u2014everything\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"ground\u2014everything\"."
  },
  "g1_breath": {
    "pt": {
      "word": "breath",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"breath\" na passagem."
    },
    "en": {
      "word": "breath",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"breath\" in passage."
    },
    "ja": {
      "word": "breath",
      "pronunciation": "breath",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"breath\" no texto."
    },
    "fr": {
      "word": "breath",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"breath\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"breath\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"breath\"."
  },
  "g1_life": {
    "pt": {
      "word": "life",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"life\" na passagem."
    },
    "en": {
      "word": "life",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"life\" in passage."
    },
    "ja": {
      "word": "life",
      "pronunciation": "life",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"life\" no texto."
    },
    "fr": {
      "word": "life",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"life\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"life\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"life\"."
  },
  "g1_iti": {
    "pt": {
      "word": "iti",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"it\u2014I\" na passagem."
    },
    "en": {
      "word": "it\u2014I",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"it\u2014I\" in passage."
    },
    "ja": {
      "word": "iti",
      "pronunciation": "iti",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"it\u2014I\" no texto."
    },
    "fr": {
      "word": "iti",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"it\u2014I\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"it\u2014I\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"it\u2014I\"."
  },
  "g1_green": {
    "pt": {
      "word": "green",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"green\" na passagem."
    },
    "en": {
      "word": "green",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"green\" in passage."
    },
    "ja": {
      "word": "green",
      "pronunciation": "green",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"green\" no texto."
    },
    "fr": {
      "word": "green",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"green\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"green\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"green\"."
  },
  "g1_\u3059\u306a\u308f\u3061\u3044\u306e\u3061\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u3082\u306e\u306b": {
    "pt": {
      "word": "\u3059\u306a\u308f\u3061\u3044\u306e\u3061\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u3082\u306e\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3059\u306a\u308f\u3061\u3044\u306e\u3061\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u3082\u306e\u306b\" na passagem."
    },
    "en": {
      "word": "\u3059\u306a\u308f\u3061\u3044\u306e\u3061\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u3082\u306e\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3059\u306a\u308f\u3061\u3044\u306e\u3061\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u3082\u306e\u306b\" in passage."
    },
    "ja": {
      "word": "\u3059\u306a\u308f\u3061\u3044\u306e\u3061\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u3082\u306e\u306b",
      "pronunciation": "\u3059\u306a\u308f\u3061\u3044\u306e\u3061\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u3082\u306e\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3059\u306a\u308f\u3061\u3044\u306e\u3061\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u3082\u306e\u306b\" no texto."
    },
    "fr": {
      "word": "\u3059\u306a\u308f\u3061\u3044\u306e\u3061\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u3082\u306e\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3059\u306a\u308f\u3061\u3044\u306e\u3061\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u3082\u306e\u306b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3059\u306a\u308f\u3061\u3044\u306e\u3061\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u3082\u306e\u306b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3059\u306a\u308f\u3061\u3044\u306e\u3061\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u3082\u306e\u306b\"."
  },
  "g1_\u7dd1\u306e": {
    "pt": {
      "word": "\u7dd1\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7dd1\u306e\" na passagem."
    },
    "en": {
      "word": "\u7dd1\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u7dd1\u306e\" in passage."
    },
    "ja": {
      "word": "\u7dd1\u306e",
      "pronunciation": "\u7dd1\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u7dd1\u306e\" no texto."
    },
    "fr": {
      "word": "\u7dd1\u306e",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u7dd1\u306e\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u7dd1\u306e\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u7dd1\u306e\"."
  },
  "g1_\u3068\u3057\u3066": {
    "pt": {
      "word": "\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3068\u3057\u3066\" na passagem."
    },
    "en": {
      "word": "\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u3068\u3057\u3066\" in passage."
    },
    "ja": {
      "word": "\u3068\u3057\u3066",
      "pronunciation": "\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u3068\u3057\u3066\" no texto."
    },
    "fr": {
      "word": "\u3068\u3057\u3066",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u3068\u3057\u3066\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u3068\u3057\u3066\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u3068\u3057\u3066\"."
  },
  "g1_soi": {
    "pt": {
      "word": "soi",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"soi\" na passagem."
    },
    "en": {
      "word": "soi",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"soi\" in passage."
    },
    "ja": {
      "word": "soi",
      "pronunciation": "soi",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"soi\" no texto."
    },
    "fr": {
      "word": "soi",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"soi\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"soi\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"soi\"."
  },
  "g1_souffle": {
    "pt": {
      "word": "souffle",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"souffle\" na passagem."
    },
    "en": {
      "word": "souffle",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"souffle\" in passage."
    },
    "ja": {
      "word": "souffle",
      "pronunciation": "souffle",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"souffle\" no texto."
    },
    "fr": {
      "word": "souffle",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"souffle\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"souffle\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"souffle\"."
  },
  "g1_vie": {
    "pt": {
      "word": "vie",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vie,\" na passagem."
    },
    "en": {
      "word": "vie",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"vie,\" in passage."
    },
    "ja": {
      "word": "vie",
      "pronunciation": "vie",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"vie,\" no texto."
    },
    "fr": {
      "word": "vie,",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"vie,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"vie,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"vie,\"."
  },
  "g1_verte": {
    "pt": {
      "word": "verte",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"verte\" na passagem."
    },
    "en": {
      "word": "verte",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"verte\" in passage."
    },
    "ja": {
      "word": "verte",
      "pronunciation": "verte",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"verte\" no texto."
    },
    "fr": {
      "word": "verte",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"verte\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"verte\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"verte\"."
  },
  "g1_tudo": {
    "pt": {
      "word": "tudo",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"tudo\" na passagem."
    },
    "en": {
      "word": "tudo",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"tudo\" in passage."
    },
    "ja": {
      "word": "tudo",
      "pronunciation": "tudo",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"tudo\" no texto."
    },
    "fr": {
      "word": "tudo",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"tudo\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"tudo\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"tudo\"."
  },
  "g1_quanto": {
    "pt": {
      "word": "quanto",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"quanto\" na passagem."
    },
    "en": {
      "word": "quanto",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"quanto\" in passage."
    },
    "ja": {
      "word": "quanto",
      "pronunciation": "quanto",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"quanto\" no texto."
    },
    "fr": {
      "word": "quanto",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"quanto\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"quanto\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"quanto\"."
  },
  "g1_tinha": {
    "pt": {
      "word": "tinha",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"tinha\" na passagem."
    },
    "en": {
      "word": "tinha",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"tinha\" in passage."
    },
    "ja": {
      "word": "tinha",
      "pronunciation": "tinha",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"tinha\" no texto."
    },
    "fr": {
      "word": "tinha",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"tinha\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"tinha\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"tinha\"."
  },
  "g1_feito": {
    "pt": {
      "word": "feito,",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"feito,\" na passagem."
    },
    "en": {
      "word": "feito",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"feito,\" in passage."
    },
    "ja": {
      "word": "feito",
      "pronunciation": "feito",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"feito,\" no texto."
    },
    "fr": {
      "word": "feito",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"feito,\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"feito,\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"feito,\"."
  },
  "g1_muito": {
    "pt": {
      "word": "muito",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"muito\" na passagem."
    },
    "en": {
      "word": "muito",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"muito\" in passage."
    },
    "ja": {
      "word": "muito",
      "pronunciation": "muito",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"muito\" no texto."
    },
    "fr": {
      "word": "muito",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"muito\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"muito\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"muito\"."
  },
  "g1_sexto": {
    "pt": {
      "word": "sexto.",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sexto.\" na passagem."
    },
    "en": {
      "word": "sexto",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"sexto.\" in passage."
    },
    "ja": {
      "word": "sexto",
      "pronunciation": "sexto",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sexto.\" no texto."
    },
    "fr": {
      "word": "sexto",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"sexto.\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"sexto.\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"sexto.\"."
  },
  "g1_had": {
    "pt": {
      "word": "had",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"had\" na passagem."
    },
    "en": {
      "word": "had",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"had\" in passage."
    },
    "ja": {
      "word": "had",
      "pronunciation": "had",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"had\" no texto."
    },
    "fr": {
      "word": "had",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"had\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"had\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"had\"."
  },
  "g1_very": {
    "pt": {
      "word": "very",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"very\" na passagem."
    },
    "en": {
      "word": "very",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"very\" in passage."
    },
    "ja": {
      "word": "very",
      "pronunciation": "very",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"very\" no texto."
    },
    "fr": {
      "word": "very",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"very\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"very\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"very\"."
  },
  "g1_sixth": {
    "pt": {
      "word": "sixth",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sixth\" na passagem."
    },
    "en": {
      "word": "sixth",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"sixth\" in passage."
    },
    "ja": {
      "word": "sixth",
      "pronunciation": "sixth",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sixth\" no texto."
    },
    "fr": {
      "word": "sixth",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"sixth\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"sixth\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"sixth\"."
  },
  "g1_\u306e\u3082\u306e\u3092": {
    "pt": {
      "word": "\u306e\u3082\u306e\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u306e\u3082\u306e\u3092\" na passagem."
    },
    "en": {
      "word": "\u306e\u3082\u306e\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u306e\u3082\u306e\u3092\" in passage."
    },
    "ja": {
      "word": "\u306e\u3082\u306e\u3092",
      "pronunciation": "\u306e\u3082\u306e\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u306e\u3082\u306e\u3092\" no texto."
    },
    "fr": {
      "word": "\u306e\u3082\u306e\u3092",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u306e\u3082\u306e\u3092\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u306e\u3082\u306e\u3092\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u306e\u3082\u306e\u3092\"."
  },
  "g1_\u305d\u308c\u306f": {
    "pt": {
      "word": "\u305d\u308c\u306f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305d\u308c\u306f\" na passagem."
    },
    "en": {
      "word": "\u305d\u308c\u306f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u305d\u308c\u306f\" in passage."
    },
    "ja": {
      "word": "\u305d\u308c\u306f",
      "pronunciation": "\u305d\u308c\u306f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u305d\u308c\u306f\" no texto."
    },
    "fr": {
      "word": "\u305d\u308c\u306f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u305d\u308c\u306f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u305d\u308c\u306f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u305d\u308c\u306f\"."
  },
  "g1_\u975e\u5e38\u306b": {
    "pt": {
      "word": "\u975e\u5e38\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u975e\u5e38\u306b\" na passagem."
    },
    "en": {
      "word": "\u975e\u5e38\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u975e\u5e38\u306b\" in passage."
    },
    "ja": {
      "word": "\u975e\u5e38\u306b",
      "pronunciation": "\u975e\u5e38\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u975e\u5e38\u306b\" no texto."
    },
    "fr": {
      "word": "\u975e\u5e38\u306b",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u975e\u5e38\u306b\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u975e\u5e38\u306b\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u975e\u5e38\u306b\"."
  },
  "g1_\u826f\u304b\u3063\u305f": {
    "pt": {
      "word": "\u826f\u304b\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u826f\u304b\u3063\u305f\" na passagem."
    },
    "en": {
      "word": "\u826f\u304b\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"\u826f\u304b\u3063\u305f\" in passage."
    },
    "ja": {
      "word": "\u826f\u304b\u3063\u305f",
      "pronunciation": "\u826f\u304b\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"\u826f\u304b\u3063\u305f\" no texto."
    },
    "fr": {
      "word": "\u826f\u304b\u3063\u305f",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"\u826f\u304b\u3063\u305f\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"\u826f\u304b\u3063\u305f\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"\u826f\u304b\u3063\u305f\"."
  },
  "g1_fait": {
    "pt": {
      "word": "fait",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fait\" na passagem."
    },
    "en": {
      "word": "fait",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"fait\" in passage."
    },
    "ja": {
      "word": "fait",
      "pronunciation": "fait",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"fait\" no texto."
    },
    "fr": {
      "word": "fait",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"fait\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"fait\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"fait\"."
  },
  "g1_tr\u00e8s": {
    "pt": {
      "word": "tr\u00e8s",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"tr\u00e8s\" na passagem."
    },
    "en": {
      "word": "tr\u00e8s",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"tr\u00e8s\" in passage."
    },
    "ja": {
      "word": "tr\u00e8s",
      "pronunciation": "tr\u00e8s",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"tr\u00e8s\" no texto."
    },
    "fr": {
      "word": "tr\u00e8s",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"tr\u00e8s\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"tr\u00e8s\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"tr\u00e8s\"."
  },
  "g1_sixi\u00e8me": {
    "pt": {
      "word": "sixi\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sixi\u00e8me\" na passagem."
    },
    "en": {
      "word": "sixi\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabulary / Grammar",
      "meaning": "Contextual use of \"sixi\u00e8me\" in passage."
    },
    "ja": {
      "word": "sixi\u00e8me",
      "pronunciation": "sixi\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabul\u00e1rio / Gram\u00e1tica",
      "meaning": "Uso de \"sixi\u00e8me\" no texto."
    },
    "fr": {
      "word": "sixi\u00e8me",
      "ipa": "",
      "partOfSpeech": "Vocabulaire / Grammaire",
      "meaning": "Emploi de \"sixi\u00e8me\" dans le texte."
    },
    "rootNote": "Termo textual e morfol\u00f3gico para \"sixi\u00e8me\".",
    "linguisticNote": "Vocabul\u00e1rio e constru\u00e7\u00e3o gramatical de \"sixi\u00e8me\"."
  }
};

export const VERSES: Verse[] = [
  {
    "id": "gen-1-1",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 1,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "No princ\u00edpio criou Deus os c\u00e9us e a terra.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "No",
            "conceptId": "g1_no"
          },
          {
            "index": 1,
            "rawWord": "princ\u00edpio",
            "conceptId": "beginning"
          },
          {
            "index": 2,
            "rawWord": "criou",
            "conceptId": "created"
          },
          {
            "index": 3,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 4,
            "rawWord": "os",
            "conceptId": "g1_os"
          },
          {
            "index": 5,
            "rawWord": "c\u00e9us",
            "conceptId": "heavens"
          },
          {
            "index": 6,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 7,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 8,
            "rawWord": "terra.",
            "conceptId": "earth"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "In the beginning God created the heavens and the earth.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "In",
            "conceptId": "g1_in"
          },
          {
            "index": 1,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 2,
            "rawWord": "beginning",
            "conceptId": "beginning"
          },
          {
            "index": 3,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 4,
            "rawWord": "created",
            "conceptId": "created"
          },
          {
            "index": 5,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 6,
            "rawWord": "heavens",
            "conceptId": "heavens"
          },
          {
            "index": 7,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 8,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 9,
            "rawWord": "earth.",
            "conceptId": "earth"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u521d\u3081\u306b\u795e\u306f\u5929\u3068\u5730\u3092\u5275\u9020\u3057\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u521d\u3081\u306b",
            "conceptId": "beginning"
          },
          {
            "index": 1,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "\u5929\u3068",
            "conceptId": "g1_\u5929\u3068"
          },
          {
            "index": 3,
            "rawWord": "\u5730\u3092",
            "conceptId": "earth"
          },
          {
            "index": 4,
            "rawWord": "\u5275\u9020\u3057\u305f",
            "conceptId": "created"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Au commencement, Dieu cr\u00e9a les cieux et la terre.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Au",
            "conceptId": "g1_au"
          },
          {
            "index": 1,
            "rawWord": "commencement,",
            "conceptId": "beginning"
          },
          {
            "index": 2,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "cr\u00e9a",
            "conceptId": "created"
          },
          {
            "index": 4,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 5,
            "rawWord": "cieux",
            "conceptId": "heavens"
          },
          {
            "index": 6,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 7,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 8,
            "rawWord": "terre.",
            "conceptId": "earth"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-2",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 2,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E a terra era sem forma e vazia; e havia trevas sobre a face do abismo; e o Esp\u00edrito de Deus se movia sobre a face das \u00e1guas.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 2,
            "rawWord": "terra",
            "conceptId": "earth"
          },
          {
            "index": 3,
            "rawWord": "era",
            "conceptId": "g1_era"
          },
          {
            "index": 4,
            "rawWord": "sem",
            "conceptId": "g1_sem"
          },
          {
            "index": 5,
            "rawWord": "forma",
            "conceptId": "g1_forma"
          },
          {
            "index": 6,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 7,
            "rawWord": "vazia;",
            "conceptId": "empty"
          },
          {
            "index": 8,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 9,
            "rawWord": "havia",
            "conceptId": "g1_havia"
          },
          {
            "index": 10,
            "rawWord": "trevas",
            "conceptId": "darkness"
          },
          {
            "index": 11,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 12,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 13,
            "rawWord": "face",
            "conceptId": "g1_face"
          },
          {
            "index": 14,
            "rawWord": "do",
            "conceptId": "g1_do"
          },
          {
            "index": 15,
            "rawWord": "abismo;",
            "conceptId": "deep"
          },
          {
            "index": 16,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 17,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 18,
            "rawWord": "Esp\u00edrito",
            "conceptId": "spirit"
          },
          {
            "index": 19,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 20,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 21,
            "rawWord": "se",
            "conceptId": "g1_se"
          },
          {
            "index": 22,
            "rawWord": "movia",
            "conceptId": "g1_movia"
          },
          {
            "index": 23,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 24,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 25,
            "rawWord": "face",
            "conceptId": "g1_face"
          },
          {
            "index": 26,
            "rawWord": "das",
            "conceptId": "g1_das"
          },
          {
            "index": 27,
            "rawWord": "\u00e1guas.",
            "conceptId": "water"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "Now the earth was formless and empty, darkness was over the surface of the deep, and the Spirit of God was hovering over the waters.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Now",
            "conceptId": "g1_now"
          },
          {
            "index": 1,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 2,
            "rawWord": "earth",
            "conceptId": "earth"
          },
          {
            "index": 3,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 4,
            "rawWord": "formless",
            "conceptId": "formless"
          },
          {
            "index": 5,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 6,
            "rawWord": "empty,",
            "conceptId": "empty"
          },
          {
            "index": 7,
            "rawWord": "darkness",
            "conceptId": "darkness"
          },
          {
            "index": 8,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 9,
            "rawWord": "over",
            "conceptId": "g1_over"
          },
          {
            "index": 10,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 11,
            "rawWord": "surface",
            "conceptId": "g1_surface"
          },
          {
            "index": 12,
            "rawWord": "of",
            "conceptId": "g1_of"
          },
          {
            "index": 13,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 14,
            "rawWord": "deep,",
            "conceptId": "deep"
          },
          {
            "index": 15,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 16,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 17,
            "rawWord": "Spirit",
            "conceptId": "spirit"
          },
          {
            "index": 18,
            "rawWord": "of",
            "conceptId": "g1_of"
          },
          {
            "index": 19,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 20,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 21,
            "rawWord": "hovering",
            "conceptId": "g1_hovering"
          },
          {
            "index": 22,
            "rawWord": "over",
            "conceptId": "g1_over"
          },
          {
            "index": 23,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 24,
            "rawWord": "waters.",
            "conceptId": "water"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u5730\u306f\u5f62\u304c\u306a\u304f\u3001\u4f55\u3082\u306a\u304b\u3063\u305f\u3002\u3084\u307f\u304c\u5927\u6c34\u306e\u4e0a\u306b\u3042\u308a\u3001\u795e\u306e\u970a\u304c\u6c34\u306e\u4e0a\u3092\u52d5\u3044\u3066\u3044\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u5730\u306f",
            "conceptId": "earth"
          },
          {
            "index": 1,
            "rawWord": "\u5f62\u304c\u306a\u304f",
            "conceptId": "formless"
          },
          {
            "index": 2,
            "rawWord": "\u4f55\u3082\u306a\u304b\u3063\u305f",
            "conceptId": "empty"
          },
          {
            "index": 3,
            "rawWord": "\u3084\u307f\u304c",
            "conceptId": "darkness"
          },
          {
            "index": 4,
            "rawWord": "\u5927\u6c34\u306e",
            "conceptId": "deep"
          },
          {
            "index": 5,
            "rawWord": "\u4e0a\u306b",
            "conceptId": "g1_\u4e0a\u306b"
          },
          {
            "index": 6,
            "rawWord": "\u3042\u308a",
            "conceptId": "g1_\u3042\u308a"
          },
          {
            "index": 7,
            "rawWord": "\u795e\u306e",
            "conceptId": "god"
          },
          {
            "index": 8,
            "rawWord": "\u970a\u304c",
            "conceptId": "spirit"
          },
          {
            "index": 9,
            "rawWord": "\u6c34\u306e",
            "conceptId": "water"
          },
          {
            "index": 10,
            "rawWord": "\u4e0a\u3092",
            "conceptId": "g1_\u4e0a\u3092"
          },
          {
            "index": 11,
            "rawWord": "\u52d5\u3044\u3066\u3044\u305f",
            "conceptId": "g1_\u52d5\u3044\u3066\u3044\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "La terre \u00e9tait informe et vide; il y avait des t\u00e9n\u00e8bres \u00e0 la surface de l'ab\u00eeme, et l'esprit de Dieu se mouvait au-dessus des eaux.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "La",
            "conceptId": "g1_la"
          },
          {
            "index": 1,
            "rawWord": "terre",
            "conceptId": "earth"
          },
          {
            "index": 2,
            "rawWord": "\u00e9tait",
            "conceptId": "g1_\u00e9tait"
          },
          {
            "index": 3,
            "rawWord": "informe",
            "conceptId": "formless"
          },
          {
            "index": 4,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 5,
            "rawWord": "vide;",
            "conceptId": "empty"
          },
          {
            "index": 6,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 7,
            "rawWord": "y",
            "conceptId": "g1_y"
          },
          {
            "index": 8,
            "rawWord": "avait",
            "conceptId": "g1_avait"
          },
          {
            "index": 9,
            "rawWord": "des",
            "conceptId": "g1_des"
          },
          {
            "index": 10,
            "rawWord": "t\u00e9n\u00e8bres",
            "conceptId": "darkness"
          },
          {
            "index": 11,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 12,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 13,
            "rawWord": "surface",
            "conceptId": "g1_surface"
          },
          {
            "index": 14,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 15,
            "rawWord": "l'ab\u00eeme,",
            "conceptId": "deep"
          },
          {
            "index": 16,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 17,
            "rawWord": "l'esprit",
            "conceptId": "spirit"
          },
          {
            "index": 18,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 19,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 20,
            "rawWord": "se",
            "conceptId": "g1_se"
          },
          {
            "index": 21,
            "rawWord": "mouvait",
            "conceptId": "g1_mouvait"
          },
          {
            "index": 22,
            "rawWord": "au-dessus",
            "conceptId": "g1_au-dessus"
          },
          {
            "index": 23,
            "rawWord": "des",
            "conceptId": "g1_des"
          },
          {
            "index": 24,
            "rawWord": "eaux.",
            "conceptId": "water"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-3",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 3,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E disse Deus: Haja luz; e houve luz.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "disse",
            "conceptId": "g1_disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Haja",
            "conceptId": "g1_haja"
          },
          {
            "index": 4,
            "rawWord": "luz;",
            "conceptId": "light"
          },
          {
            "index": 5,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 6,
            "rawWord": "houve",
            "conceptId": "g1_houve"
          },
          {
            "index": 7,
            "rawWord": "luz.",
            "conceptId": "light"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "And God said, \"Let there be light,\" and there was light.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,",
            "conceptId": "g1_said"
          },
          {
            "index": 3,
            "rawWord": "\"Let",
            "conceptId": "g1_let"
          },
          {
            "index": 4,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 5,
            "rawWord": "be",
            "conceptId": "g1_be"
          },
          {
            "index": 6,
            "rawWord": "light,\"",
            "conceptId": "light"
          },
          {
            "index": 7,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 8,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 9,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 10,
            "rawWord": "light.",
            "conceptId": "light"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u4ef0\u305b\u3089\u308c\u305f\u3002\u300c\u5149\u304c\u3042\u308c\u3002\u300d\u3059\u308b\u3068\u5149\u304c\u3042\u3063\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u4ef0\u305b\u3089\u308c\u305f",
            "conceptId": "g1_\u4ef0\u305b\u3089\u308c\u305f"
          },
          {
            "index": 2,
            "rawWord": "\u300c",
            "conceptId": null
          },
          {
            "index": 3,
            "rawWord": "\u5149\u304c\u3042\u308c",
            "conceptId": "g1_\u5149\u304c\u3042\u308c"
          },
          {
            "index": 4,
            "rawWord": "\u300d",
            "conceptId": null
          },
          {
            "index": 5,
            "rawWord": "\u3059\u308b\u3068",
            "conceptId": "g1_\u3059\u308b\u3068"
          },
          {
            "index": 6,
            "rawWord": "\u5149\u304c\u3042\u3063\u305f",
            "conceptId": "g1_\u5149\u304c\u3042\u3063\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu dit: Que la lumi\u00e8re soit! Et la lumi\u00e8re fut.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "dit:",
            "conceptId": "g1_dit"
          },
          {
            "index": 2,
            "rawWord": "Que",
            "conceptId": "g1_que"
          },
          {
            "index": 3,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 4,
            "rawWord": "lumi\u00e8re",
            "conceptId": "light"
          },
          {
            "index": 5,
            "rawWord": "soit!",
            "conceptId": "g1_soit"
          },
          {
            "index": 6,
            "rawWord": "Et",
            "conceptId": "g1_et"
          },
          {
            "index": 7,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 8,
            "rawWord": "lumi\u00e8re",
            "conceptId": "light"
          },
          {
            "index": 9,
            "rawWord": "fut.",
            "conceptId": "g1_fut"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-4",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 4,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E viu Deus que era boa a luz; e fez Deus separa\u00e7\u00e3o entre a luz e as trevas.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "viu",
            "conceptId": "g1_viu"
          },
          {
            "index": 2,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 4,
            "rawWord": "era",
            "conceptId": "g1_era"
          },
          {
            "index": 5,
            "rawWord": "boa",
            "conceptId": "good"
          },
          {
            "index": 6,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 7,
            "rawWord": "luz;",
            "conceptId": "light"
          },
          {
            "index": 8,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 9,
            "rawWord": "fez",
            "conceptId": "g1_fez"
          },
          {
            "index": 10,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 11,
            "rawWord": "separa\u00e7\u00e3o",
            "conceptId": "g1_separa\u00e7\u00e3o"
          },
          {
            "index": 12,
            "rawWord": "entre",
            "conceptId": "g1_entre"
          },
          {
            "index": 13,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 14,
            "rawWord": "luz",
            "conceptId": "light"
          },
          {
            "index": 15,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 16,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 17,
            "rawWord": "trevas.",
            "conceptId": "darkness"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "God saw that the light was good, and he separated the light from the darkness.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "saw",
            "conceptId": "g1_saw"
          },
          {
            "index": 2,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 3,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 4,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 5,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 6,
            "rawWord": "good,",
            "conceptId": "good"
          },
          {
            "index": 7,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 8,
            "rawWord": "he",
            "conceptId": "g1_he"
          },
          {
            "index": 9,
            "rawWord": "separated",
            "conceptId": "g1_separated"
          },
          {
            "index": 10,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 11,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 12,
            "rawWord": "from",
            "conceptId": "g1_from"
          },
          {
            "index": 13,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 14,
            "rawWord": "darkness.",
            "conceptId": "darkness"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u5149\u3092\u826f\u3057\u3068\u898b\u3089\u308c\u305f\u3002\u795e\u306f\u5149\u3068\u3084\u307f\u3092\u5206\u3051\u3089\u308c\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u5149\u3092",
            "conceptId": "light"
          },
          {
            "index": 2,
            "rawWord": "\u826f\u3057\u3068",
            "conceptId": "good"
          },
          {
            "index": 3,
            "rawWord": "\u898b\u3089\u308c\u305f",
            "conceptId": "g1_\u898b\u3089\u308c\u305f"
          },
          {
            "index": 4,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 5,
            "rawWord": "\u5149\u3068",
            "conceptId": "g1_\u5149\u3068"
          },
          {
            "index": 6,
            "rawWord": "\u3084\u307f",
            "conceptId": "darkness"
          },
          {
            "index": 7,
            "rawWord": "\u3092",
            "conceptId": "g1_\u3092"
          },
          {
            "index": 8,
            "rawWord": "\u5206\u3051\u3089\u308c\u305f",
            "conceptId": "g1_\u5206\u3051\u3089\u308c\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu vit que la lumi\u00e8re \u00e9tait bonne; et Dieu s\u00e9para la lumi\u00e8re d'avec les t\u00e9n\u00e8bres.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "vit",
            "conceptId": "g1_vit"
          },
          {
            "index": 2,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 3,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 4,
            "rawWord": "lumi\u00e8re",
            "conceptId": "light"
          },
          {
            "index": 5,
            "rawWord": "\u00e9tait",
            "conceptId": "g1_\u00e9tait"
          },
          {
            "index": 6,
            "rawWord": "bonne;",
            "conceptId": "good"
          },
          {
            "index": 7,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 8,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 9,
            "rawWord": "s\u00e9para",
            "conceptId": "g1_s\u00e9para"
          },
          {
            "index": 10,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 11,
            "rawWord": "lumi\u00e8re",
            "conceptId": "light"
          },
          {
            "index": 12,
            "rawWord": "d'avec",
            "conceptId": "g1_avec"
          },
          {
            "index": 13,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 14,
            "rawWord": "t\u00e9n\u00e8bres.",
            "conceptId": "darkness"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-5",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 5,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E Deus chamou \u00e0 luz Dia; e \u00e0s trevas chamou Noite. E foi a tarde e a manh\u00e3, o dia primeiro.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "chamou",
            "conceptId": "g1_chamou"
          },
          {
            "index": 3,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 4,
            "rawWord": "luz",
            "conceptId": "light"
          },
          {
            "index": 5,
            "rawWord": "Dia;",
            "conceptId": "day"
          },
          {
            "index": 6,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 7,
            "rawWord": "\u00e0s",
            "conceptId": "g1_\u00e0s"
          },
          {
            "index": 8,
            "rawWord": "trevas",
            "conceptId": "darkness"
          },
          {
            "index": 9,
            "rawWord": "chamou",
            "conceptId": "g1_chamou"
          },
          {
            "index": 10,
            "rawWord": "Noite.",
            "conceptId": "night"
          },
          {
            "index": 11,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 12,
            "rawWord": "foi",
            "conceptId": "g1_foi"
          },
          {
            "index": 13,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 14,
            "rawWord": "tarde",
            "conceptId": "evening"
          },
          {
            "index": 15,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 16,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 17,
            "rawWord": "manh\u00e3,",
            "conceptId": "morning"
          },
          {
            "index": 18,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 19,
            "rawWord": "dia",
            "conceptId": "day"
          },
          {
            "index": 20,
            "rawWord": "primeiro.",
            "conceptId": "g1_primeiro"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "God called the light \"day,\" and the darkness he called \"night.\" And there was evening, and there was morning\u2014the first day.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "called",
            "conceptId": "g1_called"
          },
          {
            "index": 2,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 3,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 4,
            "rawWord": "\"day,\"",
            "conceptId": "day"
          },
          {
            "index": 5,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 6,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 7,
            "rawWord": "darkness",
            "conceptId": "darkness"
          },
          {
            "index": 8,
            "rawWord": "he",
            "conceptId": "g1_he"
          },
          {
            "index": 9,
            "rawWord": "called",
            "conceptId": "g1_called"
          },
          {
            "index": 10,
            "rawWord": "\"night.\"",
            "conceptId": "night"
          },
          {
            "index": 11,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 12,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 13,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 14,
            "rawWord": "evening,",
            "conceptId": "evening"
          },
          {
            "index": 15,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 16,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 17,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 18,
            "rawWord": "morning\u2014the",
            "conceptId": "g1_morningthe"
          },
          {
            "index": 19,
            "rawWord": "first",
            "conceptId": "g1_first"
          },
          {
            "index": 20,
            "rawWord": "day.",
            "conceptId": "day"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u5149\u3092\u663c\u3068\u540d\u3065\u3051\u3001\u3084\u307f\u3092\u591c\u3068\u540d\u3065\u3051\u3089\u308c\u305f\u3002\u5915\u304c\u3042\u308a\u3001\u671d\u304c\u3042\u3063\u305f\u3002\u7b2c\u4e00\u65e5\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u5149\u3092",
            "conceptId": "light"
          },
          {
            "index": 2,
            "rawWord": "\u663c\u3068",
            "conceptId": "day"
          },
          {
            "index": 3,
            "rawWord": "\u540d\u3065\u3051",
            "conceptId": "g1_\u540d\u3065\u3051"
          },
          {
            "index": 4,
            "rawWord": "\u3084\u307f",
            "conceptId": "darkness"
          },
          {
            "index": 5,
            "rawWord": "\u3092",
            "conceptId": "g1_\u3092"
          },
          {
            "index": 6,
            "rawWord": "\u591c\u3068",
            "conceptId": "night"
          },
          {
            "index": 7,
            "rawWord": "\u540d\u3065\u3051\u3089\u308c\u305f",
            "conceptId": "g1_\u540d\u3065\u3051\u3089\u308c\u305f"
          },
          {
            "index": 8,
            "rawWord": "\u5915\u304c\u3042\u308a",
            "conceptId": "evening"
          },
          {
            "index": 9,
            "rawWord": "\u671d\u304c\u3042\u3063\u305f",
            "conceptId": "morning"
          },
          {
            "index": 10,
            "rawWord": "\u7b2c\u4e00\u65e5",
            "conceptId": "day"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu appela la lumi\u00e8re jour, et il appela les t\u00e9n\u00e8bres nuit. Ainsi, il y eut un soir, et il y eut un matin: ce fut le premier jour.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "appela",
            "conceptId": "g1_appela"
          },
          {
            "index": 2,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 3,
            "rawWord": "lumi\u00e8re",
            "conceptId": "light"
          },
          {
            "index": 4,
            "rawWord": "jour,",
            "conceptId": "day"
          },
          {
            "index": 5,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 6,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 7,
            "rawWord": "appela",
            "conceptId": "g1_appela"
          },
          {
            "index": 8,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 9,
            "rawWord": "t\u00e9n\u00e8bres",
            "conceptId": "darkness"
          },
          {
            "index": 10,
            "rawWord": "nuit.",
            "conceptId": "night"
          },
          {
            "index": 11,
            "rawWord": "Ainsi,",
            "conceptId": "g1_ainsi"
          },
          {
            "index": 12,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 13,
            "rawWord": "y",
            "conceptId": "g1_y"
          },
          {
            "index": 14,
            "rawWord": "eut",
            "conceptId": "g1_eut"
          },
          {
            "index": 15,
            "rawWord": "un",
            "conceptId": "g1_un"
          },
          {
            "index": 16,
            "rawWord": "soir,",
            "conceptId": "evening"
          },
          {
            "index": 17,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 18,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 19,
            "rawWord": "y",
            "conceptId": "g1_y"
          },
          {
            "index": 20,
            "rawWord": "eut",
            "conceptId": "g1_eut"
          },
          {
            "index": 21,
            "rawWord": "un",
            "conceptId": "g1_un"
          },
          {
            "index": 22,
            "rawWord": "matin:",
            "conceptId": "morning"
          },
          {
            "index": 23,
            "rawWord": "ce",
            "conceptId": "g1_ce"
          },
          {
            "index": 24,
            "rawWord": "fut",
            "conceptId": "g1_fut"
          },
          {
            "index": 25,
            "rawWord": "le",
            "conceptId": "g1_le"
          },
          {
            "index": 26,
            "rawWord": "premier",
            "conceptId": "g1_premier"
          },
          {
            "index": 27,
            "rawWord": "jour.",
            "conceptId": "day"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-6",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 6,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E disse Deus: Haja uma expans\u00e3o no meio das \u00e1guas, e haja separa\u00e7\u00e3o entre \u00e1guas e \u00e1guas.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "disse",
            "conceptId": "g1_disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Haja",
            "conceptId": "g1_haja"
          },
          {
            "index": 4,
            "rawWord": "uma",
            "conceptId": "g1_uma"
          },
          {
            "index": 5,
            "rawWord": "expans\u00e3o",
            "conceptId": "firmament"
          },
          {
            "index": 6,
            "rawWord": "no",
            "conceptId": "g1_no"
          },
          {
            "index": 7,
            "rawWord": "meio",
            "conceptId": "g1_meio"
          },
          {
            "index": 8,
            "rawWord": "das",
            "conceptId": "g1_das"
          },
          {
            "index": 9,
            "rawWord": "\u00e1guas,",
            "conceptId": "water"
          },
          {
            "index": 10,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 11,
            "rawWord": "haja",
            "conceptId": "g1_haja"
          },
          {
            "index": 12,
            "rawWord": "separa\u00e7\u00e3o",
            "conceptId": "g1_separa\u00e7\u00e3o"
          },
          {
            "index": 13,
            "rawWord": "entre",
            "conceptId": "g1_entre"
          },
          {
            "index": 14,
            "rawWord": "\u00e1guas",
            "conceptId": "water"
          },
          {
            "index": 15,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 16,
            "rawWord": "\u00e1guas.",
            "conceptId": "water"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "And God said, \"Let there be a vault between the waters to separate water from water.\"",
        "tokens": [
          {
            "index": 0,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,",
            "conceptId": "g1_said"
          },
          {
            "index": 3,
            "rawWord": "\"Let",
            "conceptId": "g1_let"
          },
          {
            "index": 4,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 5,
            "rawWord": "be",
            "conceptId": "g1_be"
          },
          {
            "index": 6,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 7,
            "rawWord": "vault",
            "conceptId": "firmament"
          },
          {
            "index": 8,
            "rawWord": "between",
            "conceptId": "g1_between"
          },
          {
            "index": 9,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 10,
            "rawWord": "waters",
            "conceptId": "water"
          },
          {
            "index": 11,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 12,
            "rawWord": "separate",
            "conceptId": "g1_separate"
          },
          {
            "index": 13,
            "rawWord": "water",
            "conceptId": "water"
          },
          {
            "index": 14,
            "rawWord": "from",
            "conceptId": "g1_from"
          },
          {
            "index": 15,
            "rawWord": "water.\"",
            "conceptId": "water"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u4ef0\u305b\u3089\u308c\u305f\u3002\u300c\u5927\u7a7a\u304c\u6c34\u306e\u9593\u3092\u3064\u304f\u308a\u3001\u6c34\u3068\u6c34\u3068\u3092\u5206\u3051\u3088\u3002\u300d",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u4ef0\u305b\u3089\u308c\u305f",
            "conceptId": "g1_\u4ef0\u305b\u3089\u308c\u305f"
          },
          {
            "index": 2,
            "rawWord": "\u300c",
            "conceptId": null
          },
          {
            "index": 3,
            "rawWord": "\u5927\u7a7a\u304c",
            "conceptId": "g1_\u5927\u7a7a\u304c"
          },
          {
            "index": 4,
            "rawWord": "\u6c34\u306e",
            "conceptId": "water"
          },
          {
            "index": 5,
            "rawWord": "\u9593\u3092\u3064\u304f\u308a",
            "conceptId": "g1_\u9593\u3092\u3064\u304f\u308a"
          },
          {
            "index": 6,
            "rawWord": "\u6c34\u3068",
            "conceptId": "g1_\u6c34\u3068"
          },
          {
            "index": 7,
            "rawWord": "\u6c34\u3068",
            "conceptId": "g1_\u6c34\u3068"
          },
          {
            "index": 8,
            "rawWord": "\u3092",
            "conceptId": "g1_\u3092"
          },
          {
            "index": 9,
            "rawWord": "\u5206\u3051\u3088",
            "conceptId": "g1_\u5206\u3051\u3088"
          },
          {
            "index": 10,
            "rawWord": "\u300d",
            "conceptId": null
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu dit: Qu'il y ait une \u00e9tendue entre les eaux, et qu'elle s\u00e9pare les eaux d'avec les eaux.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "dit:",
            "conceptId": "g1_dit"
          },
          {
            "index": 2,
            "rawWord": "Qu'il",
            "conceptId": "g1_qu'il"
          },
          {
            "index": 3,
            "rawWord": "y",
            "conceptId": "g1_y"
          },
          {
            "index": 4,
            "rawWord": "ait",
            "conceptId": "g1_ait"
          },
          {
            "index": 5,
            "rawWord": "une",
            "conceptId": "g1_une"
          },
          {
            "index": 6,
            "rawWord": "\u00e9tendue",
            "conceptId": "firmament"
          },
          {
            "index": 7,
            "rawWord": "entre",
            "conceptId": "g1_entre"
          },
          {
            "index": 8,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 9,
            "rawWord": "eaux,",
            "conceptId": "water"
          },
          {
            "index": 10,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 11,
            "rawWord": "qu'elle",
            "conceptId": "g1_qu'elle"
          },
          {
            "index": 12,
            "rawWord": "s\u00e9pare",
            "conceptId": "g1_s\u00e9pare"
          },
          {
            "index": 13,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 14,
            "rawWord": "eaux",
            "conceptId": "water"
          },
          {
            "index": 15,
            "rawWord": "d'avec",
            "conceptId": "g1_avec"
          },
          {
            "index": 16,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 17,
            "rawWord": "eaux.",
            "conceptId": "water"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-7",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 7,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E fez Deus a expans\u00e3o, e fez separa\u00e7\u00e3o entre as \u00e1guas que estavam debaixo da expans\u00e3o e as \u00e1guas que estavam sobre a expans\u00e3o; e assim foi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "fez",
            "conceptId": "g1_fez"
          },
          {
            "index": 2,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 4,
            "rawWord": "expans\u00e3o,",
            "conceptId": "firmament"
          },
          {
            "index": 5,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 6,
            "rawWord": "fez",
            "conceptId": "g1_fez"
          },
          {
            "index": 7,
            "rawWord": "separa\u00e7\u00e3o",
            "conceptId": "g1_separa\u00e7\u00e3o"
          },
          {
            "index": 8,
            "rawWord": "entre",
            "conceptId": "g1_entre"
          },
          {
            "index": 9,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 10,
            "rawWord": "\u00e1guas",
            "conceptId": "water"
          },
          {
            "index": 11,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 12,
            "rawWord": "estavam",
            "conceptId": "g1_estavam"
          },
          {
            "index": 13,
            "rawWord": "debaixo",
            "conceptId": "g1_debaixo"
          },
          {
            "index": 14,
            "rawWord": "da",
            "conceptId": "g1_da"
          },
          {
            "index": 15,
            "rawWord": "expans\u00e3o",
            "conceptId": "firmament"
          },
          {
            "index": 16,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 17,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 18,
            "rawWord": "\u00e1guas",
            "conceptId": "water"
          },
          {
            "index": 19,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 20,
            "rawWord": "estavam",
            "conceptId": "g1_estavam"
          },
          {
            "index": 21,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 22,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 23,
            "rawWord": "expans\u00e3o;",
            "conceptId": "firmament"
          },
          {
            "index": 24,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 25,
            "rawWord": "assim",
            "conceptId": "g1_assim"
          },
          {
            "index": 26,
            "rawWord": "foi.",
            "conceptId": "g1_foi"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "So God made the vault and separated the water under the vault from the water above it. And it was so.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "So",
            "conceptId": "g1_so"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "made",
            "conceptId": "g1_made"
          },
          {
            "index": 3,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 4,
            "rawWord": "vault",
            "conceptId": "firmament"
          },
          {
            "index": 5,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 6,
            "rawWord": "separated",
            "conceptId": "g1_separated"
          },
          {
            "index": 7,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 8,
            "rawWord": "water",
            "conceptId": "water"
          },
          {
            "index": 9,
            "rawWord": "under",
            "conceptId": "g1_under"
          },
          {
            "index": 10,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 11,
            "rawWord": "vault",
            "conceptId": "firmament"
          },
          {
            "index": 12,
            "rawWord": "from",
            "conceptId": "g1_from"
          },
          {
            "index": 13,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 14,
            "rawWord": "water",
            "conceptId": "water"
          },
          {
            "index": 15,
            "rawWord": "above",
            "conceptId": "g1_above"
          },
          {
            "index": 16,
            "rawWord": "it.",
            "conceptId": "g1_it"
          },
          {
            "index": 17,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 18,
            "rawWord": "it",
            "conceptId": "g1_it"
          },
          {
            "index": 19,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 20,
            "rawWord": "so.",
            "conceptId": "g1_so"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u5927\u7a7a\u3092\u3064\u304f\u308a\u3001\u5927\u7a7a\u306e\u4e0b\u306e\u6c34\u3068\u3001\u5927\u7a7a\u306e\u4e0a\u3068\u6c34\u3092\u5206\u3051\u3089\u308c\u305f\u3002\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u5927\u7a7a\u3092",
            "conceptId": "firmament"
          },
          {
            "index": 2,
            "rawWord": "\u3064\u304f\u308a",
            "conceptId": "g1_\u3064\u304f\u308a"
          },
          {
            "index": 3,
            "rawWord": "\u5927\u7a7a\u306e",
            "conceptId": "firmament"
          },
          {
            "index": 4,
            "rawWord": "\u4e0b",
            "conceptId": "g1_\u4e0b"
          },
          {
            "index": 5,
            "rawWord": "\u306e",
            "conceptId": "g1_\u306e"
          },
          {
            "index": 6,
            "rawWord": "\u6c34\u3068",
            "conceptId": "g1_\u6c34\u3068"
          },
          {
            "index": 7,
            "rawWord": "\u5927\u7a7a\u306e",
            "conceptId": "firmament"
          },
          {
            "index": 8,
            "rawWord": "\u4e0a",
            "conceptId": "g1_\u4e0a"
          },
          {
            "index": 9,
            "rawWord": "\u3068",
            "conceptId": "g1_\u3068"
          },
          {
            "index": 10,
            "rawWord": "\u6c34",
            "conceptId": "water"
          },
          {
            "index": 11,
            "rawWord": "\u3092",
            "conceptId": "g1_\u3092"
          },
          {
            "index": 12,
            "rawWord": "\u5206\u3051\u3089\u308c\u305f",
            "conceptId": "g1_\u5206\u3051\u3089\u308c\u305f"
          },
          {
            "index": 13,
            "rawWord": "\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f",
            "conceptId": "g1_\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Et Dieu fit l'\u00e9tendue, et il s\u00e9para les eaux qui sont au-dessous de l'\u00e9tendue d'avec les eaux qui sont au-dessus de l'\u00e9tendue. Et cela fut ainsi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Et",
            "conceptId": "g1_et"
          },
          {
            "index": 1,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "fit",
            "conceptId": "g1_fit"
          },
          {
            "index": 3,
            "rawWord": "l'\u00e9tendue,",
            "conceptId": "firmament"
          },
          {
            "index": 4,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 5,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 6,
            "rawWord": "s\u00e9para",
            "conceptId": "g1_s\u00e9para"
          },
          {
            "index": 7,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 8,
            "rawWord": "eaux",
            "conceptId": "water"
          },
          {
            "index": 9,
            "rawWord": "qui",
            "conceptId": "g1_qui"
          },
          {
            "index": 10,
            "rawWord": "sont",
            "conceptId": "g1_sont"
          },
          {
            "index": 11,
            "rawWord": "au-dessous",
            "conceptId": "g1_au-dessous"
          },
          {
            "index": 12,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 13,
            "rawWord": "l'\u00e9tendue",
            "conceptId": "firmament"
          },
          {
            "index": 14,
            "rawWord": "d'avec",
            "conceptId": "g1_avec"
          },
          {
            "index": 15,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 16,
            "rawWord": "eaux",
            "conceptId": "water"
          },
          {
            "index": 17,
            "rawWord": "qui",
            "conceptId": "g1_qui"
          },
          {
            "index": 18,
            "rawWord": "sont",
            "conceptId": "g1_sont"
          },
          {
            "index": 19,
            "rawWord": "au-dessus",
            "conceptId": "g1_au-dessus"
          },
          {
            "index": 20,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 21,
            "rawWord": "l'\u00e9tendue.",
            "conceptId": "firmament"
          },
          {
            "index": 22,
            "rawWord": "Et",
            "conceptId": "g1_et"
          },
          {
            "index": 23,
            "rawWord": "cela",
            "conceptId": "g1_cela"
          },
          {
            "index": 24,
            "rawWord": "fut",
            "conceptId": "g1_fut"
          },
          {
            "index": 25,
            "rawWord": "ainsi.",
            "conceptId": "g1_ainsi"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-8",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 8,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E chamou Deus \u00e0 expans\u00e3o C\u00e9us, e foi a tarde e a manh\u00e3, o dia segundo.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "chamou",
            "conceptId": "g1_chamou"
          },
          {
            "index": 2,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 4,
            "rawWord": "expans\u00e3o",
            "conceptId": "firmament"
          },
          {
            "index": 5,
            "rawWord": "C\u00e9us,",
            "conceptId": "heavens"
          },
          {
            "index": 6,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 7,
            "rawWord": "foi",
            "conceptId": "g1_foi"
          },
          {
            "index": 8,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 9,
            "rawWord": "tarde",
            "conceptId": "evening"
          },
          {
            "index": 10,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 11,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 12,
            "rawWord": "manh\u00e3,",
            "conceptId": "morning"
          },
          {
            "index": 13,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 14,
            "rawWord": "dia",
            "conceptId": "day"
          },
          {
            "index": 15,
            "rawWord": "segundo.",
            "conceptId": "g1_segundo"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "God called the vault \"sky.\" And there was evening, and there was morning\u2014the second day.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "called",
            "conceptId": "g1_called"
          },
          {
            "index": 2,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 3,
            "rawWord": "vault",
            "conceptId": "firmament"
          },
          {
            "index": 4,
            "rawWord": "\"sky.\"",
            "conceptId": "heavens"
          },
          {
            "index": 5,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 6,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 7,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 8,
            "rawWord": "evening,",
            "conceptId": "evening"
          },
          {
            "index": 9,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 10,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 11,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 12,
            "rawWord": "morning\u2014the",
            "conceptId": "g1_morningthe"
          },
          {
            "index": 13,
            "rawWord": "second",
            "conceptId": "g1_second"
          },
          {
            "index": 14,
            "rawWord": "day.",
            "conceptId": "day"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u5927\u7a7a\u3092\u5929\u3068\u540d\u3065\u3051\u3089\u308c\u305f\u3002\u5915\u304c\u3042\u308a\u3001\u671d\u304c\u3042\u3063\u305f\u3002\u7b2c\u4e8c\u65e5\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u5927\u7a7a\u3092",
            "conceptId": "firmament"
          },
          {
            "index": 2,
            "rawWord": "\u5929\u3068",
            "conceptId": "g1_\u5929\u3068"
          },
          {
            "index": 3,
            "rawWord": "\u540d\u3065\u3051\u3089\u308c\u305f",
            "conceptId": "g1_\u540d\u3065\u3051\u3089\u308c\u305f"
          },
          {
            "index": 4,
            "rawWord": "\u5915\u304c\u3042\u308a",
            "conceptId": "evening"
          },
          {
            "index": 5,
            "rawWord": "\u671d\u304c\u3042\u3063\u305f",
            "conceptId": "morning"
          },
          {
            "index": 6,
            "rawWord": "\u7b2c\u4e8c\u65e5",
            "conceptId": "day"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu appela l'\u00e9tendue ciel. Ainsi, il y eut un soir, et il y eut un matin: ce fut le second jour.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "appela",
            "conceptId": "g1_appela"
          },
          {
            "index": 2,
            "rawWord": "l'\u00e9tendue",
            "conceptId": "firmament"
          },
          {
            "index": 3,
            "rawWord": "ciel.",
            "conceptId": "g1_ciel"
          },
          {
            "index": 4,
            "rawWord": "Ainsi,",
            "conceptId": "g1_ainsi"
          },
          {
            "index": 5,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 6,
            "rawWord": "y",
            "conceptId": "g1_y"
          },
          {
            "index": 7,
            "rawWord": "eut",
            "conceptId": "g1_eut"
          },
          {
            "index": 8,
            "rawWord": "un",
            "conceptId": "g1_un"
          },
          {
            "index": 9,
            "rawWord": "soir,",
            "conceptId": "evening"
          },
          {
            "index": 10,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 11,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 12,
            "rawWord": "y",
            "conceptId": "g1_y"
          },
          {
            "index": 13,
            "rawWord": "eut",
            "conceptId": "g1_eut"
          },
          {
            "index": 14,
            "rawWord": "un",
            "conceptId": "g1_un"
          },
          {
            "index": 15,
            "rawWord": "matin:",
            "conceptId": "morning"
          },
          {
            "index": 16,
            "rawWord": "ce",
            "conceptId": "g1_ce"
          },
          {
            "index": 17,
            "rawWord": "fut",
            "conceptId": "g1_fut"
          },
          {
            "index": 18,
            "rawWord": "le",
            "conceptId": "g1_le"
          },
          {
            "index": 19,
            "rawWord": "second",
            "conceptId": "g1_second"
          },
          {
            "index": 20,
            "rawWord": "jour.",
            "conceptId": "day"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-9",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 9,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E disse Deus: Ajuntem-se as \u00e1guas debaixo dos c\u00e9us num lugar; e apare\u00e7a a por\u00e7\u00e3o seca; e assim foi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "disse",
            "conceptId": "g1_disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Ajuntem-se",
            "conceptId": "g1_ajuntem-se"
          },
          {
            "index": 4,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 5,
            "rawWord": "\u00e1guas",
            "conceptId": "water"
          },
          {
            "index": 6,
            "rawWord": "debaixo",
            "conceptId": "g1_debaixo"
          },
          {
            "index": 7,
            "rawWord": "dos",
            "conceptId": "g1_dos"
          },
          {
            "index": 8,
            "rawWord": "c\u00e9us",
            "conceptId": "heavens"
          },
          {
            "index": 9,
            "rawWord": "num",
            "conceptId": "g1_num"
          },
          {
            "index": 10,
            "rawWord": "lugar;",
            "conceptId": "g1_lugar"
          },
          {
            "index": 11,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 12,
            "rawWord": "apare\u00e7a",
            "conceptId": "g1_apare\u00e7a"
          },
          {
            "index": 13,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 14,
            "rawWord": "por\u00e7\u00e3o",
            "conceptId": "g1_por\u00e7\u00e3o"
          },
          {
            "index": 15,
            "rawWord": "seca;",
            "conceptId": "g1_seca"
          },
          {
            "index": 16,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 17,
            "rawWord": "assim",
            "conceptId": "g1_assim"
          },
          {
            "index": 18,
            "rawWord": "foi.",
            "conceptId": "g1_foi"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "And God said, \"Let the water under the sky be gathered to one place, and let dry ground appear.\" And it was so.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,",
            "conceptId": "g1_said"
          },
          {
            "index": 3,
            "rawWord": "\"Let",
            "conceptId": "g1_let"
          },
          {
            "index": 4,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 5,
            "rawWord": "water",
            "conceptId": "water"
          },
          {
            "index": 6,
            "rawWord": "under",
            "conceptId": "g1_under"
          },
          {
            "index": 7,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 8,
            "rawWord": "sky",
            "conceptId": "heavens"
          },
          {
            "index": 9,
            "rawWord": "be",
            "conceptId": "g1_be"
          },
          {
            "index": 10,
            "rawWord": "gathered",
            "conceptId": "g1_gathered"
          },
          {
            "index": 11,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 12,
            "rawWord": "one",
            "conceptId": "g1_one"
          },
          {
            "index": 13,
            "rawWord": "place,",
            "conceptId": "g1_place"
          },
          {
            "index": 14,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 15,
            "rawWord": "let",
            "conceptId": "g1_let"
          },
          {
            "index": 16,
            "rawWord": "dry",
            "conceptId": "g1_dry"
          },
          {
            "index": 17,
            "rawWord": "ground",
            "conceptId": "g1_ground"
          },
          {
            "index": 18,
            "rawWord": "appear.\"",
            "conceptId": "g1_appear"
          },
          {
            "index": 19,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 20,
            "rawWord": "it",
            "conceptId": "g1_it"
          },
          {
            "index": 21,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 22,
            "rawWord": "so.",
            "conceptId": "g1_so"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u4ef0\u305b\u3089\u308c\u305f\u3002\u300c\u5929\u306e\u4e0b\u306e\u6c34\u304c\u4e00\u6240\u306b\u96c6\u307e\u308a\u3001\u304b\u308f\u3044\u305f\u5730\u304c\u73fe\u308c\u3088\u3002\u300d\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u4ef0\u305b\u3089\u308c\u305f",
            "conceptId": "g1_\u4ef0\u305b\u3089\u308c\u305f"
          },
          {
            "index": 2,
            "rawWord": "\u300c",
            "conceptId": null
          },
          {
            "index": 3,
            "rawWord": "\u5929\u306e",
            "conceptId": "heavens"
          },
          {
            "index": 4,
            "rawWord": "\u4e0b",
            "conceptId": "g1_\u4e0b"
          },
          {
            "index": 5,
            "rawWord": "\u306e",
            "conceptId": "g1_\u306e"
          },
          {
            "index": 6,
            "rawWord": "\u6c34",
            "conceptId": "water"
          },
          {
            "index": 7,
            "rawWord": "\u304c",
            "conceptId": "g1_\u304c"
          },
          {
            "index": 8,
            "rawWord": "\u4e00\u6240\u306b",
            "conceptId": "g1_\u4e00\u6240\u306b"
          },
          {
            "index": 9,
            "rawWord": "\u96c6\u307e\u308a",
            "conceptId": "g1_\u96c6\u307e\u308a"
          },
          {
            "index": 10,
            "rawWord": "\u304b\u308f\u3044\u305f",
            "conceptId": "g1_\u304b\u308f\u3044\u305f"
          },
          {
            "index": 11,
            "rawWord": "\u5730",
            "conceptId": "earth"
          },
          {
            "index": 12,
            "rawWord": "\u304c",
            "conceptId": "g1_\u304c"
          },
          {
            "index": 13,
            "rawWord": "\u73fe\u308c\u3088",
            "conceptId": "g1_\u73fe\u308c\u3088"
          },
          {
            "index": 14,
            "rawWord": "\u300d",
            "conceptId": null
          },
          {
            "index": 15,
            "rawWord": "\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f",
            "conceptId": "g1_\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu dit: Que les eaux qui sont au-dessous du ciel se rassemblent en un seul lieu, et que le sec paraisse. Et cela fut ainsi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "dit:",
            "conceptId": "g1_dit"
          },
          {
            "index": 2,
            "rawWord": "Que",
            "conceptId": "g1_que"
          },
          {
            "index": 3,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 4,
            "rawWord": "eaux",
            "conceptId": "water"
          },
          {
            "index": 5,
            "rawWord": "qui",
            "conceptId": "g1_qui"
          },
          {
            "index": 6,
            "rawWord": "sont",
            "conceptId": "g1_sont"
          },
          {
            "index": 7,
            "rawWord": "au-dessous",
            "conceptId": "g1_au-dessous"
          },
          {
            "index": 8,
            "rawWord": "du",
            "conceptId": "g1_du"
          },
          {
            "index": 9,
            "rawWord": "ciel",
            "conceptId": "g1_ciel"
          },
          {
            "index": 10,
            "rawWord": "se",
            "conceptId": "g1_se"
          },
          {
            "index": 11,
            "rawWord": "rassemblent",
            "conceptId": "g1_rassemblent"
          },
          {
            "index": 12,
            "rawWord": "en",
            "conceptId": "g1_en"
          },
          {
            "index": 13,
            "rawWord": "un",
            "conceptId": "g1_un"
          },
          {
            "index": 14,
            "rawWord": "seul",
            "conceptId": "g1_seul"
          },
          {
            "index": 15,
            "rawWord": "lieu,",
            "conceptId": "g1_lieu"
          },
          {
            "index": 16,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 17,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 18,
            "rawWord": "le",
            "conceptId": "g1_le"
          },
          {
            "index": 19,
            "rawWord": "sec",
            "conceptId": "g1_sec"
          },
          {
            "index": 20,
            "rawWord": "paraisse.",
            "conceptId": "g1_paraisse"
          },
          {
            "index": 21,
            "rawWord": "Et",
            "conceptId": "g1_et"
          },
          {
            "index": 22,
            "rawWord": "cela",
            "conceptId": "g1_cela"
          },
          {
            "index": 23,
            "rawWord": "fut",
            "conceptId": "g1_fut"
          },
          {
            "index": 24,
            "rawWord": "ainsi.",
            "conceptId": "g1_ainsi"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-10",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 10,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E chamou Deus \u00e0 por\u00e7\u00e3o seca Terra; e ao ajuntamento das \u00e1guas chamou Mares; e viu Deus que era bom.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "chamou",
            "conceptId": "g1_chamou"
          },
          {
            "index": 2,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 4,
            "rawWord": "por\u00e7\u00e3o",
            "conceptId": "g1_por\u00e7\u00e3o"
          },
          {
            "index": 5,
            "rawWord": "seca",
            "conceptId": "g1_seca"
          },
          {
            "index": 6,
            "rawWord": "Terra;",
            "conceptId": "earth"
          },
          {
            "index": 7,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 8,
            "rawWord": "ao",
            "conceptId": "g1_ao"
          },
          {
            "index": 9,
            "rawWord": "ajuntamento",
            "conceptId": "g1_ajuntamento"
          },
          {
            "index": 10,
            "rawWord": "das",
            "conceptId": "g1_das"
          },
          {
            "index": 11,
            "rawWord": "\u00e1guas",
            "conceptId": "water"
          },
          {
            "index": 12,
            "rawWord": "chamou",
            "conceptId": "g1_chamou"
          },
          {
            "index": 13,
            "rawWord": "Mares;",
            "conceptId": "g1_mares"
          },
          {
            "index": 14,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 15,
            "rawWord": "viu",
            "conceptId": "g1_viu"
          },
          {
            "index": 16,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 17,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 18,
            "rawWord": "era",
            "conceptId": "g1_era"
          },
          {
            "index": 19,
            "rawWord": "bom.",
            "conceptId": "good"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "God called the dry ground \"land,\" and the gathered waters he called \"seas.\" And God saw that it was good.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "called",
            "conceptId": "g1_called"
          },
          {
            "index": 2,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 3,
            "rawWord": "dry",
            "conceptId": "g1_dry"
          },
          {
            "index": 4,
            "rawWord": "ground",
            "conceptId": "g1_ground"
          },
          {
            "index": 5,
            "rawWord": "\"land,\"",
            "conceptId": "g1_land"
          },
          {
            "index": 6,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 7,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 8,
            "rawWord": "gathered",
            "conceptId": "g1_gathered"
          },
          {
            "index": 9,
            "rawWord": "waters",
            "conceptId": "water"
          },
          {
            "index": 10,
            "rawWord": "he",
            "conceptId": "g1_he"
          },
          {
            "index": 11,
            "rawWord": "called",
            "conceptId": "g1_called"
          },
          {
            "index": 12,
            "rawWord": "\"seas.\"",
            "conceptId": "g1_seas"
          },
          {
            "index": 13,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 14,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 15,
            "rawWord": "saw",
            "conceptId": "g1_saw"
          },
          {
            "index": 16,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 17,
            "rawWord": "it",
            "conceptId": "g1_it"
          },
          {
            "index": 18,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 19,
            "rawWord": "good.",
            "conceptId": "good"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u304b\u308f\u3044\u305f\u5730\u3092\u9678\u3068\u540d\u3065\u3051\u3001\u6c34\u306e\u96c6\u307e\u3063\u305f\u6240\u3092\u6d77\u3068\u540d\u3065\u3051\u3089\u308c\u305f\u3002\u795e\u306f\u305d\u308c\u3092\u826f\u3057\u3068\u898b\u3089\u308c\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u304b\u308f\u3044\u305f",
            "conceptId": "g1_\u304b\u308f\u3044\u305f"
          },
          {
            "index": 2,
            "rawWord": "\u5730\u3092",
            "conceptId": "earth"
          },
          {
            "index": 3,
            "rawWord": "\u9678\u3068",
            "conceptId": "g1_\u9678\u3068"
          },
          {
            "index": 4,
            "rawWord": "\u540d\u3065\u3051",
            "conceptId": "g1_\u540d\u3065\u3051"
          },
          {
            "index": 5,
            "rawWord": "\u6c34\u306e",
            "conceptId": "water"
          },
          {
            "index": 6,
            "rawWord": "\u96c6\u307e\u3063\u305f",
            "conceptId": "g1_\u96c6\u307e\u3063\u305f"
          },
          {
            "index": 7,
            "rawWord": "\u6240\u3092",
            "conceptId": "g1_\u6240\u3092"
          },
          {
            "index": 8,
            "rawWord": "\u6d77\u3068",
            "conceptId": "g1_\u6d77\u3068"
          },
          {
            "index": 9,
            "rawWord": "\u540d\u3065\u3051\u3089\u308c\u305f",
            "conceptId": "g1_\u540d\u3065\u3051\u3089\u308c\u305f"
          },
          {
            "index": 10,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 11,
            "rawWord": "\u305d\u308c\u3092",
            "conceptId": "g1_\u305d\u308c\u3092"
          },
          {
            "index": 12,
            "rawWord": "\u826f\u3057\u3068",
            "conceptId": "good"
          },
          {
            "index": 13,
            "rawWord": "\u898b\u3089\u308c\u305f",
            "conceptId": "g1_\u898b\u3089\u308c\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu appela le sec terre, et il appela l'amas des eaux mers. Dieu vit que cela \u00e9tait bon.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "appela",
            "conceptId": "g1_appela"
          },
          {
            "index": 2,
            "rawWord": "le",
            "conceptId": "g1_le"
          },
          {
            "index": 3,
            "rawWord": "sec",
            "conceptId": "g1_sec"
          },
          {
            "index": 4,
            "rawWord": "terre,",
            "conceptId": "earth"
          },
          {
            "index": 5,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 6,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 7,
            "rawWord": "appela",
            "conceptId": "g1_appela"
          },
          {
            "index": 8,
            "rawWord": "l'amas",
            "conceptId": "g1_amas"
          },
          {
            "index": 9,
            "rawWord": "des",
            "conceptId": "g1_des"
          },
          {
            "index": 10,
            "rawWord": "eaux",
            "conceptId": "water"
          },
          {
            "index": 11,
            "rawWord": "mers.",
            "conceptId": "g1_mers"
          },
          {
            "index": 12,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 13,
            "rawWord": "vit",
            "conceptId": "g1_vit"
          },
          {
            "index": 14,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 15,
            "rawWord": "cela",
            "conceptId": "g1_cela"
          },
          {
            "index": 16,
            "rawWord": "\u00e9tait",
            "conceptId": "g1_\u00e9tait"
          },
          {
            "index": 17,
            "rawWord": "bon.",
            "conceptId": "good"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-11",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 11,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E disse Deus: Produza a terra erva verde, erva que d\u00ea semente, \u00e1rvore frut\u00edfera que d\u00ea fruto segundo a sua esp\u00e9cie, cuja semente esteja nela sobre a terra; e assim foi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "disse",
            "conceptId": "g1_disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Produza",
            "conceptId": "g1_produza"
          },
          {
            "index": 4,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 5,
            "rawWord": "terra",
            "conceptId": "earth"
          },
          {
            "index": 6,
            "rawWord": "erva",
            "conceptId": "g1_erva"
          },
          {
            "index": 7,
            "rawWord": "verde,",
            "conceptId": "g1_verde"
          },
          {
            "index": 8,
            "rawWord": "erva",
            "conceptId": "g1_erva"
          },
          {
            "index": 9,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 10,
            "rawWord": "d\u00ea",
            "conceptId": "g1_d\u00ea"
          },
          {
            "index": 11,
            "rawWord": "semente,",
            "conceptId": "g1_semente"
          },
          {
            "index": 12,
            "rawWord": "\u00e1rvore",
            "conceptId": "tree"
          },
          {
            "index": 13,
            "rawWord": "frut\u00edfera",
            "conceptId": "g1_frut\u00edfera"
          },
          {
            "index": 14,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 15,
            "rawWord": "d\u00ea",
            "conceptId": "g1_d\u00ea"
          },
          {
            "index": 16,
            "rawWord": "fruto",
            "conceptId": "g1_fruto"
          },
          {
            "index": 17,
            "rawWord": "segundo",
            "conceptId": "g1_segundo"
          },
          {
            "index": 18,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 19,
            "rawWord": "sua",
            "conceptId": "g1_sua"
          },
          {
            "index": 20,
            "rawWord": "esp\u00e9cie,",
            "conceptId": "g1_esp\u00e9cie"
          },
          {
            "index": 21,
            "rawWord": "cuja",
            "conceptId": "g1_cuja"
          },
          {
            "index": 22,
            "rawWord": "semente",
            "conceptId": "g1_semente"
          },
          {
            "index": 23,
            "rawWord": "esteja",
            "conceptId": "g1_esteja"
          },
          {
            "index": 24,
            "rawWord": "nela",
            "conceptId": "g1_nela"
          },
          {
            "index": 25,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 26,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 27,
            "rawWord": "terra;",
            "conceptId": "earth"
          },
          {
            "index": 28,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 29,
            "rawWord": "assim",
            "conceptId": "g1_assim"
          },
          {
            "index": 30,
            "rawWord": "foi.",
            "conceptId": "g1_foi"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "Then God said, \"Let the land produce vegetation: seed-bearing plants and trees on the land that bear fruit with seed in it, according to their various kinds.\" And it was so.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Then",
            "conceptId": "g1_then"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,",
            "conceptId": "g1_said"
          },
          {
            "index": 3,
            "rawWord": "\"Let",
            "conceptId": "g1_let"
          },
          {
            "index": 4,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 5,
            "rawWord": "land",
            "conceptId": "g1_land"
          },
          {
            "index": 6,
            "rawWord": "produce",
            "conceptId": "g1_produce"
          },
          {
            "index": 7,
            "rawWord": "vegetation:",
            "conceptId": "vegetation"
          },
          {
            "index": 8,
            "rawWord": "seed-bearing",
            "conceptId": "g1_seed-bearing"
          },
          {
            "index": 9,
            "rawWord": "plants",
            "conceptId": "vegetation"
          },
          {
            "index": 10,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 11,
            "rawWord": "trees",
            "conceptId": "tree"
          },
          {
            "index": 12,
            "rawWord": "on",
            "conceptId": "g1_on"
          },
          {
            "index": 13,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 14,
            "rawWord": "land",
            "conceptId": "g1_land"
          },
          {
            "index": 15,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 16,
            "rawWord": "bear",
            "conceptId": "g1_bear"
          },
          {
            "index": 17,
            "rawWord": "fruit",
            "conceptId": "g1_fruit"
          },
          {
            "index": 18,
            "rawWord": "with",
            "conceptId": "g1_with"
          },
          {
            "index": 19,
            "rawWord": "seed",
            "conceptId": "g1_seed"
          },
          {
            "index": 20,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 21,
            "rawWord": "it,",
            "conceptId": "g1_it"
          },
          {
            "index": 22,
            "rawWord": "according",
            "conceptId": "g1_according"
          },
          {
            "index": 23,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 24,
            "rawWord": "their",
            "conceptId": "g1_their"
          },
          {
            "index": 25,
            "rawWord": "various",
            "conceptId": "g1_various"
          },
          {
            "index": 26,
            "rawWord": "kinds.\"",
            "conceptId": "g1_kinds"
          },
          {
            "index": 27,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 28,
            "rawWord": "it",
            "conceptId": "g1_it"
          },
          {
            "index": 29,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 30,
            "rawWord": "so.",
            "conceptId": "g1_so"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u4ef0\u305b\u3089\u308c\u305f\u3002\u300c\u5730\u306f\u690d\u7269\u3092\u3001\u7a2e\u3092\u751f\u3058\u308b\u8349\u3001\u7a2e\u306e\u3042\u308b\u5b9f\u3092\u7d50\u3076\u679c\u6a39\u3092\u3001\u305d\u308c\u305e\u308c\u306e\u7a2e\u985e\u306b\u3057\u305f\u304c\u3063\u3066\u5730\u306e\u4e0a\u306b\u751f\u305c\u3088\u3002\u300d\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u4ef0\u305b\u3089\u308c\u305f",
            "conceptId": "g1_\u4ef0\u305b\u3089\u308c\u305f"
          },
          {
            "index": 2,
            "rawWord": "\u300c",
            "conceptId": null
          },
          {
            "index": 3,
            "rawWord": "\u5730\u306f",
            "conceptId": "earth"
          },
          {
            "index": 4,
            "rawWord": "\u690d\u7269\u3092",
            "conceptId": "vegetation"
          },
          {
            "index": 5,
            "rawWord": "\u7a2e\u3092",
            "conceptId": "g1_\u7a2e\u3092"
          },
          {
            "index": 6,
            "rawWord": "\u751f\u3058\u308b",
            "conceptId": "g1_\u751f\u3058\u308b"
          },
          {
            "index": 7,
            "rawWord": "\u8349",
            "conceptId": "vegetation"
          },
          {
            "index": 8,
            "rawWord": "\u7a2e\u306e\u3042\u308b",
            "conceptId": "g1_\u7a2e\u306e\u3042\u308b"
          },
          {
            "index": 9,
            "rawWord": "\u5b9f\u3092\u7d50\u3076",
            "conceptId": "g1_\u5b9f\u3092\u7d50\u3076"
          },
          {
            "index": 10,
            "rawWord": "\u679c\u6a39\u3092",
            "conceptId": "tree"
          },
          {
            "index": 11,
            "rawWord": "\u305d\u308c\u305e\u308c\u306e",
            "conceptId": "g1_\u305d\u308c\u305e\u308c\u306e"
          },
          {
            "index": 12,
            "rawWord": "\u7a2e",
            "conceptId": "g1_\u7a2e"
          },
          {
            "index": 13,
            "rawWord": "\u985e\u306b\u3057\u305f\u304c\u3063\u3066",
            "conceptId": "g1_\u985e\u306b\u3057\u305f\u304c\u3063\u3066"
          },
          {
            "index": 14,
            "rawWord": "\u5730\u306e",
            "conceptId": "earth"
          },
          {
            "index": 15,
            "rawWord": "\u4e0a\u306b",
            "conceptId": "g1_\u4e0a\u306b"
          },
          {
            "index": 16,
            "rawWord": "\u751f\u305c\u3088",
            "conceptId": "g1_\u751f\u305c\u3088"
          },
          {
            "index": 17,
            "rawWord": "\u300d",
            "conceptId": null
          },
          {
            "index": 18,
            "rawWord": "\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f",
            "conceptId": "g1_\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Puis Dieu dit: Que la terre produise de la verdure, de l'herbe portant de la semence, des arbres fruitiers donnant du fruit selon leur esp\u00e8ce et ayant en eux leur semence sur la terre. Et cela fut ainsi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Puis",
            "conceptId": "g1_puis"
          },
          {
            "index": 1,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "dit:",
            "conceptId": "g1_dit"
          },
          {
            "index": 3,
            "rawWord": "Que",
            "conceptId": "g1_que"
          },
          {
            "index": 4,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 5,
            "rawWord": "terre",
            "conceptId": "earth"
          },
          {
            "index": 6,
            "rawWord": "produise",
            "conceptId": "g1_produise"
          },
          {
            "index": 7,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 8,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 9,
            "rawWord": "verdure,",
            "conceptId": "g1_verdure"
          },
          {
            "index": 10,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 11,
            "rawWord": "l'herbe",
            "conceptId": "g1_herbe"
          },
          {
            "index": 12,
            "rawWord": "portant",
            "conceptId": "g1_portant"
          },
          {
            "index": 13,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 14,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 15,
            "rawWord": "semence,",
            "conceptId": "g1_semence"
          },
          {
            "index": 16,
            "rawWord": "des",
            "conceptId": "g1_des"
          },
          {
            "index": 17,
            "rawWord": "arbres",
            "conceptId": "tree"
          },
          {
            "index": 18,
            "rawWord": "fruitiers",
            "conceptId": "g1_fruitiers"
          },
          {
            "index": 19,
            "rawWord": "donnant",
            "conceptId": "g1_donnant"
          },
          {
            "index": 20,
            "rawWord": "du",
            "conceptId": "g1_du"
          },
          {
            "index": 21,
            "rawWord": "fruit",
            "conceptId": "g1_fruit"
          },
          {
            "index": 22,
            "rawWord": "selon",
            "conceptId": "g1_selon"
          },
          {
            "index": 23,
            "rawWord": "leur",
            "conceptId": "g1_leur"
          },
          {
            "index": 24,
            "rawWord": "esp\u00e8ce",
            "conceptId": "g1_esp\u00e8ce"
          },
          {
            "index": 25,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 26,
            "rawWord": "ayant",
            "conceptId": "g1_ayant"
          },
          {
            "index": 27,
            "rawWord": "en",
            "conceptId": "g1_en"
          },
          {
            "index": 28,
            "rawWord": "eux",
            "conceptId": "g1_eux"
          },
          {
            "index": 29,
            "rawWord": "leur",
            "conceptId": "g1_leur"
          },
          {
            "index": 30,
            "rawWord": "semence",
            "conceptId": "g1_semence"
          },
          {
            "index": 31,
            "rawWord": "sur",
            "conceptId": "g1_sur"
          },
          {
            "index": 32,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 33,
            "rawWord": "terre.",
            "conceptId": "earth"
          },
          {
            "index": 34,
            "rawWord": "Et",
            "conceptId": "g1_et"
          },
          {
            "index": 35,
            "rawWord": "cela",
            "conceptId": "g1_cela"
          },
          {
            "index": 36,
            "rawWord": "fut",
            "conceptId": "g1_fut"
          },
          {
            "index": 37,
            "rawWord": "ainsi.",
            "conceptId": "g1_ainsi"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-12",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 12,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E a terra produziu erva, erva dando semente conforme a sua esp\u00e9cie, e a \u00e1rvore frut\u00edfera, cuja semente estava nela conforme a sua esp\u00e9cie; e viu Deus que era bom.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 2,
            "rawWord": "terra",
            "conceptId": "earth"
          },
          {
            "index": 3,
            "rawWord": "produziu",
            "conceptId": "g1_produziu"
          },
          {
            "index": 4,
            "rawWord": "erva,",
            "conceptId": "g1_erva"
          },
          {
            "index": 5,
            "rawWord": "erva",
            "conceptId": "g1_erva"
          },
          {
            "index": 6,
            "rawWord": "dando",
            "conceptId": "g1_dando"
          },
          {
            "index": 7,
            "rawWord": "semente",
            "conceptId": "g1_semente"
          },
          {
            "index": 8,
            "rawWord": "conforme",
            "conceptId": "g1_conforme"
          },
          {
            "index": 9,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 10,
            "rawWord": "sua",
            "conceptId": "g1_sua"
          },
          {
            "index": 11,
            "rawWord": "esp\u00e9cie,",
            "conceptId": "g1_esp\u00e9cie"
          },
          {
            "index": 12,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 13,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 14,
            "rawWord": "\u00e1rvore",
            "conceptId": "tree"
          },
          {
            "index": 15,
            "rawWord": "frut\u00edfera,",
            "conceptId": "g1_frut\u00edfera"
          },
          {
            "index": 16,
            "rawWord": "cuja",
            "conceptId": "g1_cuja"
          },
          {
            "index": 17,
            "rawWord": "semente",
            "conceptId": "g1_semente"
          },
          {
            "index": 18,
            "rawWord": "estava",
            "conceptId": "g1_estava"
          },
          {
            "index": 19,
            "rawWord": "nela",
            "conceptId": "g1_nela"
          },
          {
            "index": 20,
            "rawWord": "conforme",
            "conceptId": "g1_conforme"
          },
          {
            "index": 21,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 22,
            "rawWord": "sua",
            "conceptId": "g1_sua"
          },
          {
            "index": 23,
            "rawWord": "esp\u00e9cie;",
            "conceptId": "g1_esp\u00e9cie"
          },
          {
            "index": 24,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 25,
            "rawWord": "viu",
            "conceptId": "g1_viu"
          },
          {
            "index": 26,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 27,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 28,
            "rawWord": "era",
            "conceptId": "g1_era"
          },
          {
            "index": 29,
            "rawWord": "bom.",
            "conceptId": "good"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "The land produced vegetation: plants bearing seed according to their kinds and trees bearing fruit with seed in it according to their kinds. And God saw that it was good.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "The",
            "conceptId": "g1_the"
          },
          {
            "index": 1,
            "rawWord": "land",
            "conceptId": "g1_land"
          },
          {
            "index": 2,
            "rawWord": "produced",
            "conceptId": "g1_produced"
          },
          {
            "index": 3,
            "rawWord": "vegetation:",
            "conceptId": "vegetation"
          },
          {
            "index": 4,
            "rawWord": "plants",
            "conceptId": "vegetation"
          },
          {
            "index": 5,
            "rawWord": "bearing",
            "conceptId": "g1_bearing"
          },
          {
            "index": 6,
            "rawWord": "seed",
            "conceptId": "g1_seed"
          },
          {
            "index": 7,
            "rawWord": "according",
            "conceptId": "g1_according"
          },
          {
            "index": 8,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 9,
            "rawWord": "their",
            "conceptId": "g1_their"
          },
          {
            "index": 10,
            "rawWord": "kinds",
            "conceptId": "g1_kinds"
          },
          {
            "index": 11,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 12,
            "rawWord": "trees",
            "conceptId": "tree"
          },
          {
            "index": 13,
            "rawWord": "bearing",
            "conceptId": "g1_bearing"
          },
          {
            "index": 14,
            "rawWord": "fruit",
            "conceptId": "g1_fruit"
          },
          {
            "index": 15,
            "rawWord": "with",
            "conceptId": "g1_with"
          },
          {
            "index": 16,
            "rawWord": "seed",
            "conceptId": "g1_seed"
          },
          {
            "index": 17,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 18,
            "rawWord": "it",
            "conceptId": "g1_it"
          },
          {
            "index": 19,
            "rawWord": "according",
            "conceptId": "g1_according"
          },
          {
            "index": 20,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 21,
            "rawWord": "their",
            "conceptId": "g1_their"
          },
          {
            "index": 22,
            "rawWord": "kinds.",
            "conceptId": "g1_kinds"
          },
          {
            "index": 23,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 24,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 25,
            "rawWord": "saw",
            "conceptId": "g1_saw"
          },
          {
            "index": 26,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 27,
            "rawWord": "it",
            "conceptId": "g1_it"
          },
          {
            "index": 28,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 29,
            "rawWord": "good.",
            "conceptId": "good"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u5730\u306f\u690d\u7269\u3092\u3001\u3059\u306a\u308f\u3061\u7a2e\u3092\u751f\u3058\u308b\u8349\u3092\u3001\u305d\u308c\u305e\u308c\u306e\u7a2e\u985e\u306b\u3057\u305f\u304c\u3063\u3066\u3001\u307e\u305f\u7a2e\u306e\u3042\u308b\u5b9f\u3092\u7d50\u3076\u6728\u3092\u3001\u305d\u308c\u305e\u308c\u306e\u7a2e\u985e\u306b\u3057\u305f\u304c\u3063\u3066\u751f\u3058\u3055\u305b\u305f\u3002\u795e\u306f\u305d\u308c\u3092\u826f\u3057\u3068\u898b\u3089\u308c\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u5730\u306f",
            "conceptId": "earth"
          },
          {
            "index": 1,
            "rawWord": "\u690d\u7269\u3092",
            "conceptId": "vegetation"
          },
          {
            "index": 2,
            "rawWord": "\u3059\u306a\u308f\u3061",
            "conceptId": "g1_\u3059\u306a\u308f\u3061"
          },
          {
            "index": 3,
            "rawWord": "\u7a2e\u3092",
            "conceptId": "g1_\u7a2e\u3092"
          },
          {
            "index": 4,
            "rawWord": "\u751f\u3058\u308b",
            "conceptId": "g1_\u751f\u3058\u308b"
          },
          {
            "index": 5,
            "rawWord": "\u8349",
            "conceptId": "vegetation"
          },
          {
            "index": 6,
            "rawWord": "\u3092",
            "conceptId": "g1_\u3092"
          },
          {
            "index": 7,
            "rawWord": "\u305d\u308c\u305e\u308c\u306e",
            "conceptId": "g1_\u305d\u308c\u305e\u308c\u306e"
          },
          {
            "index": 8,
            "rawWord": "\u7a2e",
            "conceptId": "g1_\u7a2e"
          },
          {
            "index": 9,
            "rawWord": "\u985e\u306b\u3057\u305f\u304c\u3063\u3066",
            "conceptId": "g1_\u985e\u306b\u3057\u305f\u304c\u3063\u3066"
          },
          {
            "index": 10,
            "rawWord": "\u307e\u305f",
            "conceptId": "g1_\u307e\u305f"
          },
          {
            "index": 11,
            "rawWord": "\u7a2e\u306e\u3042\u308b",
            "conceptId": "g1_\u7a2e\u306e\u3042\u308b"
          },
          {
            "index": 12,
            "rawWord": "\u5b9f\u3092\u7d50\u3076",
            "conceptId": "g1_\u5b9f\u3092\u7d50\u3076"
          },
          {
            "index": 13,
            "rawWord": "\u6728\u3092",
            "conceptId": "tree"
          },
          {
            "index": 14,
            "rawWord": "\u305d\u308c\u305e\u308c\u306e",
            "conceptId": "g1_\u305d\u308c\u305e\u308c\u306e"
          },
          {
            "index": 15,
            "rawWord": "\u7a2e",
            "conceptId": "g1_\u7a2e"
          },
          {
            "index": 16,
            "rawWord": "\u985e\u306b\u3057\u305f\u304c\u3063\u3066",
            "conceptId": "g1_\u985e\u306b\u3057\u305f\u304c\u3063\u3066"
          },
          {
            "index": 17,
            "rawWord": "\u751f\u3058\u3055\u305b\u305f",
            "conceptId": "g1_\u751f\u3058\u3055\u305b\u305f"
          },
          {
            "index": 18,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 19,
            "rawWord": "\u305d\u308c\u3092",
            "conceptId": "g1_\u305d\u308c\u3092"
          },
          {
            "index": 20,
            "rawWord": "\u826f\u3057\u3068",
            "conceptId": "good"
          },
          {
            "index": 21,
            "rawWord": "\u898b\u3089\u308c\u305f",
            "conceptId": "g1_\u898b\u3089\u308c\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "La terre produisit de la verdure, de l'herbe portant de la semence selon son esp\u00e8ce, et des arbres donnant du fruit et ayant en eux leur semence selon leur esp\u00e8ce. Dieu vit que cela \u00e9tait bon.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "La",
            "conceptId": "g1_la"
          },
          {
            "index": 1,
            "rawWord": "terre",
            "conceptId": "earth"
          },
          {
            "index": 2,
            "rawWord": "produisit",
            "conceptId": "g1_produisit"
          },
          {
            "index": 3,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 4,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 5,
            "rawWord": "verdure,",
            "conceptId": "g1_verdure"
          },
          {
            "index": 6,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 7,
            "rawWord": "l'herbe",
            "conceptId": "g1_herbe"
          },
          {
            "index": 8,
            "rawWord": "portant",
            "conceptId": "g1_portant"
          },
          {
            "index": 9,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 10,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 11,
            "rawWord": "semence",
            "conceptId": "g1_semence"
          },
          {
            "index": 12,
            "rawWord": "selon",
            "conceptId": "g1_selon"
          },
          {
            "index": 13,
            "rawWord": "son",
            "conceptId": "g1_son"
          },
          {
            "index": 14,
            "rawWord": "esp\u00e8ce,",
            "conceptId": "g1_esp\u00e8ce"
          },
          {
            "index": 15,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 16,
            "rawWord": "des",
            "conceptId": "g1_des"
          },
          {
            "index": 17,
            "rawWord": "arbres",
            "conceptId": "tree"
          },
          {
            "index": 18,
            "rawWord": "donnant",
            "conceptId": "g1_donnant"
          },
          {
            "index": 19,
            "rawWord": "du",
            "conceptId": "g1_du"
          },
          {
            "index": 20,
            "rawWord": "fruit",
            "conceptId": "g1_fruit"
          },
          {
            "index": 21,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 22,
            "rawWord": "ayant",
            "conceptId": "g1_ayant"
          },
          {
            "index": 23,
            "rawWord": "en",
            "conceptId": "g1_en"
          },
          {
            "index": 24,
            "rawWord": "eux",
            "conceptId": "g1_eux"
          },
          {
            "index": 25,
            "rawWord": "leur",
            "conceptId": "g1_leur"
          },
          {
            "index": 26,
            "rawWord": "semence",
            "conceptId": "g1_semence"
          },
          {
            "index": 27,
            "rawWord": "selon",
            "conceptId": "g1_selon"
          },
          {
            "index": 28,
            "rawWord": "leur",
            "conceptId": "g1_leur"
          },
          {
            "index": 29,
            "rawWord": "esp\u00e8ce.",
            "conceptId": "g1_esp\u00e8ce"
          },
          {
            "index": 30,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 31,
            "rawWord": "vit",
            "conceptId": "g1_vit"
          },
          {
            "index": 32,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 33,
            "rawWord": "cela",
            "conceptId": "g1_cela"
          },
          {
            "index": 34,
            "rawWord": "\u00e9tait",
            "conceptId": "g1_\u00e9tait"
          },
          {
            "index": 35,
            "rawWord": "bon.",
            "conceptId": "good"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-13",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 13,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E foi a tarde e a manh\u00e3, o dia terceiro.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "foi",
            "conceptId": "g1_foi"
          },
          {
            "index": 2,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 3,
            "rawWord": "tarde",
            "conceptId": "evening"
          },
          {
            "index": 4,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 5,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 6,
            "rawWord": "manh\u00e3,",
            "conceptId": "morning"
          },
          {
            "index": 7,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 8,
            "rawWord": "dia",
            "conceptId": "day"
          },
          {
            "index": 9,
            "rawWord": "terceiro.",
            "conceptId": "g1_terceiro"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "And there was evening, and there was morning\u2014the third day.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 1,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 2,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 3,
            "rawWord": "evening,",
            "conceptId": "evening"
          },
          {
            "index": 4,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 5,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 6,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 7,
            "rawWord": "morning\u2014the",
            "conceptId": "g1_morningthe"
          },
          {
            "index": 8,
            "rawWord": "third",
            "conceptId": "g1_third"
          },
          {
            "index": 9,
            "rawWord": "day.",
            "conceptId": "day"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u5915\u304c\u3042\u308a\u3001\u671d\u304c\u3042\u3063\u305f\u3002\u7b2c\u4e09\u65e5\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u5915\u304c\u3042\u308a",
            "conceptId": "evening"
          },
          {
            "index": 1,
            "rawWord": "\u671d\u304c\u3042\u3063\u305f",
            "conceptId": "morning"
          },
          {
            "index": 2,
            "rawWord": "\u7b2c\u4e09\u65e5",
            "conceptId": "day"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Ainsi, il y eut un soir, et il y eut un matin: ce fut le troisi\u00e8me jour.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Ainsi,",
            "conceptId": "g1_ainsi"
          },
          {
            "index": 1,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 2,
            "rawWord": "y",
            "conceptId": "g1_y"
          },
          {
            "index": 3,
            "rawWord": "eut",
            "conceptId": "g1_eut"
          },
          {
            "index": 4,
            "rawWord": "un",
            "conceptId": "g1_un"
          },
          {
            "index": 5,
            "rawWord": "soir,",
            "conceptId": "evening"
          },
          {
            "index": 6,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 7,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 8,
            "rawWord": "y",
            "conceptId": "g1_y"
          },
          {
            "index": 9,
            "rawWord": "eut",
            "conceptId": "g1_eut"
          },
          {
            "index": 10,
            "rawWord": "un",
            "conceptId": "g1_un"
          },
          {
            "index": 11,
            "rawWord": "matin:",
            "conceptId": "morning"
          },
          {
            "index": 12,
            "rawWord": "ce",
            "conceptId": "g1_ce"
          },
          {
            "index": 13,
            "rawWord": "fut",
            "conceptId": "g1_fut"
          },
          {
            "index": 14,
            "rawWord": "le",
            "conceptId": "g1_le"
          },
          {
            "index": 15,
            "rawWord": "troisi\u00e8me",
            "conceptId": "g1_troisi\u00e8me"
          },
          {
            "index": 16,
            "rawWord": "jour.",
            "conceptId": "day"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-14",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 14,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E disse Deus: Haja luminares na expans\u00e3o dos c\u00e9us, para haver separa\u00e7\u00e3o entre o dia e a noite; e sejam eles para sinais e para tempos determinados e para dias e anos.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "disse",
            "conceptId": "g1_disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Haja",
            "conceptId": "g1_haja"
          },
          {
            "index": 4,
            "rawWord": "luminares",
            "conceptId": "sun_moon_stars"
          },
          {
            "index": 5,
            "rawWord": "na",
            "conceptId": "g1_na"
          },
          {
            "index": 6,
            "rawWord": "expans\u00e3o",
            "conceptId": "firmament"
          },
          {
            "index": 7,
            "rawWord": "dos",
            "conceptId": "g1_dos"
          },
          {
            "index": 8,
            "rawWord": "c\u00e9us,",
            "conceptId": "heavens"
          },
          {
            "index": 9,
            "rawWord": "para",
            "conceptId": "g1_para"
          },
          {
            "index": 10,
            "rawWord": "haver",
            "conceptId": "g1_haver"
          },
          {
            "index": 11,
            "rawWord": "separa\u00e7\u00e3o",
            "conceptId": "g1_separa\u00e7\u00e3o"
          },
          {
            "index": 12,
            "rawWord": "entre",
            "conceptId": "g1_entre"
          },
          {
            "index": 13,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 14,
            "rawWord": "dia",
            "conceptId": "day"
          },
          {
            "index": 15,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 16,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 17,
            "rawWord": "noite;",
            "conceptId": "night"
          },
          {
            "index": 18,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 19,
            "rawWord": "sejam",
            "conceptId": "g1_sejam"
          },
          {
            "index": 20,
            "rawWord": "eles",
            "conceptId": "g1_eles"
          },
          {
            "index": 21,
            "rawWord": "para",
            "conceptId": "g1_para"
          },
          {
            "index": 22,
            "rawWord": "sinais",
            "conceptId": "g1_sinais"
          },
          {
            "index": 23,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 24,
            "rawWord": "para",
            "conceptId": "g1_para"
          },
          {
            "index": 25,
            "rawWord": "tempos",
            "conceptId": "g1_tempos"
          },
          {
            "index": 26,
            "rawWord": "determinados",
            "conceptId": "g1_determinados"
          },
          {
            "index": 27,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 28,
            "rawWord": "para",
            "conceptId": "g1_para"
          },
          {
            "index": 29,
            "rawWord": "dias",
            "conceptId": "g1_dias"
          },
          {
            "index": 30,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 31,
            "rawWord": "anos.",
            "conceptId": "g1_anos"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "And God said, \"Let there be lights in the vault of the sky to separate the day from the night, and let them serve as signs to mark sacred times, and days and years,\"",
        "tokens": [
          {
            "index": 0,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,",
            "conceptId": "g1_said"
          },
          {
            "index": 3,
            "rawWord": "\"Let",
            "conceptId": "g1_let"
          },
          {
            "index": 4,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 5,
            "rawWord": "be",
            "conceptId": "g1_be"
          },
          {
            "index": 6,
            "rawWord": "lights",
            "conceptId": "sun_moon_stars"
          },
          {
            "index": 7,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 8,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 9,
            "rawWord": "vault",
            "conceptId": "firmament"
          },
          {
            "index": 10,
            "rawWord": "of",
            "conceptId": "g1_of"
          },
          {
            "index": 11,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 12,
            "rawWord": "sky",
            "conceptId": "heavens"
          },
          {
            "index": 13,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 14,
            "rawWord": "separate",
            "conceptId": "g1_separate"
          },
          {
            "index": 15,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 16,
            "rawWord": "day",
            "conceptId": "day"
          },
          {
            "index": 17,
            "rawWord": "from",
            "conceptId": "g1_from"
          },
          {
            "index": 18,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 19,
            "rawWord": "night,",
            "conceptId": "night"
          },
          {
            "index": 20,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 21,
            "rawWord": "let",
            "conceptId": "g1_let"
          },
          {
            "index": 22,
            "rawWord": "them",
            "conceptId": "g1_them"
          },
          {
            "index": 23,
            "rawWord": "serve",
            "conceptId": "g1_serve"
          },
          {
            "index": 24,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 25,
            "rawWord": "signs",
            "conceptId": "g1_signs"
          },
          {
            "index": 26,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 27,
            "rawWord": "mark",
            "conceptId": "g1_mark"
          },
          {
            "index": 28,
            "rawWord": "sacred",
            "conceptId": "g1_sacred"
          },
          {
            "index": 29,
            "rawWord": "times,",
            "conceptId": "g1_times"
          },
          {
            "index": 30,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 31,
            "rawWord": "days",
            "conceptId": "g1_days"
          },
          {
            "index": 32,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 33,
            "rawWord": "years,\"",
            "conceptId": "g1_years"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u4ef0\u305b\u3089\u308c\u305f\u3002\u300c\u5929\u306e\u5927\u7a7a\u306b\u5149\u308b\u7269\u304c\u3042\u3063\u3066\u3001\u663c\u3068\u591c\u3068\u3092\u5206\u3051\u3088\u3002\u5b63\u7bc0\u3001\u65e5\u3001\u5e74\u306e\u305f\u3081\u306e\u3057\u308b\u3057\u3068\u306a\u308c\u3002\u300d",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u4ef0\u305b\u3089\u308c\u305f",
            "conceptId": "g1_\u4ef0\u305b\u3089\u308c\u305f"
          },
          {
            "index": 2,
            "rawWord": "\u300c",
            "conceptId": null
          },
          {
            "index": 3,
            "rawWord": "\u5929\u306e",
            "conceptId": "heavens"
          },
          {
            "index": 4,
            "rawWord": "\u5927\u7a7a\u306b",
            "conceptId": "g1_\u5927\u7a7a\u306b"
          },
          {
            "index": 5,
            "rawWord": "\u5149\u308b",
            "conceptId": "g1_\u5149\u308b"
          },
          {
            "index": 6,
            "rawWord": "\u7269\u304c\u3042\u3063\u3066",
            "conceptId": "g1_\u7269\u304c\u3042\u3063\u3066"
          },
          {
            "index": 7,
            "rawWord": "\u663c\u3068",
            "conceptId": "day"
          },
          {
            "index": 8,
            "rawWord": "\u591c\u3068",
            "conceptId": "night"
          },
          {
            "index": 9,
            "rawWord": "\u3092",
            "conceptId": "g1_\u3092"
          },
          {
            "index": 10,
            "rawWord": "\u5206\u3051\u3088",
            "conceptId": "g1_\u5206\u3051\u3088"
          },
          {
            "index": 11,
            "rawWord": "\u5b63\u7bc0",
            "conceptId": "g1_\u5b63\u7bc0"
          },
          {
            "index": 12,
            "rawWord": "\u65e5",
            "conceptId": "day"
          },
          {
            "index": 13,
            "rawWord": "\u5e74\u306e",
            "conceptId": "g1_\u5e74\u306e"
          },
          {
            "index": 14,
            "rawWord": "\u305f\u3081\u306e\u3057\u308b\u3057\u3068\u306a\u308c",
            "conceptId": "g1_\u305f\u3081\u306e\u3057\u308b\u3057\u3068\u306a\u308c"
          },
          {
            "index": 15,
            "rawWord": "\u300d",
            "conceptId": null
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu dit: Qu'il y ait des luminaires dans l'\u00e9tendue du ciel, pour s\u00e9parer le jour d'avec la nuit; que ce soient des signes pour marquer les \u00e9poques, les jours et les ann\u00e9es;",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "dit:",
            "conceptId": "g1_dit"
          },
          {
            "index": 2,
            "rawWord": "Qu'il",
            "conceptId": "g1_qu'il"
          },
          {
            "index": 3,
            "rawWord": "y",
            "conceptId": "g1_y"
          },
          {
            "index": 4,
            "rawWord": "ait",
            "conceptId": "g1_ait"
          },
          {
            "index": 5,
            "rawWord": "des",
            "conceptId": "g1_des"
          },
          {
            "index": 6,
            "rawWord": "luminaires",
            "conceptId": "sun_moon_stars"
          },
          {
            "index": 7,
            "rawWord": "dans",
            "conceptId": "g1_dans"
          },
          {
            "index": 8,
            "rawWord": "l'\u00e9tendue",
            "conceptId": "firmament"
          },
          {
            "index": 9,
            "rawWord": "du",
            "conceptId": "g1_du"
          },
          {
            "index": 10,
            "rawWord": "ciel,",
            "conceptId": "g1_ciel"
          },
          {
            "index": 11,
            "rawWord": "pour",
            "conceptId": "g1_pour"
          },
          {
            "index": 12,
            "rawWord": "s\u00e9parer",
            "conceptId": "g1_s\u00e9parer"
          },
          {
            "index": 13,
            "rawWord": "le",
            "conceptId": "g1_le"
          },
          {
            "index": 14,
            "rawWord": "jour",
            "conceptId": "day"
          },
          {
            "index": 15,
            "rawWord": "d'avec",
            "conceptId": "g1_avec"
          },
          {
            "index": 16,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 17,
            "rawWord": "nuit;",
            "conceptId": "night"
          },
          {
            "index": 18,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 19,
            "rawWord": "ce",
            "conceptId": "g1_ce"
          },
          {
            "index": 20,
            "rawWord": "soient",
            "conceptId": "g1_soient"
          },
          {
            "index": 21,
            "rawWord": "des",
            "conceptId": "g1_des"
          },
          {
            "index": 22,
            "rawWord": "signes",
            "conceptId": "g1_signes"
          },
          {
            "index": 23,
            "rawWord": "pour",
            "conceptId": "g1_pour"
          },
          {
            "index": 24,
            "rawWord": "marquer",
            "conceptId": "g1_marquer"
          },
          {
            "index": 25,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 26,
            "rawWord": "\u00e9poques,",
            "conceptId": "g1_\u00e9poques"
          },
          {
            "index": 27,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 28,
            "rawWord": "jours",
            "conceptId": "g1_jours"
          },
          {
            "index": 29,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 30,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 31,
            "rawWord": "ann\u00e9es;",
            "conceptId": "g1_ann\u00e9es"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-15",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 15,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E sejam para luminares na expans\u00e3o dos c\u00e9us, para iluminar a terra; e assim foi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "sejam",
            "conceptId": "g1_sejam"
          },
          {
            "index": 2,
            "rawWord": "para",
            "conceptId": "g1_para"
          },
          {
            "index": 3,
            "rawWord": "luminares",
            "conceptId": "sun_moon_stars"
          },
          {
            "index": 4,
            "rawWord": "na",
            "conceptId": "g1_na"
          },
          {
            "index": 5,
            "rawWord": "expans\u00e3o",
            "conceptId": "firmament"
          },
          {
            "index": 6,
            "rawWord": "dos",
            "conceptId": "g1_dos"
          },
          {
            "index": 7,
            "rawWord": "c\u00e9us,",
            "conceptId": "heavens"
          },
          {
            "index": 8,
            "rawWord": "para",
            "conceptId": "g1_para"
          },
          {
            "index": 9,
            "rawWord": "iluminar",
            "conceptId": "g1_iluminar"
          },
          {
            "index": 10,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 11,
            "rawWord": "terra;",
            "conceptId": "earth"
          },
          {
            "index": 12,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 13,
            "rawWord": "assim",
            "conceptId": "g1_assim"
          },
          {
            "index": 14,
            "rawWord": "foi.",
            "conceptId": "g1_foi"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "\"and let them be lights in the vault of the sky to give light on the earth.\" And it was so.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\"and",
            "conceptId": "g1_and"
          },
          {
            "index": 1,
            "rawWord": "let",
            "conceptId": "g1_let"
          },
          {
            "index": 2,
            "rawWord": "them",
            "conceptId": "g1_them"
          },
          {
            "index": 3,
            "rawWord": "be",
            "conceptId": "g1_be"
          },
          {
            "index": 4,
            "rawWord": "lights",
            "conceptId": "sun_moon_stars"
          },
          {
            "index": 5,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 6,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 7,
            "rawWord": "vault",
            "conceptId": "firmament"
          },
          {
            "index": 8,
            "rawWord": "of",
            "conceptId": "g1_of"
          },
          {
            "index": 9,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 10,
            "rawWord": "sky",
            "conceptId": "heavens"
          },
          {
            "index": 11,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 12,
            "rawWord": "give",
            "conceptId": "g1_give"
          },
          {
            "index": 13,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 14,
            "rawWord": "on",
            "conceptId": "g1_on"
          },
          {
            "index": 15,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 16,
            "rawWord": "earth.\"",
            "conceptId": "earth"
          },
          {
            "index": 17,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 18,
            "rawWord": "it",
            "conceptId": "g1_it"
          },
          {
            "index": 19,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 20,
            "rawWord": "so.",
            "conceptId": "g1_so"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u300c\u305d\u308c\u3089\u306f\u5929\u306e\u5927\u7a7a\u3067\u5149\u308b\u7269\u3068\u306a\u308a\u3001\u5730\u306e\u4e0a\u3092\u7167\u3089\u305b\u3002\u300d\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u300c",
            "conceptId": null
          },
          {
            "index": 1,
            "rawWord": "\u305d\u308c\u3089\u306f",
            "conceptId": "g1_\u305d\u308c\u3089\u306f"
          },
          {
            "index": 2,
            "rawWord": "\u5929\u306e",
            "conceptId": "heavens"
          },
          {
            "index": 3,
            "rawWord": "\u5927\u7a7a",
            "conceptId": "firmament"
          },
          {
            "index": 4,
            "rawWord": "\u3067",
            "conceptId": "g1_\u3067"
          },
          {
            "index": 5,
            "rawWord": "\u5149\u308b",
            "conceptId": "g1_\u5149\u308b"
          },
          {
            "index": 6,
            "rawWord": "\u7269\u3068\u306a\u308a",
            "conceptId": "g1_\u7269\u3068\u306a\u308a"
          },
          {
            "index": 7,
            "rawWord": "\u5730\u306e",
            "conceptId": "earth"
          },
          {
            "index": 8,
            "rawWord": "\u4e0a\u3092",
            "conceptId": "g1_\u4e0a\u3092"
          },
          {
            "index": 9,
            "rawWord": "\u7167\u3089\u305b",
            "conceptId": "g1_\u7167\u3089\u305b"
          },
          {
            "index": 10,
            "rawWord": "\u300d",
            "conceptId": null
          },
          {
            "index": 11,
            "rawWord": "\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f",
            "conceptId": "g1_\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "et qu'ils servent de luminaires dans l'\u00e9tendue du ciel, pour \u00e9clairer la terre. Et cela fut ainsi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 1,
            "rawWord": "qu'ils",
            "conceptId": "g1_qu'ils"
          },
          {
            "index": 2,
            "rawWord": "servent",
            "conceptId": "g1_servent"
          },
          {
            "index": 3,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 4,
            "rawWord": "luminaires",
            "conceptId": "sun_moon_stars"
          },
          {
            "index": 5,
            "rawWord": "dans",
            "conceptId": "g1_dans"
          },
          {
            "index": 6,
            "rawWord": "l'\u00e9tendue",
            "conceptId": "firmament"
          },
          {
            "index": 7,
            "rawWord": "du",
            "conceptId": "g1_du"
          },
          {
            "index": 8,
            "rawWord": "ciel,",
            "conceptId": "g1_ciel"
          },
          {
            "index": 9,
            "rawWord": "pour",
            "conceptId": "g1_pour"
          },
          {
            "index": 10,
            "rawWord": "\u00e9clairer",
            "conceptId": "g1_\u00e9clairer"
          },
          {
            "index": 11,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 12,
            "rawWord": "terre.",
            "conceptId": "earth"
          },
          {
            "index": 13,
            "rawWord": "Et",
            "conceptId": "g1_et"
          },
          {
            "index": 14,
            "rawWord": "cela",
            "conceptId": "g1_cela"
          },
          {
            "index": 15,
            "rawWord": "fut",
            "conceptId": "g1_fut"
          },
          {
            "index": 16,
            "rawWord": "ainsi.",
            "conceptId": "g1_ainsi"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-16",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 16,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E fez Deus os dois grandes luminares: o luminar maior para governar o dia, e o luminar menor para governar a noite; e fez as estrelas.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "fez",
            "conceptId": "g1_fez"
          },
          {
            "index": 2,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "os",
            "conceptId": "g1_os"
          },
          {
            "index": 4,
            "rawWord": "dois",
            "conceptId": "g1_dois"
          },
          {
            "index": 5,
            "rawWord": "grandes",
            "conceptId": "g1_grandes"
          },
          {
            "index": 6,
            "rawWord": "luminares:",
            "conceptId": "sun_moon_stars"
          },
          {
            "index": 7,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 8,
            "rawWord": "luminar",
            "conceptId": "g1_luminar"
          },
          {
            "index": 9,
            "rawWord": "maior",
            "conceptId": "g1_maior"
          },
          {
            "index": 10,
            "rawWord": "para",
            "conceptId": "g1_para"
          },
          {
            "index": 11,
            "rawWord": "governar",
            "conceptId": "g1_governar"
          },
          {
            "index": 12,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 13,
            "rawWord": "dia,",
            "conceptId": "day"
          },
          {
            "index": 14,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 15,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 16,
            "rawWord": "luminar",
            "conceptId": "g1_luminar"
          },
          {
            "index": 17,
            "rawWord": "menor",
            "conceptId": "g1_menor"
          },
          {
            "index": 18,
            "rawWord": "para",
            "conceptId": "g1_para"
          },
          {
            "index": 19,
            "rawWord": "governar",
            "conceptId": "g1_governar"
          },
          {
            "index": 20,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 21,
            "rawWord": "noite;",
            "conceptId": "night"
          },
          {
            "index": 22,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 23,
            "rawWord": "fez",
            "conceptId": "g1_fez"
          },
          {
            "index": 24,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 25,
            "rawWord": "estrelas.",
            "conceptId": "g1_estrelas"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "God made two great lights\u2014the greater light to govern the day and the lesser light to govern the night. He also made the stars.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "made",
            "conceptId": "g1_made"
          },
          {
            "index": 2,
            "rawWord": "two",
            "conceptId": "g1_two"
          },
          {
            "index": 3,
            "rawWord": "great",
            "conceptId": "g1_great"
          },
          {
            "index": 4,
            "rawWord": "lights\u2014the",
            "conceptId": "g1_lightsthe"
          },
          {
            "index": 5,
            "rawWord": "greater",
            "conceptId": "g1_greater"
          },
          {
            "index": 6,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 7,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 8,
            "rawWord": "govern",
            "conceptId": "g1_govern"
          },
          {
            "index": 9,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 10,
            "rawWord": "day",
            "conceptId": "day"
          },
          {
            "index": 11,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 12,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 13,
            "rawWord": "lesser",
            "conceptId": "g1_lesser"
          },
          {
            "index": 14,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 15,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 16,
            "rawWord": "govern",
            "conceptId": "g1_govern"
          },
          {
            "index": 17,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 18,
            "rawWord": "night.",
            "conceptId": "night"
          },
          {
            "index": 19,
            "rawWord": "He",
            "conceptId": "g1_he"
          },
          {
            "index": 20,
            "rawWord": "also",
            "conceptId": "g1_also"
          },
          {
            "index": 21,
            "rawWord": "made",
            "conceptId": "g1_made"
          },
          {
            "index": 22,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 23,
            "rawWord": "stars.",
            "conceptId": "sun_moon_stars"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u4e8c\u3064\u306e\u5927\u304d\u306a\u5149\u308b\u7269\u3092\u9020\u3089\u308c\u305f\u3002\u5927\u304d\u3044\u307b\u3046\u306e\u5149\u308b\u7269\u306b\u306f\u663c\u3092\u53f8\u3089\u305b\u3001\u5c0f\u3055\u3044\u307b\u3046\u306e\u5149\u308b\u7269\u306b\u306f\u591c\u3092\u53f8\u3089\u305b\u3089\u308c\u305f\u3002\u307e\u305f\u661f\u3092\u9020\u3089\u308c\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u4e8c\u3064\u306e",
            "conceptId": "g1_\u4e8c\u3064\u306e"
          },
          {
            "index": 2,
            "rawWord": "\u5927\u304d\u306a",
            "conceptId": "g1_\u5927\u304d\u306a"
          },
          {
            "index": 3,
            "rawWord": "\u5149\u308b",
            "conceptId": "g1_\u5149\u308b"
          },
          {
            "index": 4,
            "rawWord": "\u7269\u3092",
            "conceptId": "g1_\u7269\u3092"
          },
          {
            "index": 5,
            "rawWord": "\u9020\u3089\u308c\u305f",
            "conceptId": "g1_\u9020\u3089\u308c\u305f"
          },
          {
            "index": 6,
            "rawWord": "\u5927\u304d\u3044\u307b\u3046\u306e",
            "conceptId": "g1_\u5927\u304d\u3044\u307b\u3046\u306e"
          },
          {
            "index": 7,
            "rawWord": "\u5149\u308b",
            "conceptId": "g1_\u5149\u308b"
          },
          {
            "index": 8,
            "rawWord": "\u7269\u306b\u306f",
            "conceptId": "g1_\u7269\u306b\u306f"
          },
          {
            "index": 9,
            "rawWord": "\u663c\u3092",
            "conceptId": "g1_\u663c\u3092"
          },
          {
            "index": 10,
            "rawWord": "\u53f8\u3089\u305b",
            "conceptId": "g1_\u53f8\u3089\u305b"
          },
          {
            "index": 11,
            "rawWord": "\u5c0f\u3055\u3044",
            "conceptId": "g1_\u5c0f\u3055\u3044"
          },
          {
            "index": 12,
            "rawWord": "\u307b\u3046\u306e",
            "conceptId": "g1_\u307b\u3046\u306e"
          },
          {
            "index": 13,
            "rawWord": "\u5149\u308b",
            "conceptId": "g1_\u5149\u308b"
          },
          {
            "index": 14,
            "rawWord": "\u7269\u306b\u306f",
            "conceptId": "g1_\u7269\u306b\u306f"
          },
          {
            "index": 15,
            "rawWord": "\u591c\u3092",
            "conceptId": "g1_\u591c\u3092"
          },
          {
            "index": 16,
            "rawWord": "\u53f8\u3089\u305b",
            "conceptId": "g1_\u53f8\u3089\u305b"
          },
          {
            "index": 17,
            "rawWord": "\u3089\u308c\u305f",
            "conceptId": "g1_\u3089\u308c\u305f"
          },
          {
            "index": 18,
            "rawWord": "\u307e\u305f",
            "conceptId": "g1_\u307e\u305f"
          },
          {
            "index": 19,
            "rawWord": "\u661f\u3092",
            "conceptId": "g1_\u661f\u3092"
          },
          {
            "index": 20,
            "rawWord": "\u9020\u3089\u308c\u305f",
            "conceptId": "g1_\u9020\u3089\u308c\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu fit les deux grands luminaires, le plus grand luminaire pour pr\u00e9sider au jour, et le plus petit luminaire pour pr\u00e9sider \u00e0 la nuit; il fit aussi les \u00e9toiles.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "fit",
            "conceptId": "g1_fit"
          },
          {
            "index": 2,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 3,
            "rawWord": "deux",
            "conceptId": "g1_deux"
          },
          {
            "index": 4,
            "rawWord": "grands",
            "conceptId": "g1_grands"
          },
          {
            "index": 5,
            "rawWord": "luminaires,",
            "conceptId": "sun_moon_stars"
          },
          {
            "index": 6,
            "rawWord": "le",
            "conceptId": "g1_le"
          },
          {
            "index": 7,
            "rawWord": "plus",
            "conceptId": "g1_plus"
          },
          {
            "index": 8,
            "rawWord": "grand",
            "conceptId": "g1_grand"
          },
          {
            "index": 9,
            "rawWord": "luminaire",
            "conceptId": "g1_luminaire"
          },
          {
            "index": 10,
            "rawWord": "pour",
            "conceptId": "g1_pour"
          },
          {
            "index": 11,
            "rawWord": "pr\u00e9sider",
            "conceptId": "g1_pr\u00e9sider"
          },
          {
            "index": 12,
            "rawWord": "au",
            "conceptId": "g1_au"
          },
          {
            "index": 13,
            "rawWord": "jour,",
            "conceptId": "day"
          },
          {
            "index": 14,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 15,
            "rawWord": "le",
            "conceptId": "g1_le"
          },
          {
            "index": 16,
            "rawWord": "plus",
            "conceptId": "g1_plus"
          },
          {
            "index": 17,
            "rawWord": "petit",
            "conceptId": "g1_petit"
          },
          {
            "index": 18,
            "rawWord": "luminaire",
            "conceptId": "g1_luminaire"
          },
          {
            "index": 19,
            "rawWord": "pour",
            "conceptId": "g1_pour"
          },
          {
            "index": 20,
            "rawWord": "pr\u00e9sider",
            "conceptId": "g1_pr\u00e9sider"
          },
          {
            "index": 21,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 22,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 23,
            "rawWord": "nuit;",
            "conceptId": "night"
          },
          {
            "index": 24,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 25,
            "rawWord": "fit",
            "conceptId": "g1_fit"
          },
          {
            "index": 26,
            "rawWord": "aussi",
            "conceptId": "g1_aussi"
          },
          {
            "index": 27,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 28,
            "rawWord": "\u00e9toiles.",
            "conceptId": "g1_\u00e9toiles"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-17",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 17,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E Deus os p\u00f4s na expans\u00e3o dos c\u00e9us para iluminar a terra,",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "os",
            "conceptId": "g1_os"
          },
          {
            "index": 3,
            "rawWord": "p\u00f4s",
            "conceptId": "g1_p\u00f4s"
          },
          {
            "index": 4,
            "rawWord": "na",
            "conceptId": "g1_na"
          },
          {
            "index": 5,
            "rawWord": "expans\u00e3o",
            "conceptId": "firmament"
          },
          {
            "index": 6,
            "rawWord": "dos",
            "conceptId": "g1_dos"
          },
          {
            "index": 7,
            "rawWord": "c\u00e9us",
            "conceptId": "heavens"
          },
          {
            "index": 8,
            "rawWord": "para",
            "conceptId": "g1_para"
          },
          {
            "index": 9,
            "rawWord": "iluminar",
            "conceptId": "g1_iluminar"
          },
          {
            "index": 10,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 11,
            "rawWord": "terra,",
            "conceptId": "earth"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "God set them in the vault of the sky to give light on the earth,",
        "tokens": [
          {
            "index": 0,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "set",
            "conceptId": "g1_set"
          },
          {
            "index": 2,
            "rawWord": "them",
            "conceptId": "g1_them"
          },
          {
            "index": 3,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 4,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 5,
            "rawWord": "vault",
            "conceptId": "firmament"
          },
          {
            "index": 6,
            "rawWord": "of",
            "conceptId": "g1_of"
          },
          {
            "index": 7,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 8,
            "rawWord": "sky",
            "conceptId": "heavens"
          },
          {
            "index": 9,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 10,
            "rawWord": "give",
            "conceptId": "g1_give"
          },
          {
            "index": 11,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 12,
            "rawWord": "on",
            "conceptId": "g1_on"
          },
          {
            "index": 13,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 14,
            "rawWord": "earth,",
            "conceptId": "earth"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u305d\u308c\u3089\u3092\u5929\u306e\u5927\u7a7a\u306b\u7f6e\u304d\u3001\u5730\u306e\u4e0a\u3092\u7167\u3089\u3055\u305b\u3001",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u305d\u308c\u3089\u3092",
            "conceptId": "g1_\u305d\u308c\u3089\u3092"
          },
          {
            "index": 2,
            "rawWord": "\u5929\u306e",
            "conceptId": "heavens"
          },
          {
            "index": 3,
            "rawWord": "\u5927\u7a7a\u306b",
            "conceptId": "g1_\u5927\u7a7a\u306b"
          },
          {
            "index": 4,
            "rawWord": "\u7f6e\u304d",
            "conceptId": "g1_\u7f6e\u304d"
          },
          {
            "index": 5,
            "rawWord": "\u5730\u306e",
            "conceptId": "earth"
          },
          {
            "index": 6,
            "rawWord": "\u4e0a\u3092",
            "conceptId": "g1_\u4e0a\u3092"
          },
          {
            "index": 7,
            "rawWord": "\u7167\u3089\u3055\u305b",
            "conceptId": "g1_\u7167\u3089\u3055\u305b"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu les pla\u00e7a dans l'\u00e9tendue du ciel, pour \u00e9clairer la terre,",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 2,
            "rawWord": "pla\u00e7a",
            "conceptId": "g1_pla\u00e7a"
          },
          {
            "index": 3,
            "rawWord": "dans",
            "conceptId": "g1_dans"
          },
          {
            "index": 4,
            "rawWord": "l'\u00e9tendue",
            "conceptId": "firmament"
          },
          {
            "index": 5,
            "rawWord": "du",
            "conceptId": "g1_du"
          },
          {
            "index": 6,
            "rawWord": "ciel,",
            "conceptId": "g1_ciel"
          },
          {
            "index": 7,
            "rawWord": "pour",
            "conceptId": "g1_pour"
          },
          {
            "index": 8,
            "rawWord": "\u00e9clairer",
            "conceptId": "g1_\u00e9clairer"
          },
          {
            "index": 9,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 10,
            "rawWord": "terre,",
            "conceptId": "earth"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-18",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 18,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E para governar o dia e a noite, e para fazer separa\u00e7\u00e3o entre a luz e as trevas; e viu Deus que era bom.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "para",
            "conceptId": "g1_para"
          },
          {
            "index": 2,
            "rawWord": "governar",
            "conceptId": "g1_governar"
          },
          {
            "index": 3,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 4,
            "rawWord": "dia",
            "conceptId": "day"
          },
          {
            "index": 5,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 6,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 7,
            "rawWord": "noite,",
            "conceptId": "night"
          },
          {
            "index": 8,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 9,
            "rawWord": "para",
            "conceptId": "g1_para"
          },
          {
            "index": 10,
            "rawWord": "fazer",
            "conceptId": "g1_fazer"
          },
          {
            "index": 11,
            "rawWord": "separa\u00e7\u00e3o",
            "conceptId": "g1_separa\u00e7\u00e3o"
          },
          {
            "index": 12,
            "rawWord": "entre",
            "conceptId": "g1_entre"
          },
          {
            "index": 13,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 14,
            "rawWord": "luz",
            "conceptId": "light"
          },
          {
            "index": 15,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 16,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 17,
            "rawWord": "trevas;",
            "conceptId": "darkness"
          },
          {
            "index": 18,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 19,
            "rawWord": "viu",
            "conceptId": "g1_viu"
          },
          {
            "index": 20,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 21,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 22,
            "rawWord": "era",
            "conceptId": "g1_era"
          },
          {
            "index": 23,
            "rawWord": "bom.",
            "conceptId": "good"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "to govern the day and the night, and to separate light from darkness. And God saw that it was good.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 1,
            "rawWord": "govern",
            "conceptId": "g1_govern"
          },
          {
            "index": 2,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 3,
            "rawWord": "day",
            "conceptId": "day"
          },
          {
            "index": 4,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 5,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 6,
            "rawWord": "night,",
            "conceptId": "night"
          },
          {
            "index": 7,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 8,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 9,
            "rawWord": "separate",
            "conceptId": "g1_separate"
          },
          {
            "index": 10,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 11,
            "rawWord": "from",
            "conceptId": "g1_from"
          },
          {
            "index": 12,
            "rawWord": "darkness.",
            "conceptId": "darkness"
          },
          {
            "index": 13,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 14,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 15,
            "rawWord": "saw",
            "conceptId": "g1_saw"
          },
          {
            "index": 16,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 17,
            "rawWord": "it",
            "conceptId": "g1_it"
          },
          {
            "index": 18,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 19,
            "rawWord": "good.",
            "conceptId": "good"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u663c\u3068\u591c\u3068\u3092\u53f8\u3089\u305b\u3001\u5149\u3068\u3084\u307f\u3068\u3092\u5206\u3051\u3055\u305b\u3089\u308c\u305f\u3002\u795e\u306f\u305d\u308c\u3092\u826f\u3057\u3068\u898b\u3089\u308c\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u663c\u3068",
            "conceptId": "day"
          },
          {
            "index": 1,
            "rawWord": "\u591c\u3068",
            "conceptId": "night"
          },
          {
            "index": 2,
            "rawWord": "\u3092",
            "conceptId": "g1_\u3092"
          },
          {
            "index": 3,
            "rawWord": "\u53f8\u3089\u305b",
            "conceptId": "g1_\u53f8\u3089\u305b"
          },
          {
            "index": 4,
            "rawWord": "\u5149\u3068",
            "conceptId": "g1_\u5149\u3068"
          },
          {
            "index": 5,
            "rawWord": "\u3084\u307f",
            "conceptId": "darkness"
          },
          {
            "index": 6,
            "rawWord": "\u3068\u3092",
            "conceptId": "g1_\u3068\u3092"
          },
          {
            "index": 7,
            "rawWord": "\u5206\u3051\u3055\u305b\u3089\u308c\u305f",
            "conceptId": "g1_\u5206\u3051\u3055\u305b\u3089\u308c\u305f"
          },
          {
            "index": 8,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 9,
            "rawWord": "\u305d\u308c\u3092",
            "conceptId": "g1_\u305d\u308c\u3092"
          },
          {
            "index": 10,
            "rawWord": "\u826f\u3057\u3068",
            "conceptId": "good"
          },
          {
            "index": 11,
            "rawWord": "\u898b\u3089\u308c\u305f",
            "conceptId": "g1_\u898b\u3089\u308c\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "pour pr\u00e9sider au jour et \u00e0 la nuit, et pour s\u00e9parer la lumi\u00e8re d'avec les t\u00e9n\u00e8bres. Dieu vit que cela \u00e9tait bon.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "pour",
            "conceptId": "g1_pour"
          },
          {
            "index": 1,
            "rawWord": "pr\u00e9sider",
            "conceptId": "g1_pr\u00e9sider"
          },
          {
            "index": 2,
            "rawWord": "au",
            "conceptId": "g1_au"
          },
          {
            "index": 3,
            "rawWord": "jour",
            "conceptId": "day"
          },
          {
            "index": 4,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 5,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 6,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 7,
            "rawWord": "nuit,",
            "conceptId": "night"
          },
          {
            "index": 8,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 9,
            "rawWord": "pour",
            "conceptId": "g1_pour"
          },
          {
            "index": 10,
            "rawWord": "s\u00e9parer",
            "conceptId": "g1_s\u00e9parer"
          },
          {
            "index": 11,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 12,
            "rawWord": "lumi\u00e8re",
            "conceptId": "light"
          },
          {
            "index": 13,
            "rawWord": "d'avec",
            "conceptId": "g1_avec"
          },
          {
            "index": 14,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 15,
            "rawWord": "t\u00e9n\u00e8bres.",
            "conceptId": "darkness"
          },
          {
            "index": 16,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 17,
            "rawWord": "vit",
            "conceptId": "g1_vit"
          },
          {
            "index": 18,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 19,
            "rawWord": "cela",
            "conceptId": "g1_cela"
          },
          {
            "index": 20,
            "rawWord": "\u00e9tait",
            "conceptId": "g1_\u00e9tait"
          },
          {
            "index": 21,
            "rawWord": "bon.",
            "conceptId": "good"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-19",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 19,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E foi a tarde e a manh\u00e3, o dia quarto.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "foi",
            "conceptId": "g1_foi"
          },
          {
            "index": 2,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 3,
            "rawWord": "tarde",
            "conceptId": "evening"
          },
          {
            "index": 4,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 5,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 6,
            "rawWord": "manh\u00e3,",
            "conceptId": "morning"
          },
          {
            "index": 7,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 8,
            "rawWord": "dia",
            "conceptId": "day"
          },
          {
            "index": 9,
            "rawWord": "quarto.",
            "conceptId": "g1_quarto"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "And there was evening, and there was morning\u2014the fourth day.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 1,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 2,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 3,
            "rawWord": "evening,",
            "conceptId": "evening"
          },
          {
            "index": 4,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 5,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 6,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 7,
            "rawWord": "morning\u2014the",
            "conceptId": "g1_morningthe"
          },
          {
            "index": 8,
            "rawWord": "fourth",
            "conceptId": "g1_fourth"
          },
          {
            "index": 9,
            "rawWord": "day.",
            "conceptId": "day"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u5915\u304c\u3042\u308a\u3001\u671d\u304c\u3042\u3063\u305f\u3002\u7b2c\u56db\u65e5\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u5915\u304c\u3042\u308a",
            "conceptId": "evening"
          },
          {
            "index": 1,
            "rawWord": "\u671d\u304c\u3042\u3063\u305f",
            "conceptId": "morning"
          },
          {
            "index": 2,
            "rawWord": "\u7b2c\u56db\u65e5",
            "conceptId": "day"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Ainsi, il y eut un soir, et il y eut un matin: ce fut le quatri\u00e8me jour.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Ainsi,",
            "conceptId": "g1_ainsi"
          },
          {
            "index": 1,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 2,
            "rawWord": "y",
            "conceptId": "g1_y"
          },
          {
            "index": 3,
            "rawWord": "eut",
            "conceptId": "g1_eut"
          },
          {
            "index": 4,
            "rawWord": "un",
            "conceptId": "g1_un"
          },
          {
            "index": 5,
            "rawWord": "soir,",
            "conceptId": "evening"
          },
          {
            "index": 6,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 7,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 8,
            "rawWord": "y",
            "conceptId": "g1_y"
          },
          {
            "index": 9,
            "rawWord": "eut",
            "conceptId": "g1_eut"
          },
          {
            "index": 10,
            "rawWord": "un",
            "conceptId": "g1_un"
          },
          {
            "index": 11,
            "rawWord": "matin:",
            "conceptId": "morning"
          },
          {
            "index": 12,
            "rawWord": "ce",
            "conceptId": "g1_ce"
          },
          {
            "index": 13,
            "rawWord": "fut",
            "conceptId": "g1_fut"
          },
          {
            "index": 14,
            "rawWord": "le",
            "conceptId": "g1_le"
          },
          {
            "index": 15,
            "rawWord": "quatri\u00e8me",
            "conceptId": "g1_quatri\u00e8me"
          },
          {
            "index": 16,
            "rawWord": "jour.",
            "conceptId": "day"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-20",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 20,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E disse Deus: Produzam as \u00e1guas abundantemente seres viventes; e voem as aves sobre a terra, expostas na expans\u00e3o dos c\u00e9us.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "disse",
            "conceptId": "g1_disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Produzam",
            "conceptId": "g1_produzam"
          },
          {
            "index": 4,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 5,
            "rawWord": "\u00e1guas",
            "conceptId": "water"
          },
          {
            "index": 6,
            "rawWord": "abundantemente",
            "conceptId": "g1_abundantemente"
          },
          {
            "index": 7,
            "rawWord": "seres",
            "conceptId": "g1_seres"
          },
          {
            "index": 8,
            "rawWord": "viventes;",
            "conceptId": "g1_viventes"
          },
          {
            "index": 9,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 10,
            "rawWord": "voem",
            "conceptId": "g1_voem"
          },
          {
            "index": 11,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 12,
            "rawWord": "aves",
            "conceptId": "birds"
          },
          {
            "index": 13,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 14,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 15,
            "rawWord": "terra,",
            "conceptId": "earth"
          },
          {
            "index": 16,
            "rawWord": "expostas",
            "conceptId": "g1_expostas"
          },
          {
            "index": 17,
            "rawWord": "na",
            "conceptId": "g1_na"
          },
          {
            "index": 18,
            "rawWord": "expans\u00e3o",
            "conceptId": "firmament"
          },
          {
            "index": 19,
            "rawWord": "dos",
            "conceptId": "g1_dos"
          },
          {
            "index": 20,
            "rawWord": "c\u00e9us.",
            "conceptId": "heavens"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "And God said, \"Let the water teem with living creatures, and let birds fly above the earth across the vault of the sky.\"",
        "tokens": [
          {
            "index": 0,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,",
            "conceptId": "g1_said"
          },
          {
            "index": 3,
            "rawWord": "\"Let",
            "conceptId": "g1_let"
          },
          {
            "index": 4,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 5,
            "rawWord": "water",
            "conceptId": "water"
          },
          {
            "index": 6,
            "rawWord": "teem",
            "conceptId": "g1_teem"
          },
          {
            "index": 7,
            "rawWord": "with",
            "conceptId": "g1_with"
          },
          {
            "index": 8,
            "rawWord": "living",
            "conceptId": "g1_living"
          },
          {
            "index": 9,
            "rawWord": "creatures,",
            "conceptId": "g1_creatures"
          },
          {
            "index": 10,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 11,
            "rawWord": "let",
            "conceptId": "g1_let"
          },
          {
            "index": 12,
            "rawWord": "birds",
            "conceptId": "birds"
          },
          {
            "index": 13,
            "rawWord": "fly",
            "conceptId": "g1_fly"
          },
          {
            "index": 14,
            "rawWord": "above",
            "conceptId": "g1_above"
          },
          {
            "index": 15,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 16,
            "rawWord": "earth",
            "conceptId": "earth"
          },
          {
            "index": 17,
            "rawWord": "across",
            "conceptId": "g1_across"
          },
          {
            "index": 18,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 19,
            "rawWord": "vault",
            "conceptId": "firmament"
          },
          {
            "index": 20,
            "rawWord": "of",
            "conceptId": "g1_of"
          },
          {
            "index": 21,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 22,
            "rawWord": "sky.\"",
            "conceptId": "heavens"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u4ef0\u305b\u3089\u308c\u305f\u3002\u300c\u6c34\u306f\u751f\u304d\u7269\u306e\u7fa4\u308c\u3092\u7fa4\u304c\u308a\u751f\u3058\u3055\u305b\u3088\u3002\u9ce5\u306f\u5730\u306e\u4e0a\u3001\u5929\u306e\u5927\u7a7a\u3092\u98db\u3079\u3002\u300d",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u4ef0\u305b\u3089\u308c\u305f",
            "conceptId": "g1_\u4ef0\u305b\u3089\u308c\u305f"
          },
          {
            "index": 2,
            "rawWord": "\u300c",
            "conceptId": null
          },
          {
            "index": 3,
            "rawWord": "\u6c34\u306f",
            "conceptId": "water"
          },
          {
            "index": 4,
            "rawWord": "\u751f\u304d\u7269\u306e",
            "conceptId": "animals"
          },
          {
            "index": 5,
            "rawWord": "\u7fa4\u308c\u3092",
            "conceptId": "g1_\u7fa4\u308c\u3092"
          },
          {
            "index": 6,
            "rawWord": "\u7fa4\u304c\u308a",
            "conceptId": "g1_\u7fa4\u304c\u308a"
          },
          {
            "index": 7,
            "rawWord": "\u751f\u3058\u3055\u305b\u3088",
            "conceptId": "g1_\u751f\u3058\u3055\u305b\u3088"
          },
          {
            "index": 8,
            "rawWord": "\u9ce5\u306f",
            "conceptId": "birds"
          },
          {
            "index": 9,
            "rawWord": "\u5730\u306e",
            "conceptId": "earth"
          },
          {
            "index": 10,
            "rawWord": "\u4e0a",
            "conceptId": "g1_\u4e0a"
          },
          {
            "index": 11,
            "rawWord": "\u5929\u306e",
            "conceptId": "heavens"
          },
          {
            "index": 12,
            "rawWord": "\u5927\u7a7a\u3092",
            "conceptId": "firmament"
          },
          {
            "index": 13,
            "rawWord": "\u98db\u3079",
            "conceptId": "g1_\u98db\u3079"
          },
          {
            "index": 14,
            "rawWord": "\u300d",
            "conceptId": null
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu dit: Que les eaux produisent en abondance des animaux vivants, et que des oiseaux volent sur la terre vers l'\u00e9tendue du ciel.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "dit:",
            "conceptId": "g1_dit"
          },
          {
            "index": 2,
            "rawWord": "Que",
            "conceptId": "g1_que"
          },
          {
            "index": 3,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 4,
            "rawWord": "eaux",
            "conceptId": "water"
          },
          {
            "index": 5,
            "rawWord": "produisent",
            "conceptId": "g1_produisent"
          },
          {
            "index": 6,
            "rawWord": "en",
            "conceptId": "g1_en"
          },
          {
            "index": 7,
            "rawWord": "abondance",
            "conceptId": "g1_abondance"
          },
          {
            "index": 8,
            "rawWord": "des",
            "conceptId": "g1_des"
          },
          {
            "index": 9,
            "rawWord": "animaux",
            "conceptId": "animals"
          },
          {
            "index": 10,
            "rawWord": "vivants,",
            "conceptId": "g1_vivants"
          },
          {
            "index": 11,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 12,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 13,
            "rawWord": "des",
            "conceptId": "g1_des"
          },
          {
            "index": 14,
            "rawWord": "oiseaux",
            "conceptId": "birds"
          },
          {
            "index": 15,
            "rawWord": "volent",
            "conceptId": "g1_volent"
          },
          {
            "index": 16,
            "rawWord": "sur",
            "conceptId": "g1_sur"
          },
          {
            "index": 17,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 18,
            "rawWord": "terre",
            "conceptId": "earth"
          },
          {
            "index": 19,
            "rawWord": "vers",
            "conceptId": "g1_vers"
          },
          {
            "index": 20,
            "rawWord": "l'\u00e9tendue",
            "conceptId": "firmament"
          },
          {
            "index": 21,
            "rawWord": "du",
            "conceptId": "g1_du"
          },
          {
            "index": 22,
            "rawWord": "ciel.",
            "conceptId": "g1_ciel"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-21",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 21,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E Deus criou as grandes baleias, e todo o ser vivo que se move, que as \u00e1guas produziram abundantemente segundo as suas esp\u00e9cies; e toda a ave de asas segundo a sua esp\u00e9cie; e viu Deus que era bom.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "criou",
            "conceptId": "created"
          },
          {
            "index": 3,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 4,
            "rawWord": "grandes",
            "conceptId": "g1_grandes"
          },
          {
            "index": 5,
            "rawWord": "baleias,",
            "conceptId": "g1_baleias"
          },
          {
            "index": 6,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 7,
            "rawWord": "todo",
            "conceptId": "g1_todo"
          },
          {
            "index": 8,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 9,
            "rawWord": "ser",
            "conceptId": "g1_ser"
          },
          {
            "index": 10,
            "rawWord": "vivo",
            "conceptId": "g1_vivo"
          },
          {
            "index": 11,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 12,
            "rawWord": "se",
            "conceptId": "g1_se"
          },
          {
            "index": 13,
            "rawWord": "move,",
            "conceptId": "g1_move"
          },
          {
            "index": 14,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 15,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 16,
            "rawWord": "\u00e1guas",
            "conceptId": "water"
          },
          {
            "index": 17,
            "rawWord": "produziram",
            "conceptId": "g1_produziram"
          },
          {
            "index": 18,
            "rawWord": "abundantemente",
            "conceptId": "g1_abundantemente"
          },
          {
            "index": 19,
            "rawWord": "segundo",
            "conceptId": "g1_segundo"
          },
          {
            "index": 20,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 21,
            "rawWord": "suas",
            "conceptId": "g1_suas"
          },
          {
            "index": 22,
            "rawWord": "esp\u00e9cies;",
            "conceptId": "g1_esp\u00e9cies"
          },
          {
            "index": 23,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 24,
            "rawWord": "toda",
            "conceptId": "g1_toda"
          },
          {
            "index": 25,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 26,
            "rawWord": "ave",
            "conceptId": "g1_ave"
          },
          {
            "index": 27,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 28,
            "rawWord": "asas",
            "conceptId": "g1_asas"
          },
          {
            "index": 29,
            "rawWord": "segundo",
            "conceptId": "g1_segundo"
          },
          {
            "index": 30,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 31,
            "rawWord": "sua",
            "conceptId": "g1_sua"
          },
          {
            "index": 32,
            "rawWord": "esp\u00e9cie;",
            "conceptId": "g1_esp\u00e9cie"
          },
          {
            "index": 33,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 34,
            "rawWord": "viu",
            "conceptId": "g1_viu"
          },
          {
            "index": 35,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 36,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 37,
            "rawWord": "era",
            "conceptId": "g1_era"
          },
          {
            "index": 38,
            "rawWord": "bom.",
            "conceptId": "good"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "So God created the great creatures of the sea and every living thing with which the water teems and that moves about in it, according to their kinds, and every winged bird according to its kind. And God saw that it was good.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "So",
            "conceptId": "g1_so"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "created",
            "conceptId": "created"
          },
          {
            "index": 3,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 4,
            "rawWord": "great",
            "conceptId": "g1_great"
          },
          {
            "index": 5,
            "rawWord": "creatures",
            "conceptId": "g1_creatures"
          },
          {
            "index": 6,
            "rawWord": "of",
            "conceptId": "g1_of"
          },
          {
            "index": 7,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 8,
            "rawWord": "sea",
            "conceptId": "g1_sea"
          },
          {
            "index": 9,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 10,
            "rawWord": "every",
            "conceptId": "g1_every"
          },
          {
            "index": 11,
            "rawWord": "living",
            "conceptId": "g1_living"
          },
          {
            "index": 12,
            "rawWord": "thing",
            "conceptId": "g1_thing"
          },
          {
            "index": 13,
            "rawWord": "with",
            "conceptId": "g1_with"
          },
          {
            "index": 14,
            "rawWord": "which",
            "conceptId": "g1_which"
          },
          {
            "index": 15,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 16,
            "rawWord": "water",
            "conceptId": "water"
          },
          {
            "index": 17,
            "rawWord": "teems",
            "conceptId": "g1_teems"
          },
          {
            "index": 18,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 19,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 20,
            "rawWord": "moves",
            "conceptId": "g1_moves"
          },
          {
            "index": 21,
            "rawWord": "about",
            "conceptId": "g1_about"
          },
          {
            "index": 22,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 23,
            "rawWord": "it,",
            "conceptId": "g1_it"
          },
          {
            "index": 24,
            "rawWord": "according",
            "conceptId": "g1_according"
          },
          {
            "index": 25,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 26,
            "rawWord": "their",
            "conceptId": "g1_their"
          },
          {
            "index": 27,
            "rawWord": "kinds,",
            "conceptId": "g1_kinds"
          },
          {
            "index": 28,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 29,
            "rawWord": "every",
            "conceptId": "g1_every"
          },
          {
            "index": 30,
            "rawWord": "winged",
            "conceptId": "g1_winged"
          },
          {
            "index": 31,
            "rawWord": "bird",
            "conceptId": "g1_bird"
          },
          {
            "index": 32,
            "rawWord": "according",
            "conceptId": "g1_according"
          },
          {
            "index": 33,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 34,
            "rawWord": "its",
            "conceptId": "g1_its"
          },
          {
            "index": 35,
            "rawWord": "kind.",
            "conceptId": "g1_kind"
          },
          {
            "index": 36,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 37,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 38,
            "rawWord": "saw",
            "conceptId": "g1_saw"
          },
          {
            "index": 39,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 40,
            "rawWord": "it",
            "conceptId": "g1_it"
          },
          {
            "index": 41,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 42,
            "rawWord": "good.",
            "conceptId": "good"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u5927\u304d\u306a\u6d77\u306e\u7363\u3068\u3001\u6c34\u306b\u7fa4\u304c\u308b\u3059\u3079\u3066\u306e\u52d5\u304f\u751f\u304d\u7269\u3068\u3092\u3001\u305d\u308c\u305e\u308c\u306e\u7a2e\u985e\u306b\u3057\u305f\u304c\u3063\u3066\u5275\u9020\u3057\u3001\u307e\u305f\u7ffc\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u9ce5\u3092\u3001\u305d\u308c\u305e\u308c\u306e\u7a2e\u985e\u306b\u3057\u305f\u304c\u3063\u3066\u5275\u9020\u3055\u308c\u305f\u3002\u795e\u306f\u305d\u308c\u3092\u826f\u3057\u3068\u898b\u3089\u308c\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u5927\u304d\u306a",
            "conceptId": "g1_\u5927\u304d\u306a"
          },
          {
            "index": 2,
            "rawWord": "\u6d77\u306e",
            "conceptId": "fish"
          },
          {
            "index": 3,
            "rawWord": "\u7363\u3068",
            "conceptId": "g1_\u7363\u3068"
          },
          {
            "index": 4,
            "rawWord": "\u6c34\u306b",
            "conceptId": "g1_\u6c34\u306b"
          },
          {
            "index": 5,
            "rawWord": "\u7fa4\u304c\u308b",
            "conceptId": "g1_\u7fa4\u304c\u308b"
          },
          {
            "index": 6,
            "rawWord": "\u3059\u3079\u3066",
            "conceptId": "g1_\u3059\u3079\u3066"
          },
          {
            "index": 7,
            "rawWord": "\u306e",
            "conceptId": "g1_\u306e"
          },
          {
            "index": 8,
            "rawWord": "\u52d5\u304f",
            "conceptId": "g1_\u52d5\u304f"
          },
          {
            "index": 9,
            "rawWord": "\u751f\u304d\u7269",
            "conceptId": "animals"
          },
          {
            "index": 10,
            "rawWord": "\u3068\u3092",
            "conceptId": "g1_\u3068\u3092"
          },
          {
            "index": 11,
            "rawWord": "\u305d\u308c\u305e\u308c\u306e",
            "conceptId": "g1_\u305d\u308c\u305e\u308c\u306e"
          },
          {
            "index": 12,
            "rawWord": "\u7a2e",
            "conceptId": "g1_\u7a2e"
          },
          {
            "index": 13,
            "rawWord": "\u985e\u306b\u3057\u305f\u304c\u3063\u3066",
            "conceptId": "g1_\u985e\u306b\u3057\u305f\u304c\u3063\u3066"
          },
          {
            "index": 14,
            "rawWord": "\u5275\u9020\u3057",
            "conceptId": "g1_\u5275\u9020\u3057"
          },
          {
            "index": 15,
            "rawWord": "\u307e\u305f",
            "conceptId": "g1_\u307e\u305f"
          },
          {
            "index": 16,
            "rawWord": "\u7ffc\u306e\u3042\u308b",
            "conceptId": "g1_\u7ffc\u306e\u3042\u308b"
          },
          {
            "index": 17,
            "rawWord": "\u3059\u3079\u3066",
            "conceptId": "g1_\u3059\u3079\u3066"
          },
          {
            "index": 18,
            "rawWord": "\u306e",
            "conceptId": "g1_\u306e"
          },
          {
            "index": 19,
            "rawWord": "\u9ce5",
            "conceptId": "birds"
          },
          {
            "index": 20,
            "rawWord": "\u3092",
            "conceptId": "g1_\u3092"
          },
          {
            "index": 21,
            "rawWord": "\u305d\u308c\u305e\u308c\u306e",
            "conceptId": "g1_\u305d\u308c\u305e\u308c\u306e"
          },
          {
            "index": 22,
            "rawWord": "\u7a2e",
            "conceptId": "g1_\u7a2e"
          },
          {
            "index": 23,
            "rawWord": "\u985e\u306b\u3057\u305f\u304c\u3063\u3066",
            "conceptId": "g1_\u985e\u306b\u3057\u305f\u304c\u3063\u3066"
          },
          {
            "index": 24,
            "rawWord": "\u5275\u9020\u3055\u308c\u305f",
            "conceptId": "g1_\u5275\u9020\u3055\u308c\u305f"
          },
          {
            "index": 25,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 26,
            "rawWord": "\u305d\u308c\u3092",
            "conceptId": "g1_\u305d\u308c\u3092"
          },
          {
            "index": 27,
            "rawWord": "\u826f\u3057\u3068",
            "conceptId": "good"
          },
          {
            "index": 28,
            "rawWord": "\u898b\u3089\u308c\u305f",
            "conceptId": "g1_\u898b\u3089\u308c\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu cr\u00e9a les grands poissons et tous les animaux vivants qui se meuvent et que les eaux produisirent en abondance selon leurs esp\u00e8ces; il cr\u00e9a aussi tout oiseau ail\u00e9 selon son esp\u00e8ce. Dieu vit que cela \u00e9tait bon.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "cr\u00e9a",
            "conceptId": "created"
          },
          {
            "index": 2,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 3,
            "rawWord": "grands",
            "conceptId": "g1_grands"
          },
          {
            "index": 4,
            "rawWord": "poissons",
            "conceptId": "fish"
          },
          {
            "index": 5,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 6,
            "rawWord": "tous",
            "conceptId": "g1_tous"
          },
          {
            "index": 7,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 8,
            "rawWord": "animaux",
            "conceptId": "animals"
          },
          {
            "index": 9,
            "rawWord": "vivants",
            "conceptId": "g1_vivants"
          },
          {
            "index": 10,
            "rawWord": "qui",
            "conceptId": "g1_qui"
          },
          {
            "index": 11,
            "rawWord": "se",
            "conceptId": "g1_se"
          },
          {
            "index": 12,
            "rawWord": "meuvent",
            "conceptId": "g1_meuvent"
          },
          {
            "index": 13,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 14,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 15,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 16,
            "rawWord": "eaux",
            "conceptId": "water"
          },
          {
            "index": 17,
            "rawWord": "produisirent",
            "conceptId": "g1_produisirent"
          },
          {
            "index": 18,
            "rawWord": "en",
            "conceptId": "g1_en"
          },
          {
            "index": 19,
            "rawWord": "abondance",
            "conceptId": "g1_abondance"
          },
          {
            "index": 20,
            "rawWord": "selon",
            "conceptId": "g1_selon"
          },
          {
            "index": 21,
            "rawWord": "leurs",
            "conceptId": "g1_leurs"
          },
          {
            "index": 22,
            "rawWord": "esp\u00e8ces;",
            "conceptId": "g1_esp\u00e8ces"
          },
          {
            "index": 23,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 24,
            "rawWord": "cr\u00e9a",
            "conceptId": "created"
          },
          {
            "index": 25,
            "rawWord": "aussi",
            "conceptId": "g1_aussi"
          },
          {
            "index": 26,
            "rawWord": "tout",
            "conceptId": "g1_tout"
          },
          {
            "index": 27,
            "rawWord": "oiseau",
            "conceptId": "g1_oiseau"
          },
          {
            "index": 28,
            "rawWord": "ail\u00e9",
            "conceptId": "g1_ail\u00e9"
          },
          {
            "index": 29,
            "rawWord": "selon",
            "conceptId": "g1_selon"
          },
          {
            "index": 30,
            "rawWord": "son",
            "conceptId": "g1_son"
          },
          {
            "index": 31,
            "rawWord": "esp\u00e8ce.",
            "conceptId": "g1_esp\u00e8ce"
          },
          {
            "index": 32,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 33,
            "rawWord": "vit",
            "conceptId": "g1_vit"
          },
          {
            "index": 34,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 35,
            "rawWord": "cela",
            "conceptId": "g1_cela"
          },
          {
            "index": 36,
            "rawWord": "\u00e9tait",
            "conceptId": "g1_\u00e9tait"
          },
          {
            "index": 37,
            "rawWord": "bon.",
            "conceptId": "good"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-22",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 22,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E Deus os aben\u00e7oou, dizendo: Frutificai e multiplicai-vos, e enchei as \u00e1guas nos mares; e as aves se multipliquem na terra.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "os",
            "conceptId": "g1_os"
          },
          {
            "index": 3,
            "rawWord": "aben\u00e7oou,",
            "conceptId": "blessed"
          },
          {
            "index": 4,
            "rawWord": "dizendo:",
            "conceptId": "g1_dizendo"
          },
          {
            "index": 5,
            "rawWord": "Frutificai",
            "conceptId": "g1_frutificai"
          },
          {
            "index": 6,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 7,
            "rawWord": "multiplicai-vos,",
            "conceptId": "g1_multiplicai-vos"
          },
          {
            "index": 8,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 9,
            "rawWord": "enchei",
            "conceptId": "g1_enchei"
          },
          {
            "index": 10,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 11,
            "rawWord": "\u00e1guas",
            "conceptId": "water"
          },
          {
            "index": 12,
            "rawWord": "nos",
            "conceptId": "g1_nos"
          },
          {
            "index": 13,
            "rawWord": "mares;",
            "conceptId": "g1_mares"
          },
          {
            "index": 14,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 15,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 16,
            "rawWord": "aves",
            "conceptId": "birds"
          },
          {
            "index": 17,
            "rawWord": "se",
            "conceptId": "g1_se"
          },
          {
            "index": 18,
            "rawWord": "multipliquem",
            "conceptId": "g1_multipliquem"
          },
          {
            "index": 19,
            "rawWord": "na",
            "conceptId": "g1_na"
          },
          {
            "index": 20,
            "rawWord": "terra.",
            "conceptId": "earth"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "God blessed them and said, \"Be fruitful and increase in number and fill the water in the seas, and let the birds increase on the earth.\"",
        "tokens": [
          {
            "index": 0,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "blessed",
            "conceptId": "blessed"
          },
          {
            "index": 2,
            "rawWord": "them",
            "conceptId": "g1_them"
          },
          {
            "index": 3,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 4,
            "rawWord": "said,",
            "conceptId": "g1_said"
          },
          {
            "index": 5,
            "rawWord": "\"Be",
            "conceptId": "g1_be"
          },
          {
            "index": 6,
            "rawWord": "fruitful",
            "conceptId": "g1_fruitful"
          },
          {
            "index": 7,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 8,
            "rawWord": "increase",
            "conceptId": "g1_increase"
          },
          {
            "index": 9,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 10,
            "rawWord": "number",
            "conceptId": "g1_number"
          },
          {
            "index": 11,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 12,
            "rawWord": "fill",
            "conceptId": "g1_fill"
          },
          {
            "index": 13,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 14,
            "rawWord": "water",
            "conceptId": "water"
          },
          {
            "index": 15,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 16,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 17,
            "rawWord": "seas,",
            "conceptId": "g1_seas"
          },
          {
            "index": 18,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 19,
            "rawWord": "let",
            "conceptId": "g1_let"
          },
          {
            "index": 20,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 21,
            "rawWord": "birds",
            "conceptId": "birds"
          },
          {
            "index": 22,
            "rawWord": "increase",
            "conceptId": "g1_increase"
          },
          {
            "index": 23,
            "rawWord": "on",
            "conceptId": "g1_on"
          },
          {
            "index": 24,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 25,
            "rawWord": "earth.\"",
            "conceptId": "earth"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u305d\u308c\u3089\u3092\u795d\u798f\u3057\u3066\u4ef0\u305b\u3089\u308c\u305f\u3002\u300c\u751f\u3081\u3088\u3001\u5897\u3048\u3088\u3001\u6d77\u306e\u6c34\u306b\u6e80\u3061\u3088\u3002\u9ce5\u306f\u5730\u306b\u5897\u3048\u3088\u3002\u300d",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u305d\u308c\u3089\u3092",
            "conceptId": "g1_\u305d\u308c\u3089\u3092"
          },
          {
            "index": 2,
            "rawWord": "\u795d\u798f\u3057\u3066",
            "conceptId": "blessed"
          },
          {
            "index": 3,
            "rawWord": "\u4ef0\u305b\u3089\u308c\u305f",
            "conceptId": "g1_\u4ef0\u305b\u3089\u308c\u305f"
          },
          {
            "index": 4,
            "rawWord": "\u300c",
            "conceptId": null
          },
          {
            "index": 5,
            "rawWord": "\u751f\u3081\u3088",
            "conceptId": "g1_\u751f\u3081\u3088"
          },
          {
            "index": 6,
            "rawWord": "\u5897\u3048\u3088",
            "conceptId": "g1_\u5897\u3048\u3088"
          },
          {
            "index": 7,
            "rawWord": "\u6d77\u306e",
            "conceptId": "fish"
          },
          {
            "index": 8,
            "rawWord": "\u6c34\u306b",
            "conceptId": "g1_\u6c34\u306b"
          },
          {
            "index": 9,
            "rawWord": "\u6e80\u3061\u3088",
            "conceptId": "g1_\u6e80\u3061\u3088"
          },
          {
            "index": 10,
            "rawWord": "\u9ce5\u306f",
            "conceptId": "birds"
          },
          {
            "index": 11,
            "rawWord": "\u5730\u306b",
            "conceptId": "earth"
          },
          {
            "index": 12,
            "rawWord": "\u5897\u3048\u3088",
            "conceptId": "g1_\u5897\u3048\u3088"
          },
          {
            "index": 13,
            "rawWord": "\u300d",
            "conceptId": null
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu les b\u00e9nit, en disant: Soyez f\u00e9conds, multipliez, et remplissez les eaux des mers; et que les oiseaux multiplient sur la terre.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 2,
            "rawWord": "b\u00e9nit,",
            "conceptId": "blessed"
          },
          {
            "index": 3,
            "rawWord": "en",
            "conceptId": "g1_en"
          },
          {
            "index": 4,
            "rawWord": "disant:",
            "conceptId": "g1_disant"
          },
          {
            "index": 5,
            "rawWord": "Soyez",
            "conceptId": "g1_soyez"
          },
          {
            "index": 6,
            "rawWord": "f\u00e9conds,",
            "conceptId": "g1_f\u00e9conds"
          },
          {
            "index": 7,
            "rawWord": "multipliez,",
            "conceptId": "g1_multipliez"
          },
          {
            "index": 8,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 9,
            "rawWord": "remplissez",
            "conceptId": "g1_remplissez"
          },
          {
            "index": 10,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 11,
            "rawWord": "eaux",
            "conceptId": "water"
          },
          {
            "index": 12,
            "rawWord": "des",
            "conceptId": "g1_des"
          },
          {
            "index": 13,
            "rawWord": "mers;",
            "conceptId": "g1_mers"
          },
          {
            "index": 14,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 15,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 16,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 17,
            "rawWord": "oiseaux",
            "conceptId": "birds"
          },
          {
            "index": 18,
            "rawWord": "multiplient",
            "conceptId": "g1_multiplient"
          },
          {
            "index": 19,
            "rawWord": "sur",
            "conceptId": "g1_sur"
          },
          {
            "index": 20,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 21,
            "rawWord": "terre.",
            "conceptId": "earth"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-23",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 23,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E foi a tarde e a manh\u00e3, o dia quinto.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "foi",
            "conceptId": "g1_foi"
          },
          {
            "index": 2,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 3,
            "rawWord": "tarde",
            "conceptId": "evening"
          },
          {
            "index": 4,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 5,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 6,
            "rawWord": "manh\u00e3,",
            "conceptId": "morning"
          },
          {
            "index": 7,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 8,
            "rawWord": "dia",
            "conceptId": "day"
          },
          {
            "index": 9,
            "rawWord": "quinto.",
            "conceptId": "g1_quinto"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "And there was evening, and there was morning\u2014the fifth day.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 1,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 2,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 3,
            "rawWord": "evening,",
            "conceptId": "evening"
          },
          {
            "index": 4,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 5,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 6,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 7,
            "rawWord": "morning\u2014the",
            "conceptId": "g1_morningthe"
          },
          {
            "index": 8,
            "rawWord": "fifth",
            "conceptId": "g1_fifth"
          },
          {
            "index": 9,
            "rawWord": "day.",
            "conceptId": "day"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u5915\u304c\u3042\u308a\u3001\u671d\u304c\u3042\u3063\u305f\u3002\u7b2c\u4e94\u65e5\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u5915\u304c\u3042\u308a",
            "conceptId": "evening"
          },
          {
            "index": 1,
            "rawWord": "\u671d\u304c\u3042\u3063\u305f",
            "conceptId": "morning"
          },
          {
            "index": 2,
            "rawWord": "\u7b2c\u4e94\u65e5",
            "conceptId": "day"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Ainsi, il y eut un soir, et il y eut un matin: ce fut le cinqui\u00e8me jour.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Ainsi,",
            "conceptId": "g1_ainsi"
          },
          {
            "index": 1,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 2,
            "rawWord": "y",
            "conceptId": "g1_y"
          },
          {
            "index": 3,
            "rawWord": "eut",
            "conceptId": "g1_eut"
          },
          {
            "index": 4,
            "rawWord": "un",
            "conceptId": "g1_un"
          },
          {
            "index": 5,
            "rawWord": "soir,",
            "conceptId": "evening"
          },
          {
            "index": 6,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 7,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 8,
            "rawWord": "y",
            "conceptId": "g1_y"
          },
          {
            "index": 9,
            "rawWord": "eut",
            "conceptId": "g1_eut"
          },
          {
            "index": 10,
            "rawWord": "un",
            "conceptId": "g1_un"
          },
          {
            "index": 11,
            "rawWord": "matin:",
            "conceptId": "morning"
          },
          {
            "index": 12,
            "rawWord": "ce",
            "conceptId": "g1_ce"
          },
          {
            "index": 13,
            "rawWord": "fut",
            "conceptId": "g1_fut"
          },
          {
            "index": 14,
            "rawWord": "le",
            "conceptId": "g1_le"
          },
          {
            "index": 15,
            "rawWord": "cinqui\u00e8me",
            "conceptId": "g1_cinqui\u00e8me"
          },
          {
            "index": 16,
            "rawWord": "jour.",
            "conceptId": "day"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-24",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 24,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E disse Deus: Produza a terra seres viventes segundo a sua esp\u00e9cie; gado, e r\u00e9pteis e feras da terra segundo a sua esp\u00e9cie; e assim foi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "disse",
            "conceptId": "g1_disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Produza",
            "conceptId": "g1_produza"
          },
          {
            "index": 4,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 5,
            "rawWord": "terra",
            "conceptId": "earth"
          },
          {
            "index": 6,
            "rawWord": "seres",
            "conceptId": "g1_seres"
          },
          {
            "index": 7,
            "rawWord": "viventes",
            "conceptId": "g1_viventes"
          },
          {
            "index": 8,
            "rawWord": "segundo",
            "conceptId": "g1_segundo"
          },
          {
            "index": 9,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 10,
            "rawWord": "sua",
            "conceptId": "g1_sua"
          },
          {
            "index": 11,
            "rawWord": "esp\u00e9cie;",
            "conceptId": "g1_esp\u00e9cie"
          },
          {
            "index": 12,
            "rawWord": "gado,",
            "conceptId": "g1_gado"
          },
          {
            "index": 13,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 14,
            "rawWord": "r\u00e9pteis",
            "conceptId": "g1_r\u00e9pteis"
          },
          {
            "index": 15,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 16,
            "rawWord": "feras",
            "conceptId": "g1_feras"
          },
          {
            "index": 17,
            "rawWord": "da",
            "conceptId": "g1_da"
          },
          {
            "index": 18,
            "rawWord": "terra",
            "conceptId": "earth"
          },
          {
            "index": 19,
            "rawWord": "segundo",
            "conceptId": "g1_segundo"
          },
          {
            "index": 20,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 21,
            "rawWord": "sua",
            "conceptId": "g1_sua"
          },
          {
            "index": 22,
            "rawWord": "esp\u00e9cie;",
            "conceptId": "g1_esp\u00e9cie"
          },
          {
            "index": 23,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 24,
            "rawWord": "assim",
            "conceptId": "g1_assim"
          },
          {
            "index": 25,
            "rawWord": "foi.",
            "conceptId": "g1_foi"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "And God said, \"Let the land produce living creatures according to their kinds: the livestock, the creatures that move along the ground, and the wild animals, each according to its kind.\" And it was so.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,",
            "conceptId": "g1_said"
          },
          {
            "index": 3,
            "rawWord": "\"Let",
            "conceptId": "g1_let"
          },
          {
            "index": 4,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 5,
            "rawWord": "land",
            "conceptId": "g1_land"
          },
          {
            "index": 6,
            "rawWord": "produce",
            "conceptId": "g1_produce"
          },
          {
            "index": 7,
            "rawWord": "living",
            "conceptId": "g1_living"
          },
          {
            "index": 8,
            "rawWord": "creatures",
            "conceptId": "g1_creatures"
          },
          {
            "index": 9,
            "rawWord": "according",
            "conceptId": "g1_according"
          },
          {
            "index": 10,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 11,
            "rawWord": "their",
            "conceptId": "g1_their"
          },
          {
            "index": 12,
            "rawWord": "kinds:",
            "conceptId": "g1_kinds"
          },
          {
            "index": 13,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 14,
            "rawWord": "livestock,",
            "conceptId": "animals"
          },
          {
            "index": 15,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 16,
            "rawWord": "creatures",
            "conceptId": "g1_creatures"
          },
          {
            "index": 17,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 18,
            "rawWord": "move",
            "conceptId": "g1_move"
          },
          {
            "index": 19,
            "rawWord": "along",
            "conceptId": "g1_along"
          },
          {
            "index": 20,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 21,
            "rawWord": "ground,",
            "conceptId": "g1_ground"
          },
          {
            "index": 22,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 23,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 24,
            "rawWord": "wild",
            "conceptId": "g1_wild"
          },
          {
            "index": 25,
            "rawWord": "animals,",
            "conceptId": "animals"
          },
          {
            "index": 26,
            "rawWord": "each",
            "conceptId": "g1_each"
          },
          {
            "index": 27,
            "rawWord": "according",
            "conceptId": "g1_according"
          },
          {
            "index": 28,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 29,
            "rawWord": "its",
            "conceptId": "g1_its"
          },
          {
            "index": 30,
            "rawWord": "kind.\"",
            "conceptId": "g1_kind"
          },
          {
            "index": 31,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 32,
            "rawWord": "it",
            "conceptId": "g1_it"
          },
          {
            "index": 33,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 34,
            "rawWord": "so.",
            "conceptId": "g1_so"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u4ef0\u305b\u3089\u308c\u305f\u3002\u300c\u5730\u306f\u751f\u304d\u7269\u3092\u3001\u5bb6\u755c\u3084\u3001\u306f\u3046\u3082\u306e\u3001\u5730\u306e\u7363\u3092\u3001\u305d\u308c\u305e\u308c\u306e\u7a2e\u985e\u306b\u3057\u305f\u304c\u3063\u3066\u751f\u305c\u3088\u3002\u300d\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u4ef0\u305b\u3089\u308c\u305f",
            "conceptId": "g1_\u4ef0\u305b\u3089\u308c\u305f"
          },
          {
            "index": 2,
            "rawWord": "\u300c",
            "conceptId": null
          },
          {
            "index": 3,
            "rawWord": "\u5730\u306f",
            "conceptId": "earth"
          },
          {
            "index": 4,
            "rawWord": "\u751f\u304d\u7269\u3092",
            "conceptId": "g1_\u751f\u304d\u7269\u3092"
          },
          {
            "index": 5,
            "rawWord": "\u5bb6\u755c\u3084",
            "conceptId": "g1_\u5bb6\u755c\u3084"
          },
          {
            "index": 6,
            "rawWord": "\u306f\u3046\u3082\u306e",
            "conceptId": "g1_\u306f\u3046\u3082\u306e"
          },
          {
            "index": 7,
            "rawWord": "\u5730\u306e",
            "conceptId": "earth"
          },
          {
            "index": 8,
            "rawWord": "\u7363\u3092",
            "conceptId": "g1_\u7363\u3092"
          },
          {
            "index": 9,
            "rawWord": "\u305d\u308c\u305e\u308c\u306e",
            "conceptId": "g1_\u305d\u308c\u305e\u308c\u306e"
          },
          {
            "index": 10,
            "rawWord": "\u7a2e",
            "conceptId": "g1_\u7a2e"
          },
          {
            "index": 11,
            "rawWord": "\u985e\u306b\u3057\u305f\u304c\u3063\u3066",
            "conceptId": "g1_\u985e\u306b\u3057\u305f\u304c\u3063\u3066"
          },
          {
            "index": 12,
            "rawWord": "\u751f\u305c\u3088",
            "conceptId": "g1_\u751f\u305c\u3088"
          },
          {
            "index": 13,
            "rawWord": "\u300d",
            "conceptId": null
          },
          {
            "index": 14,
            "rawWord": "\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f",
            "conceptId": "g1_\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu dit: Que la terre produise des animaux vivants selon leur esp\u00e8ce, du b\u00e9tail, des reptiles et des animaux terrestres selon leur esp\u00e8ce. Et cela fut ainsi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "dit:",
            "conceptId": "g1_dit"
          },
          {
            "index": 2,
            "rawWord": "Que",
            "conceptId": "g1_que"
          },
          {
            "index": 3,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 4,
            "rawWord": "terre",
            "conceptId": "earth"
          },
          {
            "index": 5,
            "rawWord": "produise",
            "conceptId": "g1_produise"
          },
          {
            "index": 6,
            "rawWord": "des",
            "conceptId": "g1_des"
          },
          {
            "index": 7,
            "rawWord": "animaux",
            "conceptId": "animals"
          },
          {
            "index": 8,
            "rawWord": "vivants",
            "conceptId": "g1_vivants"
          },
          {
            "index": 9,
            "rawWord": "selon",
            "conceptId": "g1_selon"
          },
          {
            "index": 10,
            "rawWord": "leur",
            "conceptId": "g1_leur"
          },
          {
            "index": 11,
            "rawWord": "esp\u00e8ce,",
            "conceptId": "g1_esp\u00e8ce"
          },
          {
            "index": 12,
            "rawWord": "du",
            "conceptId": "g1_du"
          },
          {
            "index": 13,
            "rawWord": "b\u00e9tail,",
            "conceptId": "animals"
          },
          {
            "index": 14,
            "rawWord": "des",
            "conceptId": "g1_des"
          },
          {
            "index": 15,
            "rawWord": "reptiles",
            "conceptId": "g1_reptiles"
          },
          {
            "index": 16,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 17,
            "rawWord": "des",
            "conceptId": "g1_des"
          },
          {
            "index": 18,
            "rawWord": "animaux",
            "conceptId": "animals"
          },
          {
            "index": 19,
            "rawWord": "terrestres",
            "conceptId": "g1_terrestres"
          },
          {
            "index": 20,
            "rawWord": "selon",
            "conceptId": "g1_selon"
          },
          {
            "index": 21,
            "rawWord": "leur",
            "conceptId": "g1_leur"
          },
          {
            "index": 22,
            "rawWord": "esp\u00e8ce.",
            "conceptId": "g1_esp\u00e8ce"
          },
          {
            "index": 23,
            "rawWord": "Et",
            "conceptId": "g1_et"
          },
          {
            "index": 24,
            "rawWord": "cela",
            "conceptId": "g1_cela"
          },
          {
            "index": 25,
            "rawWord": "fut",
            "conceptId": "g1_fut"
          },
          {
            "index": 26,
            "rawWord": "ainsi.",
            "conceptId": "g1_ainsi"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-25",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 25,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E fez Deus as feras da terra segundo a sua esp\u00e9cie, e o gado segundo a sua esp\u00e9cie, e todo o r\u00e9ptil da terra segundo a sua esp\u00e9cie; e viu Deus que era bom.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "fez",
            "conceptId": "g1_fez"
          },
          {
            "index": 2,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 4,
            "rawWord": "feras",
            "conceptId": "g1_feras"
          },
          {
            "index": 5,
            "rawWord": "da",
            "conceptId": "g1_da"
          },
          {
            "index": 6,
            "rawWord": "terra",
            "conceptId": "earth"
          },
          {
            "index": 7,
            "rawWord": "segundo",
            "conceptId": "g1_segundo"
          },
          {
            "index": 8,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 9,
            "rawWord": "sua",
            "conceptId": "g1_sua"
          },
          {
            "index": 10,
            "rawWord": "esp\u00e9cie,",
            "conceptId": "g1_esp\u00e9cie"
          },
          {
            "index": 11,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 12,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 13,
            "rawWord": "gado",
            "conceptId": "g1_gado"
          },
          {
            "index": 14,
            "rawWord": "segundo",
            "conceptId": "g1_segundo"
          },
          {
            "index": 15,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 16,
            "rawWord": "sua",
            "conceptId": "g1_sua"
          },
          {
            "index": 17,
            "rawWord": "esp\u00e9cie,",
            "conceptId": "g1_esp\u00e9cie"
          },
          {
            "index": 18,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 19,
            "rawWord": "todo",
            "conceptId": "g1_todo"
          },
          {
            "index": 20,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 21,
            "rawWord": "r\u00e9ptil",
            "conceptId": "g1_r\u00e9ptil"
          },
          {
            "index": 22,
            "rawWord": "da",
            "conceptId": "g1_da"
          },
          {
            "index": 23,
            "rawWord": "terra",
            "conceptId": "earth"
          },
          {
            "index": 24,
            "rawWord": "segundo",
            "conceptId": "g1_segundo"
          },
          {
            "index": 25,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 26,
            "rawWord": "sua",
            "conceptId": "g1_sua"
          },
          {
            "index": 27,
            "rawWord": "esp\u00e9cie;",
            "conceptId": "g1_esp\u00e9cie"
          },
          {
            "index": 28,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 29,
            "rawWord": "viu",
            "conceptId": "g1_viu"
          },
          {
            "index": 30,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 31,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 32,
            "rawWord": "era",
            "conceptId": "g1_era"
          },
          {
            "index": 33,
            "rawWord": "bom.",
            "conceptId": "good"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "God made the wild animals according to their kinds, the livestock according to their kinds, and all the creatures that move along the ground according to their kinds. And God saw that it was good.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "made",
            "conceptId": "g1_made"
          },
          {
            "index": 2,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 3,
            "rawWord": "wild",
            "conceptId": "g1_wild"
          },
          {
            "index": 4,
            "rawWord": "animals",
            "conceptId": "animals"
          },
          {
            "index": 5,
            "rawWord": "according",
            "conceptId": "g1_according"
          },
          {
            "index": 6,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 7,
            "rawWord": "their",
            "conceptId": "g1_their"
          },
          {
            "index": 8,
            "rawWord": "kinds,",
            "conceptId": "g1_kinds"
          },
          {
            "index": 9,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 10,
            "rawWord": "livestock",
            "conceptId": "animals"
          },
          {
            "index": 11,
            "rawWord": "according",
            "conceptId": "g1_according"
          },
          {
            "index": 12,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 13,
            "rawWord": "their",
            "conceptId": "g1_their"
          },
          {
            "index": 14,
            "rawWord": "kinds,",
            "conceptId": "g1_kinds"
          },
          {
            "index": 15,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 16,
            "rawWord": "all",
            "conceptId": "g1_all"
          },
          {
            "index": 17,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 18,
            "rawWord": "creatures",
            "conceptId": "g1_creatures"
          },
          {
            "index": 19,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 20,
            "rawWord": "move",
            "conceptId": "g1_move"
          },
          {
            "index": 21,
            "rawWord": "along",
            "conceptId": "g1_along"
          },
          {
            "index": 22,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 23,
            "rawWord": "ground",
            "conceptId": "g1_ground"
          },
          {
            "index": 24,
            "rawWord": "according",
            "conceptId": "g1_according"
          },
          {
            "index": 25,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 26,
            "rawWord": "their",
            "conceptId": "g1_their"
          },
          {
            "index": 27,
            "rawWord": "kinds.",
            "conceptId": "g1_kinds"
          },
          {
            "index": 28,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 29,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 30,
            "rawWord": "saw",
            "conceptId": "g1_saw"
          },
          {
            "index": 31,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 32,
            "rawWord": "it",
            "conceptId": "g1_it"
          },
          {
            "index": 33,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 34,
            "rawWord": "good.",
            "conceptId": "good"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u5730\u306e\u7363\u3092\u305d\u308c\u305e\u308c\u306e\u7a2e\u985e\u306b\u3057\u305f\u304c\u3063\u3066\u3001\u5bb6\u755c\u3092\u305d\u308c\u305e\u308c\u306e\u7a2e\u985e\u306b\u3057\u305f\u304c\u3063\u3066\u3001\u307e\u305f\u5730\u3092\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u305d\u308c\u305e\u308c\u306e\u7a2e\u985e\u306b\u3057\u305f\u304c\u3063\u3066\u9020\u3089\u308c\u305f\u3002\u795e\u306f\u305d\u308c\u3092\u826f\u3057\u3068\u898b\u3089\u308c\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u5730\u306e",
            "conceptId": "earth"
          },
          {
            "index": 2,
            "rawWord": "\u7363\u3092",
            "conceptId": "g1_\u7363\u3092"
          },
          {
            "index": 3,
            "rawWord": "\u305d\u308c\u305e\u308c\u306e",
            "conceptId": "g1_\u305d\u308c\u305e\u308c\u306e"
          },
          {
            "index": 4,
            "rawWord": "\u7a2e",
            "conceptId": "g1_\u7a2e"
          },
          {
            "index": 5,
            "rawWord": "\u985e\u306b\u3057\u305f\u304c\u3063\u3066",
            "conceptId": "g1_\u985e\u306b\u3057\u305f\u304c\u3063\u3066"
          },
          {
            "index": 6,
            "rawWord": "\u5bb6\u755c\u3092",
            "conceptId": "g1_\u5bb6\u755c\u3092"
          },
          {
            "index": 7,
            "rawWord": "\u305d\u308c\u305e\u308c\u306e",
            "conceptId": "g1_\u305d\u308c\u305e\u308c\u306e"
          },
          {
            "index": 8,
            "rawWord": "\u7a2e",
            "conceptId": "g1_\u7a2e"
          },
          {
            "index": 9,
            "rawWord": "\u985e\u306b\u3057\u305f\u304c\u3063\u3066",
            "conceptId": "g1_\u985e\u306b\u3057\u305f\u304c\u3063\u3066"
          },
          {
            "index": 10,
            "rawWord": "\u307e\u305f",
            "conceptId": "g1_\u307e\u305f"
          },
          {
            "index": 11,
            "rawWord": "\u5730\u3092",
            "conceptId": "earth"
          },
          {
            "index": 12,
            "rawWord": "\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u305d\u308c\u305e\u308c\u306e",
            "conceptId": "g1_\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u305d\u308c\u305e\u308c\u306e"
          },
          {
            "index": 13,
            "rawWord": "\u7a2e",
            "conceptId": "g1_\u7a2e"
          },
          {
            "index": 14,
            "rawWord": "\u985e\u306b\u3057\u305f\u304c\u3063\u3066",
            "conceptId": "g1_\u985e\u306b\u3057\u305f\u304c\u3063\u3066"
          },
          {
            "index": 15,
            "rawWord": "\u9020\u3089\u308c\u305f",
            "conceptId": "g1_\u9020\u3089\u308c\u305f"
          },
          {
            "index": 16,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 17,
            "rawWord": "\u305d\u308c\u3092",
            "conceptId": "g1_\u305d\u308c\u3092"
          },
          {
            "index": 18,
            "rawWord": "\u826f\u3057\u3068",
            "conceptId": "good"
          },
          {
            "index": 19,
            "rawWord": "\u898b\u3089\u308c\u305f",
            "conceptId": "g1_\u898b\u3089\u308c\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu fit les animaux de la terre selon leur esp\u00e8ce, le b\u00e9tail selon son esp\u00e8ce, et tous les reptiles de la terre selon leur esp\u00e8ce. Dieu vit que cela \u00e9tait bon.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "fit",
            "conceptId": "g1_fit"
          },
          {
            "index": 2,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 3,
            "rawWord": "animaux",
            "conceptId": "animals"
          },
          {
            "index": 4,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 5,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 6,
            "rawWord": "terre",
            "conceptId": "earth"
          },
          {
            "index": 7,
            "rawWord": "selon",
            "conceptId": "g1_selon"
          },
          {
            "index": 8,
            "rawWord": "leur",
            "conceptId": "g1_leur"
          },
          {
            "index": 9,
            "rawWord": "esp\u00e8ce,",
            "conceptId": "g1_esp\u00e8ce"
          },
          {
            "index": 10,
            "rawWord": "le",
            "conceptId": "g1_le"
          },
          {
            "index": 11,
            "rawWord": "b\u00e9tail",
            "conceptId": "animals"
          },
          {
            "index": 12,
            "rawWord": "selon",
            "conceptId": "g1_selon"
          },
          {
            "index": 13,
            "rawWord": "son",
            "conceptId": "g1_son"
          },
          {
            "index": 14,
            "rawWord": "esp\u00e8ce,",
            "conceptId": "g1_esp\u00e8ce"
          },
          {
            "index": 15,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 16,
            "rawWord": "tous",
            "conceptId": "g1_tous"
          },
          {
            "index": 17,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 18,
            "rawWord": "reptiles",
            "conceptId": "g1_reptiles"
          },
          {
            "index": 19,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 20,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 21,
            "rawWord": "terre",
            "conceptId": "earth"
          },
          {
            "index": 22,
            "rawWord": "selon",
            "conceptId": "g1_selon"
          },
          {
            "index": 23,
            "rawWord": "leur",
            "conceptId": "g1_leur"
          },
          {
            "index": 24,
            "rawWord": "esp\u00e8ce.",
            "conceptId": "g1_esp\u00e8ce"
          },
          {
            "index": 25,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 26,
            "rawWord": "vit",
            "conceptId": "g1_vit"
          },
          {
            "index": 27,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 28,
            "rawWord": "cela",
            "conceptId": "g1_cela"
          },
          {
            "index": 29,
            "rawWord": "\u00e9tait",
            "conceptId": "g1_\u00e9tait"
          },
          {
            "index": 30,
            "rawWord": "bon.",
            "conceptId": "good"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-26",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 26,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E disse Deus: Fa\u00e7amos o homem \u00e0 nossa imagem, conforme a nossa semelhan\u00e7a; e domine sobre os peixes do mar, e sobre as aves dos c\u00e9us, e sobre o gado, e sobre toda a terra, e sobre todo o r\u00e9ptil que se move sobre a terra.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "disse",
            "conceptId": "g1_disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Fa\u00e7amos",
            "conceptId": "g1_fa\u00e7amos"
          },
          {
            "index": 4,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 5,
            "rawWord": "homem",
            "conceptId": "man"
          },
          {
            "index": 6,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 7,
            "rawWord": "nossa",
            "conceptId": "g1_nossa"
          },
          {
            "index": 8,
            "rawWord": "imagem,",
            "conceptId": "image"
          },
          {
            "index": 9,
            "rawWord": "conforme",
            "conceptId": "g1_conforme"
          },
          {
            "index": 10,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 11,
            "rawWord": "nossa",
            "conceptId": "g1_nossa"
          },
          {
            "index": 12,
            "rawWord": "semelhan\u00e7a;",
            "conceptId": "g1_semelhan\u00e7a"
          },
          {
            "index": 13,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 14,
            "rawWord": "domine",
            "conceptId": "g1_domine"
          },
          {
            "index": 15,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 16,
            "rawWord": "os",
            "conceptId": "g1_os"
          },
          {
            "index": 17,
            "rawWord": "peixes",
            "conceptId": "fish"
          },
          {
            "index": 18,
            "rawWord": "do",
            "conceptId": "g1_do"
          },
          {
            "index": 19,
            "rawWord": "mar,",
            "conceptId": "g1_mar"
          },
          {
            "index": 20,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 21,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 22,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 23,
            "rawWord": "aves",
            "conceptId": "birds"
          },
          {
            "index": 24,
            "rawWord": "dos",
            "conceptId": "g1_dos"
          },
          {
            "index": 25,
            "rawWord": "c\u00e9us,",
            "conceptId": "heavens"
          },
          {
            "index": 26,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 27,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 28,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 29,
            "rawWord": "gado,",
            "conceptId": "g1_gado"
          },
          {
            "index": 30,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 31,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 32,
            "rawWord": "toda",
            "conceptId": "g1_toda"
          },
          {
            "index": 33,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 34,
            "rawWord": "terra,",
            "conceptId": "earth"
          },
          {
            "index": 35,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 36,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 37,
            "rawWord": "todo",
            "conceptId": "g1_todo"
          },
          {
            "index": 38,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 39,
            "rawWord": "r\u00e9ptil",
            "conceptId": "g1_r\u00e9ptil"
          },
          {
            "index": 40,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 41,
            "rawWord": "se",
            "conceptId": "g1_se"
          },
          {
            "index": 42,
            "rawWord": "move",
            "conceptId": "g1_move"
          },
          {
            "index": 43,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 44,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 45,
            "rawWord": "terra.",
            "conceptId": "earth"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "Then God said, \"Let us make mankind in our image, in our likeness, so that they may rule over the fish in the sea and the birds in the sky, over the livestock and all the wild animals, and over all the creatures that move along the ground.\"",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Then",
            "conceptId": "g1_then"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,",
            "conceptId": "g1_said"
          },
          {
            "index": 3,
            "rawWord": "\"Let",
            "conceptId": "g1_let"
          },
          {
            "index": 4,
            "rawWord": "us",
            "conceptId": "g1_us"
          },
          {
            "index": 5,
            "rawWord": "make",
            "conceptId": "g1_make"
          },
          {
            "index": 6,
            "rawWord": "mankind",
            "conceptId": "man"
          },
          {
            "index": 7,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 8,
            "rawWord": "our",
            "conceptId": "g1_our"
          },
          {
            "index": 9,
            "rawWord": "image,",
            "conceptId": "image"
          },
          {
            "index": 10,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 11,
            "rawWord": "our",
            "conceptId": "g1_our"
          },
          {
            "index": 12,
            "rawWord": "likeness,",
            "conceptId": "g1_likeness"
          },
          {
            "index": 13,
            "rawWord": "so",
            "conceptId": "g1_so"
          },
          {
            "index": 14,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 15,
            "rawWord": "they",
            "conceptId": "g1_they"
          },
          {
            "index": 16,
            "rawWord": "may",
            "conceptId": "g1_may"
          },
          {
            "index": 17,
            "rawWord": "rule",
            "conceptId": "g1_rule"
          },
          {
            "index": 18,
            "rawWord": "over",
            "conceptId": "g1_over"
          },
          {
            "index": 19,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 20,
            "rawWord": "fish",
            "conceptId": "fish"
          },
          {
            "index": 21,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 22,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 23,
            "rawWord": "sea",
            "conceptId": "g1_sea"
          },
          {
            "index": 24,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 25,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 26,
            "rawWord": "birds",
            "conceptId": "birds"
          },
          {
            "index": 27,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 28,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 29,
            "rawWord": "sky,",
            "conceptId": "heavens"
          },
          {
            "index": 30,
            "rawWord": "over",
            "conceptId": "g1_over"
          },
          {
            "index": 31,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 32,
            "rawWord": "livestock",
            "conceptId": "animals"
          },
          {
            "index": 33,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 34,
            "rawWord": "all",
            "conceptId": "g1_all"
          },
          {
            "index": 35,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 36,
            "rawWord": "wild",
            "conceptId": "g1_wild"
          },
          {
            "index": 37,
            "rawWord": "animals,",
            "conceptId": "animals"
          },
          {
            "index": 38,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 39,
            "rawWord": "over",
            "conceptId": "g1_over"
          },
          {
            "index": 40,
            "rawWord": "all",
            "conceptId": "g1_all"
          },
          {
            "index": 41,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 42,
            "rawWord": "creatures",
            "conceptId": "g1_creatures"
          },
          {
            "index": 43,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 44,
            "rawWord": "move",
            "conceptId": "g1_move"
          },
          {
            "index": 45,
            "rawWord": "along",
            "conceptId": "g1_along"
          },
          {
            "index": 46,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 47,
            "rawWord": "ground.\"",
            "conceptId": "g1_ground"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u4ef0\u305b\u3089\u308c\u305f\u3002\u300c\u3055\u3042\u3001\u4eba\u3092\u308f\u308c\u308f\u308c\u306e\u306e\u304b\u305f\u3061\u3068\u3057\u3066\u3001\u308f\u308c\u308f\u308c\u306e\u306e likeness \u306b\u9020\u308d\u3046\u3002\u5f7c\u3089\u306b\u3001\u6d77\u306e\u9b5a\u3001\u5929\u306e\u9ce5\u3001\u5bb6\u755c\u3001\u5730\u5168\u4f53\u3001\u5730\u306e\u4e0a\u3092\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u6cbb\u3081\u3055\u305b\u3088\u3046\u3002\u300d",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u4ef0\u305b\u3089\u308c\u305f",
            "conceptId": "g1_\u4ef0\u305b\u3089\u308c\u305f"
          },
          {
            "index": 2,
            "rawWord": "\u300c",
            "conceptId": null
          },
          {
            "index": 3,
            "rawWord": "\u3055\u3042",
            "conceptId": "g1_\u3055\u3042"
          },
          {
            "index": 4,
            "rawWord": "\u4eba",
            "conceptId": "man"
          },
          {
            "index": 5,
            "rawWord": "\u3092\u308f\u308c\u308f\u308c\u306e\u306e\u304b\u305f\u3061\u3068\u3057\u3066",
            "conceptId": "g1_\u3092\u308f\u308c\u308f\u308c\u306e\u306e\u304b\u305f\u3061\u3068\u3057\u3066"
          },
          {
            "index": 6,
            "rawWord": "\u308f\u308c\u308f\u308c\u306e\u306e",
            "conceptId": "g1_\u308f\u308c\u308f\u308c\u306e\u306e"
          },
          {
            "index": 7,
            "rawWord": "\u306b",
            "conceptId": "g1_\u306b"
          },
          {
            "index": 8,
            "rawWord": "\u9020\u308d\u3046",
            "conceptId": "g1_\u9020\u308d\u3046"
          },
          {
            "index": 9,
            "rawWord": "\u5f7c\u3089\u306b",
            "conceptId": "g1_\u5f7c\u3089\u306b"
          },
          {
            "index": 10,
            "rawWord": "\u6d77\u306e",
            "conceptId": "fish"
          },
          {
            "index": 11,
            "rawWord": "\u9b5a",
            "conceptId": "fish"
          },
          {
            "index": 12,
            "rawWord": "\u5929\u306e",
            "conceptId": "heavens"
          },
          {
            "index": 13,
            "rawWord": "\u9ce5",
            "conceptId": "birds"
          },
          {
            "index": 14,
            "rawWord": "\u5bb6\u755c",
            "conceptId": "animals"
          },
          {
            "index": 15,
            "rawWord": "\u5730",
            "conceptId": "earth"
          },
          {
            "index": 16,
            "rawWord": "\u5168\u4f53",
            "conceptId": "g1_\u5168\u4f53"
          },
          {
            "index": 17,
            "rawWord": "\u5730\u306e",
            "conceptId": "earth"
          },
          {
            "index": 18,
            "rawWord": "\u4e0a\u3092",
            "conceptId": "g1_\u4e0a\u3092"
          },
          {
            "index": 19,
            "rawWord": "\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092",
            "conceptId": "g1_\u306f\u3046\u3059\u3079\u3066\u306e\u3082\u306e\u3092"
          },
          {
            "index": 20,
            "rawWord": "\u6cbb\u3081\u3055\u305b\u3088\u3046",
            "conceptId": "g1_\u6cbb\u3081\u3055\u305b\u3088\u3046"
          },
          {
            "index": 21,
            "rawWord": "\u300d",
            "conceptId": null
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Puis Dieu dit: Faisons l'homme \u00e0 notre image, selon notre ressemblance, et qu'il domine sur les poissons de la mer, sur les oiseaux du ciel, sur le b\u00e9tail, sur toute la terre, et sur tous les reptiles qui rampent sur la terre.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Puis",
            "conceptId": "g1_puis"
          },
          {
            "index": 1,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "dit:",
            "conceptId": "g1_dit"
          },
          {
            "index": 3,
            "rawWord": "Faisons",
            "conceptId": "g1_faisons"
          },
          {
            "index": 4,
            "rawWord": "l'homme",
            "conceptId": "man"
          },
          {
            "index": 5,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 6,
            "rawWord": "notre",
            "conceptId": "g1_notre"
          },
          {
            "index": 7,
            "rawWord": "image,",
            "conceptId": "image"
          },
          {
            "index": 8,
            "rawWord": "selon",
            "conceptId": "g1_selon"
          },
          {
            "index": 9,
            "rawWord": "notre",
            "conceptId": "g1_notre"
          },
          {
            "index": 10,
            "rawWord": "ressemblance,",
            "conceptId": "g1_ressemblance"
          },
          {
            "index": 11,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 12,
            "rawWord": "qu'il",
            "conceptId": "g1_qu'il"
          },
          {
            "index": 13,
            "rawWord": "domine",
            "conceptId": "g1_domine"
          },
          {
            "index": 14,
            "rawWord": "sur",
            "conceptId": "g1_sur"
          },
          {
            "index": 15,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 16,
            "rawWord": "poissons",
            "conceptId": "fish"
          },
          {
            "index": 17,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 18,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 19,
            "rawWord": "mer,",
            "conceptId": "g1_mer"
          },
          {
            "index": 20,
            "rawWord": "sur",
            "conceptId": "g1_sur"
          },
          {
            "index": 21,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 22,
            "rawWord": "oiseaux",
            "conceptId": "birds"
          },
          {
            "index": 23,
            "rawWord": "du",
            "conceptId": "g1_du"
          },
          {
            "index": 24,
            "rawWord": "ciel,",
            "conceptId": "g1_ciel"
          },
          {
            "index": 25,
            "rawWord": "sur",
            "conceptId": "g1_sur"
          },
          {
            "index": 26,
            "rawWord": "le",
            "conceptId": "g1_le"
          },
          {
            "index": 27,
            "rawWord": "b\u00e9tail,",
            "conceptId": "animals"
          },
          {
            "index": 28,
            "rawWord": "sur",
            "conceptId": "g1_sur"
          },
          {
            "index": 29,
            "rawWord": "toute",
            "conceptId": "g1_toute"
          },
          {
            "index": 30,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 31,
            "rawWord": "terre,",
            "conceptId": "earth"
          },
          {
            "index": 32,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 33,
            "rawWord": "sur",
            "conceptId": "g1_sur"
          },
          {
            "index": 34,
            "rawWord": "tous",
            "conceptId": "g1_tous"
          },
          {
            "index": 35,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 36,
            "rawWord": "reptiles",
            "conceptId": "g1_reptiles"
          },
          {
            "index": 37,
            "rawWord": "qui",
            "conceptId": "g1_qui"
          },
          {
            "index": 38,
            "rawWord": "rampent",
            "conceptId": "g1_rampent"
          },
          {
            "index": 39,
            "rawWord": "sur",
            "conceptId": "g1_sur"
          },
          {
            "index": 40,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 41,
            "rawWord": "terre.",
            "conceptId": "earth"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-27",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 27,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E criou Deus o homem \u00e0 sua imagem; \u00e0 imagem de Deus o criou; homem e mulher os criou.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "criou",
            "conceptId": "created"
          },
          {
            "index": 2,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 4,
            "rawWord": "homem",
            "conceptId": "man"
          },
          {
            "index": 5,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 6,
            "rawWord": "sua",
            "conceptId": "g1_sua"
          },
          {
            "index": 7,
            "rawWord": "imagem;",
            "conceptId": "image"
          },
          {
            "index": 8,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 9,
            "rawWord": "imagem",
            "conceptId": "image"
          },
          {
            "index": 10,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 11,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 12,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 13,
            "rawWord": "criou;",
            "conceptId": "created"
          },
          {
            "index": 14,
            "rawWord": "homem",
            "conceptId": "man"
          },
          {
            "index": 15,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 16,
            "rawWord": "mulher",
            "conceptId": "g1_mulher"
          },
          {
            "index": 17,
            "rawWord": "os",
            "conceptId": "g1_os"
          },
          {
            "index": 18,
            "rawWord": "criou.",
            "conceptId": "created"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "So God created mankind in his own image, in the image of God he created them; male and female he created them.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "So",
            "conceptId": "g1_so"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "created",
            "conceptId": "created"
          },
          {
            "index": 3,
            "rawWord": "mankind",
            "conceptId": "man"
          },
          {
            "index": 4,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 5,
            "rawWord": "his",
            "conceptId": "g1_his"
          },
          {
            "index": 6,
            "rawWord": "own",
            "conceptId": "g1_own"
          },
          {
            "index": 7,
            "rawWord": "image,",
            "conceptId": "image"
          },
          {
            "index": 8,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 9,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 10,
            "rawWord": "image",
            "conceptId": "image"
          },
          {
            "index": 11,
            "rawWord": "of",
            "conceptId": "g1_of"
          },
          {
            "index": 12,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 13,
            "rawWord": "he",
            "conceptId": "g1_he"
          },
          {
            "index": 14,
            "rawWord": "created",
            "conceptId": "created"
          },
          {
            "index": 15,
            "rawWord": "them;",
            "conceptId": "g1_them"
          },
          {
            "index": 16,
            "rawWord": "male",
            "conceptId": "g1_male"
          },
          {
            "index": 17,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 18,
            "rawWord": "female",
            "conceptId": "g1_female"
          },
          {
            "index": 19,
            "rawWord": "he",
            "conceptId": "g1_he"
          },
          {
            "index": 20,
            "rawWord": "created",
            "conceptId": "created"
          },
          {
            "index": 21,
            "rawWord": "them.",
            "conceptId": "g1_them"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u4eba\u3092\u3054\u81ea\u8eab\u306e\u304b\u305f\u3061\u3068\u3057\u3066\u5275\u9020\u3055\u308c\u305f\u3002\u795e\u306e\u304b\u305f\u3061\u3068\u3057\u3066\u4eba\u3092\u5275\u9020\u3057\u3001\u7537\u3068\u5973\u306b\u5f7c\u3089\u3092\u5275\u9020\u3055\u308c\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u4eba",
            "conceptId": "man"
          },
          {
            "index": 2,
            "rawWord": "\u3092\u3054",
            "conceptId": "g1_\u3092\u3054"
          },
          {
            "index": 3,
            "rawWord": "\u81ea\u8eab\u306e\u304b\u305f\u3061\u3068\u3057\u3066",
            "conceptId": "g1_\u81ea\u8eab\u306e\u304b\u305f\u3061\u3068\u3057\u3066"
          },
          {
            "index": 4,
            "rawWord": "\u5275\u9020\u3055\u308c\u305f",
            "conceptId": "g1_\u5275\u9020\u3055\u308c\u305f"
          },
          {
            "index": 5,
            "rawWord": "\u795e\u306e",
            "conceptId": "god"
          },
          {
            "index": 6,
            "rawWord": "\u304b\u305f\u3061\u3068\u3057\u3066",
            "conceptId": "g1_\u304b\u305f\u3061\u3068\u3057\u3066"
          },
          {
            "index": 7,
            "rawWord": "\u4eba",
            "conceptId": "man"
          },
          {
            "index": 8,
            "rawWord": "\u3092",
            "conceptId": "g1_\u3092"
          },
          {
            "index": 9,
            "rawWord": "\u5275\u9020\u3057",
            "conceptId": "g1_\u5275\u9020\u3057"
          },
          {
            "index": 10,
            "rawWord": "\u7537\u3068\u5973",
            "conceptId": "g1_\u7537\u3068\u5973"
          },
          {
            "index": 11,
            "rawWord": "\u306b",
            "conceptId": "g1_\u306b"
          },
          {
            "index": 12,
            "rawWord": "\u5f7c\u3089\u3092",
            "conceptId": "g1_\u5f7c\u3089\u3092"
          },
          {
            "index": 13,
            "rawWord": "\u5275\u9020\u3055\u308c\u305f",
            "conceptId": "g1_\u5275\u9020\u3055\u308c\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu cr\u00e9a l'homme \u00e0 son image, il le cr\u00e9a \u00e0 l'image de Dieu, il cr\u00e9a l'homme et la femme.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "cr\u00e9a",
            "conceptId": "created"
          },
          {
            "index": 2,
            "rawWord": "l'homme",
            "conceptId": "man"
          },
          {
            "index": 3,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 4,
            "rawWord": "son",
            "conceptId": "g1_son"
          },
          {
            "index": 5,
            "rawWord": "image,",
            "conceptId": "image"
          },
          {
            "index": 6,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 7,
            "rawWord": "le",
            "conceptId": "g1_le"
          },
          {
            "index": 8,
            "rawWord": "cr\u00e9a",
            "conceptId": "created"
          },
          {
            "index": 9,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 10,
            "rawWord": "l'image",
            "conceptId": "image"
          },
          {
            "index": 11,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 12,
            "rawWord": "Dieu,",
            "conceptId": "god"
          },
          {
            "index": 13,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 14,
            "rawWord": "cr\u00e9a",
            "conceptId": "created"
          },
          {
            "index": 15,
            "rawWord": "l'homme",
            "conceptId": "man"
          },
          {
            "index": 16,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 17,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 18,
            "rawWord": "femme.",
            "conceptId": "g1_femme"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-28",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 28,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E Deus os aben\u00e7oou, e Deus lhes disse: Frutificai e multiplicai-vos, e enchei a terra, e sujeitai-a; e dominai sobre os peixes do mar e sobre as aves dos c\u00e9us, e sobre todo o animal que se move sobre a terra.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "os",
            "conceptId": "g1_os"
          },
          {
            "index": 3,
            "rawWord": "aben\u00e7oou,",
            "conceptId": "blessed"
          },
          {
            "index": 4,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 5,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 6,
            "rawWord": "lhes",
            "conceptId": "g1_lhes"
          },
          {
            "index": 7,
            "rawWord": "disse:",
            "conceptId": "g1_disse"
          },
          {
            "index": 8,
            "rawWord": "Frutificai",
            "conceptId": "g1_frutificai"
          },
          {
            "index": 9,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 10,
            "rawWord": "multiplicai-vos,",
            "conceptId": "g1_multiplicai-vos"
          },
          {
            "index": 11,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 12,
            "rawWord": "enchei",
            "conceptId": "g1_enchei"
          },
          {
            "index": 13,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 14,
            "rawWord": "terra,",
            "conceptId": "earth"
          },
          {
            "index": 15,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 16,
            "rawWord": "sujeitai-a;",
            "conceptId": "g1_sujeitai-a"
          },
          {
            "index": 17,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 18,
            "rawWord": "dominai",
            "conceptId": "g1_dominai"
          },
          {
            "index": 19,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 20,
            "rawWord": "os",
            "conceptId": "g1_os"
          },
          {
            "index": 21,
            "rawWord": "peixes",
            "conceptId": "fish"
          },
          {
            "index": 22,
            "rawWord": "do",
            "conceptId": "g1_do"
          },
          {
            "index": 23,
            "rawWord": "mar",
            "conceptId": "g1_mar"
          },
          {
            "index": 24,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 25,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 26,
            "rawWord": "as",
            "conceptId": "g1_as"
          },
          {
            "index": 27,
            "rawWord": "aves",
            "conceptId": "birds"
          },
          {
            "index": 28,
            "rawWord": "dos",
            "conceptId": "g1_dos"
          },
          {
            "index": 29,
            "rawWord": "c\u00e9us,",
            "conceptId": "heavens"
          },
          {
            "index": 30,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 31,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 32,
            "rawWord": "todo",
            "conceptId": "g1_todo"
          },
          {
            "index": 33,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 34,
            "rawWord": "animal",
            "conceptId": "g1_animal"
          },
          {
            "index": 35,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 36,
            "rawWord": "se",
            "conceptId": "g1_se"
          },
          {
            "index": 37,
            "rawWord": "move",
            "conceptId": "g1_move"
          },
          {
            "index": 38,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 39,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 40,
            "rawWord": "terra.",
            "conceptId": "earth"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "God blessed them and said to them, \"Be fruitful and increase in number; fill the earth and subdue it. Rule over the fish in the sea and the birds in the sky and over every living creature that moves on the ground.\"",
        "tokens": [
          {
            "index": 0,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "blessed",
            "conceptId": "blessed"
          },
          {
            "index": 2,
            "rawWord": "them",
            "conceptId": "g1_them"
          },
          {
            "index": 3,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 4,
            "rawWord": "said",
            "conceptId": "g1_said"
          },
          {
            "index": 5,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 6,
            "rawWord": "them,",
            "conceptId": "g1_them"
          },
          {
            "index": 7,
            "rawWord": "\"Be",
            "conceptId": "g1_be"
          },
          {
            "index": 8,
            "rawWord": "fruitful",
            "conceptId": "g1_fruitful"
          },
          {
            "index": 9,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 10,
            "rawWord": "increase",
            "conceptId": "g1_increase"
          },
          {
            "index": 11,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 12,
            "rawWord": "number;",
            "conceptId": "g1_number"
          },
          {
            "index": 13,
            "rawWord": "fill",
            "conceptId": "g1_fill"
          },
          {
            "index": 14,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 15,
            "rawWord": "earth",
            "conceptId": "earth"
          },
          {
            "index": 16,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 17,
            "rawWord": "subdue",
            "conceptId": "g1_subdue"
          },
          {
            "index": 18,
            "rawWord": "it.",
            "conceptId": "g1_it"
          },
          {
            "index": 19,
            "rawWord": "Rule",
            "conceptId": "g1_rule"
          },
          {
            "index": 20,
            "rawWord": "over",
            "conceptId": "g1_over"
          },
          {
            "index": 21,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 22,
            "rawWord": "fish",
            "conceptId": "fish"
          },
          {
            "index": 23,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 24,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 25,
            "rawWord": "sea",
            "conceptId": "g1_sea"
          },
          {
            "index": 26,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 27,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 28,
            "rawWord": "birds",
            "conceptId": "birds"
          },
          {
            "index": 29,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 30,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 31,
            "rawWord": "sky",
            "conceptId": "heavens"
          },
          {
            "index": 32,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 33,
            "rawWord": "over",
            "conceptId": "g1_over"
          },
          {
            "index": 34,
            "rawWord": "every",
            "conceptId": "g1_every"
          },
          {
            "index": 35,
            "rawWord": "living",
            "conceptId": "g1_living"
          },
          {
            "index": 36,
            "rawWord": "creature",
            "conceptId": "g1_creature"
          },
          {
            "index": 37,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 38,
            "rawWord": "moves",
            "conceptId": "g1_moves"
          },
          {
            "index": 39,
            "rawWord": "on",
            "conceptId": "g1_on"
          },
          {
            "index": 40,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 41,
            "rawWord": "ground.\"",
            "conceptId": "g1_ground"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u5f7c\u3089\u3092\u795d\u798f\u3055\u308c\u305f\u3002\u795e\u306f\u5f7c\u3089\u306b\u4ef0\u305b\u3089\u308c\u305f\u3002\u300c\u751f\u3081\u3088\u3001\u5897\u3048\u3088\u3001\u5730\u306b\u6e80\u3061\u3088\u3002\u5730\u3092\u5f93\u3048\u3088\u3002\u6d77\u306e\u9b5a\u3001\u5929\u306e\u9ce5\u3001\u5730\u306e\u4e0a\u3092\u306f\u3046\u3059\u3079\u3066\u306e\u751f\u304d\u7269\u3092\u6cbb\u3081\u3088\u3002\u300d",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u5f7c\u3089\u3092",
            "conceptId": "g1_\u5f7c\u3089\u3092"
          },
          {
            "index": 2,
            "rawWord": "\u795d\u798f\u3055\u308c\u305f",
            "conceptId": "blessed"
          },
          {
            "index": 3,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 4,
            "rawWord": "\u5f7c\u3089\u306b",
            "conceptId": "g1_\u5f7c\u3089\u306b"
          },
          {
            "index": 5,
            "rawWord": "\u4ef0\u305b\u3089\u308c\u305f",
            "conceptId": "g1_\u4ef0\u305b\u3089\u308c\u305f"
          },
          {
            "index": 6,
            "rawWord": "\u300c",
            "conceptId": null
          },
          {
            "index": 7,
            "rawWord": "\u751f\u3081\u3088",
            "conceptId": "g1_\u751f\u3081\u3088"
          },
          {
            "index": 8,
            "rawWord": "\u5897\u3048\u3088",
            "conceptId": "g1_\u5897\u3048\u3088"
          },
          {
            "index": 9,
            "rawWord": "\u5730\u306b",
            "conceptId": "earth"
          },
          {
            "index": 10,
            "rawWord": "\u6e80\u3061\u3088",
            "conceptId": "g1_\u6e80\u3061\u3088"
          },
          {
            "index": 11,
            "rawWord": "\u5730\u3092",
            "conceptId": "earth"
          },
          {
            "index": 12,
            "rawWord": "\u5f93\u3048\u3088",
            "conceptId": "g1_\u5f93\u3048\u3088"
          },
          {
            "index": 13,
            "rawWord": "\u6d77\u306e",
            "conceptId": "fish"
          },
          {
            "index": 14,
            "rawWord": "\u9b5a",
            "conceptId": "fish"
          },
          {
            "index": 15,
            "rawWord": "\u5929\u306e",
            "conceptId": "heavens"
          },
          {
            "index": 16,
            "rawWord": "\u9ce5",
            "conceptId": "birds"
          },
          {
            "index": 17,
            "rawWord": "\u5730\u306e",
            "conceptId": "earth"
          },
          {
            "index": 18,
            "rawWord": "\u4e0a\u3092",
            "conceptId": "g1_\u4e0a\u3092"
          },
          {
            "index": 19,
            "rawWord": "\u306f\u3046\u3059\u3079\u3066\u306e",
            "conceptId": "g1_\u306f\u3046\u3059\u3079\u3066\u306e"
          },
          {
            "index": 20,
            "rawWord": "\u751f\u304d\u7269\u3092",
            "conceptId": "g1_\u751f\u304d\u7269\u3092"
          },
          {
            "index": 21,
            "rawWord": "\u6cbb\u3081\u3088",
            "conceptId": "g1_\u6cbb\u3081\u3088"
          },
          {
            "index": 22,
            "rawWord": "\u300d",
            "conceptId": null
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu les b\u00e9nit, et Dieu leur dit: Soyez f\u00e9conds, multipliez, remplissez la terre, et l'assujettissez; et dominez sur les poissons de la mer, sur les oiseaux du ciel, et sur tout animal qui se meut sur la terre.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 2,
            "rawWord": "b\u00e9nit,",
            "conceptId": "blessed"
          },
          {
            "index": 3,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 4,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 5,
            "rawWord": "leur",
            "conceptId": "g1_leur"
          },
          {
            "index": 6,
            "rawWord": "dit:",
            "conceptId": "g1_dit"
          },
          {
            "index": 7,
            "rawWord": "Soyez",
            "conceptId": "g1_soyez"
          },
          {
            "index": 8,
            "rawWord": "f\u00e9conds,",
            "conceptId": "g1_f\u00e9conds"
          },
          {
            "index": 9,
            "rawWord": "multipliez,",
            "conceptId": "g1_multipliez"
          },
          {
            "index": 10,
            "rawWord": "remplissez",
            "conceptId": "g1_remplissez"
          },
          {
            "index": 11,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 12,
            "rawWord": "terre,",
            "conceptId": "earth"
          },
          {
            "index": 13,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 14,
            "rawWord": "l'assujettissez;",
            "conceptId": "g1_assujettissez"
          },
          {
            "index": 15,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 16,
            "rawWord": "dominez",
            "conceptId": "g1_dominez"
          },
          {
            "index": 17,
            "rawWord": "sur",
            "conceptId": "g1_sur"
          },
          {
            "index": 18,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 19,
            "rawWord": "poissons",
            "conceptId": "fish"
          },
          {
            "index": 20,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 21,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 22,
            "rawWord": "mer,",
            "conceptId": "g1_mer"
          },
          {
            "index": 23,
            "rawWord": "sur",
            "conceptId": "g1_sur"
          },
          {
            "index": 24,
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 25,
            "rawWord": "oiseaux",
            "conceptId": "birds"
          },
          {
            "index": 26,
            "rawWord": "du",
            "conceptId": "g1_du"
          },
          {
            "index": 27,
            "rawWord": "ciel,",
            "conceptId": "g1_ciel"
          },
          {
            "index": 28,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 29,
            "rawWord": "sur",
            "conceptId": "g1_sur"
          },
          {
            "index": 30,
            "rawWord": "tout",
            "conceptId": "g1_tout"
          },
          {
            "index": 31,
            "rawWord": "animal",
            "conceptId": "g1_animal"
          },
          {
            "index": 32,
            "rawWord": "qui",
            "conceptId": "g1_qui"
          },
          {
            "index": 33,
            "rawWord": "se",
            "conceptId": "g1_se"
          },
          {
            "index": 34,
            "rawWord": "meut",
            "conceptId": "g1_meut"
          },
          {
            "index": 35,
            "rawWord": "sur",
            "conceptId": "g1_sur"
          },
          {
            "index": 36,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 37,
            "rawWord": "terre.",
            "conceptId": "earth"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-29",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 29,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E disse Deus: Eis que vos tenho dado toda a erva que d\u00ea semente, que est\u00e1 sobre a face de toda a terra; e toda a \u00e1rvore, em que h\u00e1 fruto que d\u00ea semente, ser-vos-\u00e1 para mantimento.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "disse",
            "conceptId": "g1_disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Eis",
            "conceptId": "g1_eis"
          },
          {
            "index": 4,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 5,
            "rawWord": "vos",
            "conceptId": "g1_vos"
          },
          {
            "index": 6,
            "rawWord": "tenho",
            "conceptId": "g1_tenho"
          },
          {
            "index": 7,
            "rawWord": "dado",
            "conceptId": "g1_dado"
          },
          {
            "index": 8,
            "rawWord": "toda",
            "conceptId": "g1_toda"
          },
          {
            "index": 9,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 10,
            "rawWord": "erva",
            "conceptId": "g1_erva"
          },
          {
            "index": 11,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 12,
            "rawWord": "d\u00ea",
            "conceptId": "g1_d\u00ea"
          },
          {
            "index": 13,
            "rawWord": "semente,",
            "conceptId": "g1_semente"
          },
          {
            "index": 14,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 15,
            "rawWord": "est\u00e1",
            "conceptId": "g1_est\u00e1"
          },
          {
            "index": 16,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 17,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 18,
            "rawWord": "face",
            "conceptId": "g1_face"
          },
          {
            "index": 19,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 20,
            "rawWord": "toda",
            "conceptId": "g1_toda"
          },
          {
            "index": 21,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 22,
            "rawWord": "terra;",
            "conceptId": "earth"
          },
          {
            "index": 23,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 24,
            "rawWord": "toda",
            "conceptId": "g1_toda"
          },
          {
            "index": 25,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 26,
            "rawWord": "\u00e1rvore,",
            "conceptId": "tree"
          },
          {
            "index": 27,
            "rawWord": "em",
            "conceptId": "g1_em"
          },
          {
            "index": 28,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 29,
            "rawWord": "h\u00e1",
            "conceptId": "g1_h\u00e1"
          },
          {
            "index": 30,
            "rawWord": "fruto",
            "conceptId": "g1_fruto"
          },
          {
            "index": 31,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 32,
            "rawWord": "d\u00ea",
            "conceptId": "g1_d\u00ea"
          },
          {
            "index": 33,
            "rawWord": "semente,",
            "conceptId": "g1_semente"
          },
          {
            "index": 34,
            "rawWord": "ser-vos-\u00e1",
            "conceptId": "g1_ser-vos-\u00e1"
          },
          {
            "index": 35,
            "rawWord": "para",
            "conceptId": "g1_para"
          },
          {
            "index": 36,
            "rawWord": "mantimento.",
            "conceptId": "g1_mantimento"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "Then God said, \"I give you every seed-bearing plant on the face of the whole earth and every tree that has fruit with seed in it. They will be yours for food.\"",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Then",
            "conceptId": "g1_then"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,",
            "conceptId": "g1_said"
          },
          {
            "index": 3,
            "rawWord": "\"I",
            "conceptId": "g1_i"
          },
          {
            "index": 4,
            "rawWord": "give",
            "conceptId": "g1_give"
          },
          {
            "index": 5,
            "rawWord": "you",
            "conceptId": "g1_you"
          },
          {
            "index": 6,
            "rawWord": "every",
            "conceptId": "g1_every"
          },
          {
            "index": 7,
            "rawWord": "seed-bearing",
            "conceptId": "g1_seed-bearing"
          },
          {
            "index": 8,
            "rawWord": "plant",
            "conceptId": "g1_plant"
          },
          {
            "index": 9,
            "rawWord": "on",
            "conceptId": "g1_on"
          },
          {
            "index": 10,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 11,
            "rawWord": "face",
            "conceptId": "g1_face"
          },
          {
            "index": 12,
            "rawWord": "of",
            "conceptId": "g1_of"
          },
          {
            "index": 13,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 14,
            "rawWord": "whole",
            "conceptId": "g1_whole"
          },
          {
            "index": 15,
            "rawWord": "earth",
            "conceptId": "earth"
          },
          {
            "index": 16,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 17,
            "rawWord": "every",
            "conceptId": "g1_every"
          },
          {
            "index": 18,
            "rawWord": "tree",
            "conceptId": "tree"
          },
          {
            "index": 19,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 20,
            "rawWord": "has",
            "conceptId": "g1_has"
          },
          {
            "index": 21,
            "rawWord": "fruit",
            "conceptId": "g1_fruit"
          },
          {
            "index": 22,
            "rawWord": "with",
            "conceptId": "g1_with"
          },
          {
            "index": 23,
            "rawWord": "seed",
            "conceptId": "g1_seed"
          },
          {
            "index": 24,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 25,
            "rawWord": "it.",
            "conceptId": "g1_it"
          },
          {
            "index": 26,
            "rawWord": "They",
            "conceptId": "g1_they"
          },
          {
            "index": 27,
            "rawWord": "will",
            "conceptId": "g1_will"
          },
          {
            "index": 28,
            "rawWord": "be",
            "conceptId": "g1_be"
          },
          {
            "index": 29,
            "rawWord": "yours",
            "conceptId": "g1_yours"
          },
          {
            "index": 30,
            "rawWord": "for",
            "conceptId": "g1_for"
          },
          {
            "index": 31,
            "rawWord": "food.\"",
            "conceptId": "food"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u4ef0\u305b\u3089\u308c\u305f\u3002\u300c\u898b\u3088\u3001\u5168\u5730\u306e\u4e0a\u306b\u3042\u308b\u7a2e\u3092\u751f\u3058\u308b\u3059\u3079\u3066\u306e\u8349\u3068\u3001\u7a2e\u306e\u3042\u308b\u5b9f\u3092\u7d50\u3076\u3059\u3079\u3066\u306e\u6728\u3092\u3001\u3042\u306a\u305f\u65b9\u306b\u4e0e\u3048\u308b\u3002\u305d\u308c\u304c\u3042\u306a\u305f\u65b9\u306e\u98df\u7269\u3068\u306a\u308b\u3002\u300d",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u4ef0\u305b\u3089\u308c\u305f",
            "conceptId": "g1_\u4ef0\u305b\u3089\u308c\u305f"
          },
          {
            "index": 2,
            "rawWord": "\u300c",
            "conceptId": null
          },
          {
            "index": 3,
            "rawWord": "\u898b\u3088",
            "conceptId": "g1_\u898b\u3088"
          },
          {
            "index": 4,
            "rawWord": "\u5168\u5730\u306e",
            "conceptId": "g1_\u5168\u5730\u306e"
          },
          {
            "index": 5,
            "rawWord": "\u4e0a\u306b",
            "conceptId": "g1_\u4e0a\u306b"
          },
          {
            "index": 6,
            "rawWord": "\u3042\u308b",
            "conceptId": "g1_\u3042\u308b"
          },
          {
            "index": 7,
            "rawWord": "\u7a2e\u3092",
            "conceptId": "g1_\u7a2e\u3092"
          },
          {
            "index": 8,
            "rawWord": "\u751f\u3058\u308b",
            "conceptId": "g1_\u751f\u3058\u308b"
          },
          {
            "index": 9,
            "rawWord": "\u3059\u3079\u3066",
            "conceptId": "g1_\u3059\u3079\u3066"
          },
          {
            "index": 10,
            "rawWord": "\u306e",
            "conceptId": "g1_\u306e"
          },
          {
            "index": 11,
            "rawWord": "\u8349",
            "conceptId": "vegetation"
          },
          {
            "index": 12,
            "rawWord": "\u3068",
            "conceptId": "g1_\u3068"
          },
          {
            "index": 13,
            "rawWord": "\u7a2e\u306e\u3042\u308b",
            "conceptId": "g1_\u7a2e\u306e\u3042\u308b"
          },
          {
            "index": 14,
            "rawWord": "\u5b9f\u3092\u7d50\u3076",
            "conceptId": "g1_\u5b9f\u3092\u7d50\u3076"
          },
          {
            "index": 15,
            "rawWord": "\u3059\u3079\u3066",
            "conceptId": "g1_\u3059\u3079\u3066"
          },
          {
            "index": 16,
            "rawWord": "\u306e",
            "conceptId": "g1_\u306e"
          },
          {
            "index": 17,
            "rawWord": "\u6728\u3092",
            "conceptId": "tree"
          },
          {
            "index": 18,
            "rawWord": "\u3042\u306a\u305f",
            "conceptId": "g1_\u3042\u306a\u305f"
          },
          {
            "index": 19,
            "rawWord": "\u65b9\u306b",
            "conceptId": "g1_\u65b9\u306b"
          },
          {
            "index": 20,
            "rawWord": "\u4e0e\u3048\u308b",
            "conceptId": "g1_\u4e0e\u3048\u308b"
          },
          {
            "index": 21,
            "rawWord": "\u305d\u308c\u304c\u3042\u306a\u305f",
            "conceptId": "g1_\u305d\u308c\u304c\u3042\u306a\u305f"
          },
          {
            "index": 22,
            "rawWord": "\u65b9",
            "conceptId": "g1_\u65b9"
          },
          {
            "index": 23,
            "rawWord": "\u306e",
            "conceptId": "g1_\u306e"
          },
          {
            "index": 24,
            "rawWord": "\u98df\u7269",
            "conceptId": "food"
          },
          {
            "index": 25,
            "rawWord": "\u3068\u306a\u308b\u3002",
            "conceptId": "g1_\u3068\u306a\u308b"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Et Dieu dit: Voici, je vous donne toute herbe portant de la semence et qui est \u00e0 la surface de toute la terre, et tout arbre ayant en lui du fruit d'arbre et portant de la semence: ce sera votre nourriture.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Et",
            "conceptId": "g1_et"
          },
          {
            "index": 1,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "dit:",
            "conceptId": "g1_dit"
          },
          {
            "index": 3,
            "rawWord": "Voici,",
            "conceptId": "g1_voici"
          },
          {
            "index": 4,
            "rawWord": "je",
            "conceptId": "g1_je"
          },
          {
            "index": 5,
            "rawWord": "vous",
            "conceptId": "g1_vous"
          },
          {
            "index": 6,
            "rawWord": "donne",
            "conceptId": "g1_donne"
          },
          {
            "index": 7,
            "rawWord": "toute",
            "conceptId": "g1_toute"
          },
          {
            "index": 8,
            "rawWord": "herbe",
            "conceptId": "g1_herbe"
          },
          {
            "index": 9,
            "rawWord": "portant",
            "conceptId": "g1_portant"
          },
          {
            "index": 10,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 11,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 12,
            "rawWord": "semence",
            "conceptId": "g1_semence"
          },
          {
            "index": 13,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 14,
            "rawWord": "qui",
            "conceptId": "g1_qui"
          },
          {
            "index": 15,
            "rawWord": "est",
            "conceptId": "g1_est"
          },
          {
            "index": 16,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 17,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 18,
            "rawWord": "surface",
            "conceptId": "g1_surface"
          },
          {
            "index": 19,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 20,
            "rawWord": "toute",
            "conceptId": "g1_toute"
          },
          {
            "index": 21,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 22,
            "rawWord": "terre,",
            "conceptId": "earth"
          },
          {
            "index": 23,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 24,
            "rawWord": "tout",
            "conceptId": "g1_tout"
          },
          {
            "index": 25,
            "rawWord": "arbre",
            "conceptId": "tree"
          },
          {
            "index": 26,
            "rawWord": "ayant",
            "conceptId": "g1_ayant"
          },
          {
            "index": 27,
            "rawWord": "en",
            "conceptId": "g1_en"
          },
          {
            "index": 28,
            "rawWord": "lui",
            "conceptId": "g1_lui"
          },
          {
            "index": 29,
            "rawWord": "du",
            "conceptId": "g1_du"
          },
          {
            "index": 30,
            "rawWord": "fruit",
            "conceptId": "g1_fruit"
          },
          {
            "index": 31,
            "rawWord": "d'arbre",
            "conceptId": "tree"
          },
          {
            "index": 32,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 33,
            "rawWord": "portant",
            "conceptId": "g1_portant"
          },
          {
            "index": 34,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 35,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 36,
            "rawWord": "semence:",
            "conceptId": "g1_semence"
          },
          {
            "index": 37,
            "rawWord": "ce",
            "conceptId": "g1_ce"
          },
          {
            "index": 38,
            "rawWord": "sera",
            "conceptId": "g1_sera"
          },
          {
            "index": 39,
            "rawWord": "votre",
            "conceptId": "g1_votre"
          },
          {
            "index": 40,
            "rawWord": "nourriture.",
            "conceptId": "food"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-30",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 30,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E a todo o animal da terra, e a toda a ave dos c\u00e9us, e a todo o r\u00e9ptil sobre a terra, em que h\u00e1 alma vivente, toda a erva verde ser\u00e1 para mantimento; e assim foi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 2,
            "rawWord": "todo",
            "conceptId": "g1_todo"
          },
          {
            "index": 3,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 4,
            "rawWord": "animal",
            "conceptId": "g1_animal"
          },
          {
            "index": 5,
            "rawWord": "da",
            "conceptId": "g1_da"
          },
          {
            "index": 6,
            "rawWord": "terra,",
            "conceptId": "earth"
          },
          {
            "index": 7,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 8,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 9,
            "rawWord": "toda",
            "conceptId": "g1_toda"
          },
          {
            "index": 10,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 11,
            "rawWord": "ave",
            "conceptId": "g1_ave"
          },
          {
            "index": 12,
            "rawWord": "dos",
            "conceptId": "g1_dos"
          },
          {
            "index": 13,
            "rawWord": "c\u00e9us,",
            "conceptId": "heavens"
          },
          {
            "index": 14,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 15,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 16,
            "rawWord": "todo",
            "conceptId": "g1_todo"
          },
          {
            "index": 17,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 18,
            "rawWord": "r\u00e9ptil",
            "conceptId": "g1_r\u00e9ptil"
          },
          {
            "index": 19,
            "rawWord": "sobre",
            "conceptId": "g1_sobre"
          },
          {
            "index": 20,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 21,
            "rawWord": "terra,",
            "conceptId": "earth"
          },
          {
            "index": 22,
            "rawWord": "em",
            "conceptId": "g1_em"
          },
          {
            "index": 23,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 24,
            "rawWord": "h\u00e1",
            "conceptId": "g1_h\u00e1"
          },
          {
            "index": 25,
            "rawWord": "alma",
            "conceptId": "g1_alma"
          },
          {
            "index": 26,
            "rawWord": "vivente,",
            "conceptId": "g1_vivente"
          },
          {
            "index": 27,
            "rawWord": "toda",
            "conceptId": "g1_toda"
          },
          {
            "index": 28,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 29,
            "rawWord": "erva",
            "conceptId": "g1_erva"
          },
          {
            "index": 30,
            "rawWord": "verde",
            "conceptId": "g1_verde"
          },
          {
            "index": 31,
            "rawWord": "ser\u00e1",
            "conceptId": "g1_ser\u00e1"
          },
          {
            "index": 32,
            "rawWord": "para",
            "conceptId": "g1_para"
          },
          {
            "index": 33,
            "rawWord": "mantimento;",
            "conceptId": "g1_mantimento"
          },
          {
            "index": 34,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 35,
            "rawWord": "assim",
            "conceptId": "g1_assim"
          },
          {
            "index": 36,
            "rawWord": "foi.",
            "conceptId": "g1_foi"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "\"And to all the beasts of the earth and all the birds in the sky and all the creatures that move along the ground\u2014everything that has the breath of life in it\u2014I give every green plant for food.\" And it was so.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\"And",
            "conceptId": "g1_and"
          },
          {
            "index": 1,
            "rawWord": "to",
            "conceptId": "g1_to"
          },
          {
            "index": 2,
            "rawWord": "all",
            "conceptId": "g1_all"
          },
          {
            "index": 3,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 4,
            "rawWord": "beasts",
            "conceptId": "animals"
          },
          {
            "index": 5,
            "rawWord": "of",
            "conceptId": "g1_of"
          },
          {
            "index": 6,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 7,
            "rawWord": "earth",
            "conceptId": "earth"
          },
          {
            "index": 8,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 9,
            "rawWord": "all",
            "conceptId": "g1_all"
          },
          {
            "index": 10,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 11,
            "rawWord": "birds",
            "conceptId": "birds"
          },
          {
            "index": 12,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 13,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 14,
            "rawWord": "sky",
            "conceptId": "heavens"
          },
          {
            "index": 15,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 16,
            "rawWord": "all",
            "conceptId": "g1_all"
          },
          {
            "index": 17,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 18,
            "rawWord": "creatures",
            "conceptId": "g1_creatures"
          },
          {
            "index": 19,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 20,
            "rawWord": "move",
            "conceptId": "g1_move"
          },
          {
            "index": 21,
            "rawWord": "along",
            "conceptId": "g1_along"
          },
          {
            "index": 22,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 23,
            "rawWord": "ground\u2014everything",
            "conceptId": "g1_groundeverything"
          },
          {
            "index": 24,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 25,
            "rawWord": "has",
            "conceptId": "g1_has"
          },
          {
            "index": 26,
            "rawWord": "the",
            "conceptId": "g1_the"
          },
          {
            "index": 27,
            "rawWord": "breath",
            "conceptId": "g1_breath"
          },
          {
            "index": 28,
            "rawWord": "of",
            "conceptId": "g1_of"
          },
          {
            "index": 29,
            "rawWord": "life",
            "conceptId": "g1_life"
          },
          {
            "index": 30,
            "rawWord": "in",
            "conceptId": "g1_in"
          },
          {
            "index": 31,
            "rawWord": "it\u2014I",
            "conceptId": "g1_iti"
          },
          {
            "index": 32,
            "rawWord": "give",
            "conceptId": "g1_give"
          },
          {
            "index": 33,
            "rawWord": "every",
            "conceptId": "g1_every"
          },
          {
            "index": 34,
            "rawWord": "green",
            "conceptId": "g1_green"
          },
          {
            "index": 35,
            "rawWord": "plant",
            "conceptId": "g1_plant"
          },
          {
            "index": 36,
            "rawWord": "for",
            "conceptId": "g1_for"
          },
          {
            "index": 37,
            "rawWord": "food.\"",
            "conceptId": "food"
          },
          {
            "index": 38,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 39,
            "rawWord": "it",
            "conceptId": "g1_it"
          },
          {
            "index": 40,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 41,
            "rawWord": "so.",
            "conceptId": "g1_so"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u300c\u307e\u305f\u3001\u5730\u306e\u3059\u3079\u3066\u306e\u7363\u3001\u5929\u306e\u3059\u3079\u3066\u306e\u9ce5\u3001\u5730\u306e\u4e0a\u3092\u306f\u3046\u3059\u3079\u3066\u306e\u751f\u304d\u7269\u3001\u3059\u306a\u308f\u3061\u3044\u306e\u3061\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u3082\u306e\u306b\u3001\u3059\u3079\u3066\u306e\u7dd1\u306e\u8349\u3092\u98df\u7269\u3068\u3057\u3066\u4e0e\u3048\u308b\u3002\u300d\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u300c",
            "conceptId": null
          },
          {
            "index": 1,
            "rawWord": "\u307e\u305f",
            "conceptId": "g1_\u307e\u305f"
          },
          {
            "index": 2,
            "rawWord": "\u5730\u306e",
            "conceptId": "earth"
          },
          {
            "index": 3,
            "rawWord": "\u3059\u3079\u3066",
            "conceptId": "g1_\u3059\u3079\u3066"
          },
          {
            "index": 4,
            "rawWord": "\u306e",
            "conceptId": "g1_\u306e"
          },
          {
            "index": 5,
            "rawWord": "\u7363",
            "conceptId": "animals"
          },
          {
            "index": 6,
            "rawWord": "\u5929\u306e",
            "conceptId": "heavens"
          },
          {
            "index": 7,
            "rawWord": "\u3059\u3079\u3066",
            "conceptId": "g1_\u3059\u3079\u3066"
          },
          {
            "index": 8,
            "rawWord": "\u306e",
            "conceptId": "g1_\u306e"
          },
          {
            "index": 9,
            "rawWord": "\u9ce5",
            "conceptId": "birds"
          },
          {
            "index": 10,
            "rawWord": "\u5730\u306e",
            "conceptId": "earth"
          },
          {
            "index": 11,
            "rawWord": "\u4e0a\u3092",
            "conceptId": "g1_\u4e0a\u3092"
          },
          {
            "index": 12,
            "rawWord": "\u306f\u3046\u3059\u3079\u3066\u306e",
            "conceptId": "g1_\u306f\u3046\u3059\u3079\u3066\u306e"
          },
          {
            "index": 13,
            "rawWord": "\u751f\u304d\u7269",
            "conceptId": "animals"
          },
          {
            "index": 14,
            "rawWord": "\u3059\u306a\u308f\u3061\u3044\u306e\u3061\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u3082\u306e\u306b",
            "conceptId": "g1_\u3059\u306a\u308f\u3061\u3044\u306e\u3061\u306e\u3042\u308b\u3059\u3079\u3066\u306e\u3082\u306e\u306b"
          },
          {
            "index": 15,
            "rawWord": "\u3059\u3079\u3066",
            "conceptId": "g1_\u3059\u3079\u3066"
          },
          {
            "index": 16,
            "rawWord": "\u306e",
            "conceptId": "g1_\u306e"
          },
          {
            "index": 17,
            "rawWord": "\u7dd1\u306e",
            "conceptId": "g1_\u7dd1\u306e"
          },
          {
            "index": 18,
            "rawWord": "\u8349",
            "conceptId": "vegetation"
          },
          {
            "index": 19,
            "rawWord": "\u3092",
            "conceptId": "g1_\u3092"
          },
          {
            "index": 20,
            "rawWord": "\u98df\u7269",
            "conceptId": "food"
          },
          {
            "index": 21,
            "rawWord": "\u3068\u3057\u3066",
            "conceptId": "g1_\u3068\u3057\u3066"
          },
          {
            "index": 22,
            "rawWord": "\u4e0e\u3048\u308b",
            "conceptId": "g1_\u4e0e\u3048\u308b"
          },
          {
            "index": 23,
            "rawWord": "\u300d",
            "conceptId": null
          },
          {
            "index": 24,
            "rawWord": "\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f",
            "conceptId": "g1_\u305d\u306e\u3088\u3046\u306b\u306a\u3063\u305f"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Et \u00e0 tout animal de la terre, \u00e0 tout oiseau du ciel, et \u00e0 tout ce qui se meut sur la terre, ayant en soi un souffle de vie, je donne toute herbe verte pour nourriture. Et cela fut ainsi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Et",
            "conceptId": "g1_et"
          },
          {
            "index": 1,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 2,
            "rawWord": "tout",
            "conceptId": "g1_tout"
          },
          {
            "index": 3,
            "rawWord": "animal",
            "conceptId": "g1_animal"
          },
          {
            "index": 4,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 5,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 6,
            "rawWord": "terre,",
            "conceptId": "earth"
          },
          {
            "index": 7,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 8,
            "rawWord": "tout",
            "conceptId": "g1_tout"
          },
          {
            "index": 9,
            "rawWord": "oiseau",
            "conceptId": "g1_oiseau"
          },
          {
            "index": 10,
            "rawWord": "du",
            "conceptId": "g1_du"
          },
          {
            "index": 11,
            "rawWord": "ciel,",
            "conceptId": "g1_ciel"
          },
          {
            "index": 12,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 13,
            "rawWord": "\u00e0",
            "conceptId": "g1_\u00e0"
          },
          {
            "index": 14,
            "rawWord": "tout",
            "conceptId": "g1_tout"
          },
          {
            "index": 15,
            "rawWord": "ce",
            "conceptId": "g1_ce"
          },
          {
            "index": 16,
            "rawWord": "qui",
            "conceptId": "g1_qui"
          },
          {
            "index": 17,
            "rawWord": "se",
            "conceptId": "g1_se"
          },
          {
            "index": 18,
            "rawWord": "meut",
            "conceptId": "g1_meut"
          },
          {
            "index": 19,
            "rawWord": "sur",
            "conceptId": "g1_sur"
          },
          {
            "index": 20,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 21,
            "rawWord": "terre,",
            "conceptId": "earth"
          },
          {
            "index": 22,
            "rawWord": "ayant",
            "conceptId": "g1_ayant"
          },
          {
            "index": 23,
            "rawWord": "en",
            "conceptId": "g1_en"
          },
          {
            "index": 24,
            "rawWord": "soi",
            "conceptId": "g1_soi"
          },
          {
            "index": 25,
            "rawWord": "un",
            "conceptId": "g1_un"
          },
          {
            "index": 26,
            "rawWord": "souffle",
            "conceptId": "g1_souffle"
          },
          {
            "index": 27,
            "rawWord": "de",
            "conceptId": "g1_de"
          },
          {
            "index": 28,
            "rawWord": "vie,",
            "conceptId": "g1_vie"
          },
          {
            "index": 29,
            "rawWord": "je",
            "conceptId": "g1_je"
          },
          {
            "index": 30,
            "rawWord": "donne",
            "conceptId": "g1_donne"
          },
          {
            "index": 31,
            "rawWord": "toute",
            "conceptId": "g1_toute"
          },
          {
            "index": 32,
            "rawWord": "herbe",
            "conceptId": "g1_herbe"
          },
          {
            "index": 33,
            "rawWord": "verte",
            "conceptId": "g1_verte"
          },
          {
            "index": 34,
            "rawWord": "pour",
            "conceptId": "g1_pour"
          },
          {
            "index": 35,
            "rawWord": "nourriture.",
            "conceptId": "food"
          },
          {
            "index": 36,
            "rawWord": "Et",
            "conceptId": "g1_et"
          },
          {
            "index": 37,
            "rawWord": "cela",
            "conceptId": "g1_cela"
          },
          {
            "index": 38,
            "rawWord": "fut",
            "conceptId": "g1_fut"
          },
          {
            "index": 39,
            "rawWord": "ainsi.",
            "conceptId": "g1_ainsi"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-31",
    "passageId": "gen-1-1-31",
    "chapter": 1,
    "verseNumber": 31,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "E viu Deus tudo quanto tinha feito, e eis que era muito bom; e foi a tarde e a manh\u00e3, o dia sexto.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E",
            "conceptId": "g1_e"
          },
          {
            "index": 1,
            "rawWord": "viu",
            "conceptId": "g1_viu"
          },
          {
            "index": 2,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "tudo",
            "conceptId": "g1_tudo"
          },
          {
            "index": 4,
            "rawWord": "quanto",
            "conceptId": "g1_quanto"
          },
          {
            "index": 5,
            "rawWord": "tinha",
            "conceptId": "g1_tinha"
          },
          {
            "index": 6,
            "rawWord": "feito,",
            "conceptId": "g1_feito"
          },
          {
            "index": 7,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 8,
            "rawWord": "eis",
            "conceptId": "g1_eis"
          },
          {
            "index": 9,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 10,
            "rawWord": "era",
            "conceptId": "g1_era"
          },
          {
            "index": 11,
            "rawWord": "muito",
            "conceptId": "g1_muito"
          },
          {
            "index": 12,
            "rawWord": "bom;",
            "conceptId": "good"
          },
          {
            "index": 13,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 14,
            "rawWord": "foi",
            "conceptId": "g1_foi"
          },
          {
            "index": 15,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 16,
            "rawWord": "tarde",
            "conceptId": "evening"
          },
          {
            "index": 17,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 18,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 19,
            "rawWord": "manh\u00e3,",
            "conceptId": "morning"
          },
          {
            "index": 20,
            "rawWord": "o",
            "conceptId": "g1_o"
          },
          {
            "index": 21,
            "rawWord": "dia",
            "conceptId": "day"
          },
          {
            "index": 22,
            "rawWord": "sexto.",
            "conceptId": "g1_sexto"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "God saw all that he had made, and it was very good. And there was evening, and there was morning\u2014the sixth day.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "saw",
            "conceptId": "g1_saw"
          },
          {
            "index": 2,
            "rawWord": "all",
            "conceptId": "g1_all"
          },
          {
            "index": 3,
            "rawWord": "that",
            "conceptId": "g1_that"
          },
          {
            "index": 4,
            "rawWord": "he",
            "conceptId": "g1_he"
          },
          {
            "index": 5,
            "rawWord": "had",
            "conceptId": "g1_had"
          },
          {
            "index": 6,
            "rawWord": "made,",
            "conceptId": "g1_made"
          },
          {
            "index": 7,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 8,
            "rawWord": "it",
            "conceptId": "g1_it"
          },
          {
            "index": 9,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 10,
            "rawWord": "very",
            "conceptId": "g1_very"
          },
          {
            "index": 11,
            "rawWord": "good.",
            "conceptId": "good"
          },
          {
            "index": 12,
            "rawWord": "And",
            "conceptId": "g1_and"
          },
          {
            "index": 13,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 14,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 15,
            "rawWord": "evening,",
            "conceptId": "evening"
          },
          {
            "index": 16,
            "rawWord": "and",
            "conceptId": "g1_and"
          },
          {
            "index": 17,
            "rawWord": "there",
            "conceptId": "g1_there"
          },
          {
            "index": 18,
            "rawWord": "was",
            "conceptId": "g1_was"
          },
          {
            "index": 19,
            "rawWord": "morning\u2014the",
            "conceptId": "g1_morningthe"
          },
          {
            "index": 20,
            "rawWord": "sixth",
            "conceptId": "g1_sixth"
          },
          {
            "index": 21,
            "rawWord": "day.",
            "conceptId": "day"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "\u65b0\u6539\u8a33",
        "fullText": "\u795e\u306f\u9020\u3089\u308c\u305f\u3059\u3079\u3066\u306e\u3082\u306e\u3092\u898b\u3089\u308c\u305f\u3002\u898b\u3088\u3001\u305d\u308c\u306f\u975e\u5e38\u306b\u826f\u304b\u3063\u305f\u3002\u5915\u304c\u3042\u308a\u3001\u671d\u304c\u3042\u3063\u305f\u3002\u7b2c\u516d\u65e5\u3002",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\u795e\u306f",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "\u9020\u3089\u308c\u305f",
            "conceptId": "g1_\u9020\u3089\u308c\u305f"
          },
          {
            "index": 2,
            "rawWord": "\u3059\u3079\u3066",
            "conceptId": "g1_\u3059\u3079\u3066"
          },
          {
            "index": 3,
            "rawWord": "\u306e\u3082\u306e\u3092",
            "conceptId": "g1_\u306e\u3082\u306e\u3092"
          },
          {
            "index": 4,
            "rawWord": "\u898b\u3089\u308c\u305f",
            "conceptId": "g1_\u898b\u3089\u308c\u305f"
          },
          {
            "index": 5,
            "rawWord": "\u898b\u3088",
            "conceptId": "g1_\u898b\u3088"
          },
          {
            "index": 6,
            "rawWord": "\u305d\u308c\u306f",
            "conceptId": "g1_\u305d\u308c\u306f"
          },
          {
            "index": 7,
            "rawWord": "\u975e\u5e38\u306b",
            "conceptId": "g1_\u975e\u5e38\u306b"
          },
          {
            "index": 8,
            "rawWord": "\u826f\u304b\u3063\u305f",
            "conceptId": "g1_\u826f\u304b\u3063\u305f"
          },
          {
            "index": 9,
            "rawWord": "\u5915\u304c\u3042\u308a",
            "conceptId": "evening"
          },
          {
            "index": 10,
            "rawWord": "\u671d\u304c\u3042\u3063\u305f",
            "conceptId": "morning"
          },
          {
            "index": 11,
            "rawWord": "\u7b2c\u516d\u65e5",
            "conceptId": "day"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu vit tout ce qu'il avait fait et voici, cela \u00e9tait tr\u00e8s bon. Ainsi, il y eut un soir, et il y eut un matin: ce fut le sixi\u00e8me jour.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "vit",
            "conceptId": "g1_vit"
          },
          {
            "index": 2,
            "rawWord": "tout",
            "conceptId": "g1_tout"
          },
          {
            "index": 3,
            "rawWord": "ce",
            "conceptId": "g1_ce"
          },
          {
            "index": 4,
            "rawWord": "qu'il",
            "conceptId": "g1_qu'il"
          },
          {
            "index": 5,
            "rawWord": "avait",
            "conceptId": "g1_avait"
          },
          {
            "index": 6,
            "rawWord": "fait",
            "conceptId": "g1_fait"
          },
          {
            "index": 7,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 8,
            "rawWord": "voici,",
            "conceptId": "g1_voici"
          },
          {
            "index": 9,
            "rawWord": "cela",
            "conceptId": "g1_cela"
          },
          {
            "index": 10,
            "rawWord": "\u00e9tait",
            "conceptId": "g1_\u00e9tait"
          },
          {
            "index": 11,
            "rawWord": "tr\u00e8s",
            "conceptId": "g1_tr\u00e8s"
          },
          {
            "index": 12,
            "rawWord": "bon.",
            "conceptId": "good"
          },
          {
            "index": 13,
            "rawWord": "Ainsi,",
            "conceptId": "g1_ainsi"
          },
          {
            "index": 14,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 15,
            "rawWord": "y",
            "conceptId": "g1_y"
          },
          {
            "index": 16,
            "rawWord": "eut",
            "conceptId": "g1_eut"
          },
          {
            "index": 17,
            "rawWord": "un",
            "conceptId": "g1_un"
          },
          {
            "index": 18,
            "rawWord": "soir,",
            "conceptId": "evening"
          },
          {
            "index": 19,
            "rawWord": "et",
            "conceptId": "g1_et"
          },
          {
            "index": 20,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 21,
            "rawWord": "y",
            "conceptId": "g1_y"
          },
          {
            "index": 22,
            "rawWord": "eut",
            "conceptId": "g1_eut"
          },
          {
            "index": 23,
            "rawWord": "un",
            "conceptId": "g1_un"
          },
          {
            "index": 24,
            "rawWord": "matin:",
            "conceptId": "morning"
          },
          {
            "index": 25,
            "rawWord": "ce",
            "conceptId": "g1_ce"
          },
          {
            "index": 26,
            "rawWord": "fut",
            "conceptId": "g1_fut"
          },
          {
            "index": 27,
            "rawWord": "le",
            "conceptId": "g1_le"
          },
          {
            "index": 28,
            "rawWord": "sixi\u00e8me",
            "conceptId": "g1_sixi\u00e8me"
          },
          {
            "index": 29,
            "rawWord": "jour.",
            "conceptId": "day"
          }
        ]
      }
    }
  }
];
