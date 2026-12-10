import { Passage, Concept, Verse } from '../models/bible.model';

export const PASSAGES: Passage[] = [
  {
    "id": "gen-1-1-31",
    "reference": "Gênesis 1:1–31",
    "title": "A Criação do Mundo",
    "description": "Narrativa da criação — vocabulário essencial de origem, luz, tempo e contraste.",
    "totalVerses": 5
  },
  {
    "id": "ps-23-1-4",
    "reference": "Salmos 23:1–4",
    "title": "O Senhor é o Meu Pastor",
    "description": "Poesia devocional — imagens de pastoreio, descanso, restauração e proteção.",
    "totalVerses": 4
  },
  {
    "id": "jn-1-1-5",
    "reference": "João 1:1–5",
    "title": "O Verbo Encarnado",
    "description": "Prólogo teológico — o Verbo eterno, a vida e a luz que vence as trevas.",
    "totalVerses": 5
  },
  {
    "id": "jn-3-16-17",
    "reference": "João 3:16–17",
    "title": "O Amor de Deus",
    "description": "Declaração central do evangelho — amor sacrificial, salvação e vida eterna.",
    "totalVerses": 2
  },
  {
    "id": "1cor-13-4-7",
    "reference": "1 Coríntios 13:4–7",
    "title": "A Excelência do Amor",
    "description": "Hino ao amor — paciência, bondade e virtudes relacionais transformadoras.",
    "totalVerses": 4
  },
  {
    "id": "phil-4-6-8",
    "reference": "Filipenses 4:6–8",
    "title": "A Paz de Deus",
    "description": "Exortação prática — oração, gratidão, paz guardiã e pensamentos elevados.",
    "totalVerses": 3
  }
];

export const CONCEPTS: Record<string, Concept> = {
  "beginning": {
    "id": "beginning",
    "rootNote": "Heb: בְּרֵאשִׁית (Bereshit) - 'no princípio', derivado de rosh (cabeça/início). Grk: ἐν ἀρχῇ (en archē).",
    "linguisticNote": "初めに (hajime ni) = Substantivo 初め (início) + Partícula に (em/no).",
    "translations": {
      "pt": {
        "word": "princípio",
        "ipa": "/pɾĩ.ˈsi.pju/",
        "partOfSpeech": "Substantivo Masculino",
        "meaning": "Origem primordial de todas as coisas."
      },
      "en": {
        "word": "beginning",
        "ipa": "/bɪˈɡɪn.ɪŋ/",
        "partOfSpeech": "Noun",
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
        "meaning": "Origine première du cosmos."
      }
    }
  },
  "god": {
    "id": "god",
    "rootNote": "Heb: אֱלֹהִים (Elohim) - Deus em majestade (plural de pluralidade majestática). Grk: Θεός (Theos).",
    "linguisticNote": "神 (Kami) = Ideograma supremo para a Divindade Criadora.",
    "translations": {
      "pt": {
        "word": "Deus",
        "ipa": "/ˈdewʃ/",
        "partOfSpeech": "Substantivo Próprio",
        "meaning": "O Ser Supremo, Criador e Sustentador."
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
        "meaning": "L'Être Suprême et Créateur."
      }
    }
  },
  "created": {
    "id": "created",
    "rootNote": "Heb: בָּרָא (bara) - criar do nada (ex nihilo), ato exclusivo de Deus. Grk: ἐποίησεν (epoiēsen).",
    "linguisticNote": "創造 (sōzō = criação: 創 iniciar + 造 fabricar) + した (passado de する).",
    "translations": {
      "pt": {
        "word": "criou",
        "ipa": "/kɾi.ˈow/",
        "partOfSpeech": "Verbo (Passado)",
        "meaning": "Fez existir do nada por poder supremo."
      },
      "en": {
        "word": "created",
        "ipa": "/kɹi.ˈeɪ.tɪd/",
        "partOfSpeech": "Verb (Past)",
        "meaning": "Brought into existence from nothing."
      },
      "ja": {
        "word": "創造した",
        "pronunciation": "Sōzō shita",
        "ipa": "sōzō shita",
        "partOfSpeech": "Verbo Composto",
        "meaning": "Fez surgir ex nihilo."
      },
      "fr": {
        "word": "créa",
        "ipa": "/kʁe.a/",
        "partOfSpeech": "Verbe (Passé simple)",
        "meaning": "A donné l'existence à la matière."
      }
    }
  },
  "heavens": {
    "id": "heavens",
    "rootNote": "Heb: שָׁמַיִם (Shamayim) - a expansão celestial e firmamento. Grk: οὐρανός (ouranos).",
    "linguisticNote": "天 (Ten) = Ideograma de céu, firmamento e morada celestial.",
    "translations": {
      "pt": {
        "word": "os céus",
        "ipa": "/uʃ ˈsɛ.uʃ/",
        "partOfSpeech": "Substantivo Plural",
        "meaning": "A amplidão celestial e o cosmos."
      },
      "en": {
        "word": "the heavens",
        "ipa": "/ðə ˈhɛv.ənz/",
        "partOfSpeech": "Plural Noun",
        "meaning": "The sky and celestial realm."
      },
      "ja": {
        "word": "天",
        "pronunciation": "Ten",
        "ipa": "ten",
        "partOfSpeech": "Substantivo",
        "meaning": "O firmamento e os céus."
      },
      "fr": {
        "word": "les cieux",
        "ipa": "/le sjø/",
        "partOfSpeech": "Nom masculin pluriel",
        "meaning": "L'espace céleste."
      }
    }
  },
  "earth": {
    "id": "earth",
    "rootNote": "Heb: אֶרֶץ (Eretz) - o mundo terrestre e a terra habitável. Grk: γῆ (gē).",
    "linguisticNote": "地 (Chi) = Solo, terra e mundo físico.",
    "translations": {
      "pt": {
        "word": "a terra",
        "ipa": "/a ˈtɛ.ʁɐ/",
        "partOfSpeech": "Substantivo Feminino",
        "meaning": "O mundo físico e habitação terrestre."
      },
      "en": {
        "word": "the earth",
        "ipa": "/ðə ɜːθ/",
        "partOfSpeech": "Noun",
        "meaning": "The physical planet and dry land."
      },
      "ja": {
        "word": "地",
        "pronunciation": "Chi",
        "ipa": "chi",
        "partOfSpeech": "Substantivo",
        "meaning": "O solo e a terra habitável."
      },
      "fr": {
        "word": "la terre",
        "ipa": "/la tɛʁ/",
        "partOfSpeech": "Nom féminin",
        "meaning": "Le globe terrestre."
      }
    }
  },
  "light": {
    "id": "light",
    "rootNote": "Heb: אוֹר (Or) - iluminação primordial, vida física e espiritual. Grk: φῶς (phōs).",
    "linguisticNote": "光 (Hikari) = Luz radiante que dissipa a escuridão.",
    "translations": {
      "pt": {
        "word": "luz",
        "ipa": "/luʃ/",
        "partOfSpeech": "Substantivo Feminino",
        "meaning": "Iluminação que vence as trevas."
      },
      "en": {
        "word": "light",
        "ipa": "/laɪt/",
        "partOfSpeech": "Noun",
        "meaning": "Radiance that dispels darkness."
      },
      "ja": {
        "word": "光",
        "pronunciation": "Hikari",
        "ipa": "hikari",
        "partOfSpeech": "Substantivo",
        "meaning": "A luz que brilha."
      },
      "fr": {
        "word": "la lumière",
        "ipa": "/la ly.mjɛʁ/",
        "partOfSpeech": "Nom féminin",
        "meaning": "La clarté première."
      }
    }
  },
  "lord": {
    "id": "lord",
    "rootNote": "Heb: יְהוָה (YHWH) - Nome Sagrado da Aliança ('Eu Sou'). Grk: Κύριος (Kyrios).",
    "linguisticNote": "主 (Shu) = Senhor soberano e mestre.",
    "translations": {
      "pt": {
        "word": "Senhor",
        "ipa": "/se.ˈɲɔɾ/",
        "partOfSpeech": "Substantivo Próprio",
        "meaning": "O Deus Supremo da Aliança."
      },
      "en": {
        "word": "LORD",
        "ipa": "/lɔːd/",
        "partOfSpeech": "Proper Noun",
        "meaning": "Covenant Sovereign God."
      },
      "ja": {
        "word": "主",
        "pronunciation": "Shu",
        "ipa": "shu",
        "partOfSpeech": "Substantivo Próprio",
        "meaning": "O Senhor Deus Supremo."
      },
      "fr": {
        "word": "Éternel",
        "ipa": "/e.tɛʁ.nɛl/",
        "partOfSpeech": "Nom propre",
        "meaning": "Nom d'alliance souverain."
      }
    }
  },
  "shepherd": {
    "id": "shepherd",
    "rootNote": "Heb: רֹעִי (Roi) - aquele que guia, protege e alimenta as ovelhas. Grk: ποιμήν (poimēn).",
    "linguisticNote": "羊飼い (Hitsujikai = 羊 ovelha + 飼い criador/pastor).",
    "translations": {
      "pt": {
        "word": "meu pastor",
        "ipa": "/mew pɐʃˈtoɾ/",
        "partOfSpeech": "Substantivo + Possessivo",
        "meaning": "Aquele que guia e protege."
      },
      "en": {
        "word": "my shepherd",
        "ipa": "/maɪ ˈʃɛp.əd/",
        "partOfSpeech": "Noun Phrase",
        "meaning": "One who guards and leads."
      },
      "ja": {
        "word": "羊飼い",
        "pronunciation": "Hitsujikai",
        "ipa": "hitsujikai",
        "partOfSpeech": "Substantivo",
        "meaning": "O pastor das ovelhas."
      },
      "fr": {
        "word": "mon berger",
        "ipa": "/mɔ̃ bɛʁ.ʒe/",
        "partOfSpeech": "Nom masculin",
        "meaning": "Celui qui veille sur le troupeau."
      }
    }
  },
  "word": {
    "id": "word",
    "rootNote": "Grk: Λόγος (Logos) - a Razão e Palavra divina encarnada. Heb: דָּבָר (Davar).",
    "linguisticNote": "ことば (Kotoba = Palavra, linguagem, expressão).",
    "translations": {
      "pt": {
        "word": "o Verbo",
        "ipa": "/u ˈvɛɾ.bu/",
        "partOfSpeech": "Substantivo Próprio",
        "meaning": "A Palavra encarnada de Deus."
      },
      "en": {
        "word": "the Word",
        "ipa": "/ðə wɜːd/",
        "partOfSpeech": "Proper Noun",
        "meaning": "The Eternal Logos of God."
      },
      "ja": {
        "word": "ことば",
        "pronunciation": "Kotoba",
        "ipa": "kotoba",
        "partOfSpeech": "Substantivo",
        "meaning": "A Palavra/Verbo divino."
      },
      "fr": {
        "word": "la Parole",
        "ipa": "/la pa.ʁɔl/",
        "partOfSpeech": "Nom propre",
        "meaning": "Le Logos divin."
      }
    }
  },
  "love": {
    "id": "love",
    "rootNote": "Grk: Ἀγάπη (Agape) - amor incondicional, voluntário e sacrificial. Heb: אַהֲבָה (Ahavah).",
    "linguisticNote": "愛 (Ai) = Amor verdadeiro e profundo.",
    "translations": {
      "pt": {
        "word": "amor",
        "ipa": "/a.ˈmoɾ/",
        "partOfSpeech": "Substantivo Masculino",
        "meaning": "Amor sacrificial incondicional."
      },
      "en": {
        "word": "love",
        "ipa": "/lʌv/",
        "partOfSpeech": "Noun",
        "meaning": "Unconditional sacrificial love."
      },
      "ja": {
        "word": "愛",
        "pronunciation": "Ai",
        "ipa": "ai",
        "partOfSpeech": "Substantivo",
        "meaning": "O amor divino incondicional."
      },
      "fr": {
        "word": "l'amour",
        "ipa": "/la.muʁ/",
        "partOfSpeech": "Nom masculin",
        "meaning": "Amour pur et inconditionnel."
      }
    }
  },
  "peace": {
    "id": "peace",
    "rootNote": "Heb: שָׁלוֹם (Shalom) - plenitude, bem-estar total e harmonia com Deus. Grk: εἰρήνη (eirēnē).",
    "linguisticNote": "平安 (Heian = 平 plano/paz + 安 calmo/tranquilo).",
    "translations": {
      "pt": {
        "word": "paz",
        "ipa": "/paʃ/",
        "partOfSpeech": "Substantivo Feminino",
        "meaning": "Tranquilidade e plenitude interior."
      },
      "en": {
        "word": "peace",
        "ipa": "/piːs/",
        "partOfSpeech": "Noun",
        "meaning": "Tranquility and fullness of soul."
      },
      "ja": {
        "word": "平安",
        "pronunciation": "Heian",
        "ipa": "heian",
        "partOfSpeech": "Substantivo",
        "meaning": "Paz e tranquilidade profunda."
      },
      "fr": {
        "word": "la paix",
        "ipa": "/la pɛ/",
        "partOfSpeech": "Nom féminin",
        "meaning": "Sérénité et paix intérieure."
      }
    }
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
        "fullText": "No princípio criou Deus os céus e a terra.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "No princípio,",
            "conceptId": "beginning"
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
            "rawWord": "os céus",
            "conceptId": "heavens"
          },
          {
            "index": 4,
            "rawWord": "e"
          },
          {
            "index": 5,
            "rawWord": "a terra.",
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
            "rawWord": "In the beginning",
            "conceptId": "beginning"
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
            "rawWord": "the heavens",
            "conceptId": "heavens"
          },
          {
            "index": 4,
            "rawWord": "and"
          },
          {
            "index": 5,
            "rawWord": "the earth.",
            "conceptId": "earth"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "初めに神は天と地を創造した。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "初めに",
            "romajiReading": "Hajime ni",
            "furiganaReading": "はじめに",
            "conceptId": "beginning"
          },
          {
            "index": 1,
            "rawWord": "神は",
            "romajiReading": "Kami wa",
            "furiganaReading": "かみは",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "天と",
            "romajiReading": "Ten to",
            "furiganaReading": "てんと",
            "conceptId": "heavens"
          },
          {
            "index": 3,
            "rawWord": "地を",
            "romajiReading": "Chi wo",
            "furiganaReading": "ちを",
            "conceptId": "earth"
          },
          {
            "index": 4,
            "rawWord": "創造した。",
            "romajiReading": "Sōzō shita.",
            "furiganaReading": "そうぞうした。",
            "conceptId": "created"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Au commencement, Dieu créa les cieux et la terre.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Au commencement,",
            "conceptId": "beginning"
          },
          {
            "index": 1,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "créa",
            "conceptId": "created"
          },
          {
            "index": 3,
            "rawWord": "les cieux",
            "conceptId": "heavens"
          },
          {
            "index": 4,
            "rawWord": "et"
          },
          {
            "index": 5,
            "rawWord": "la terre.",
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
        "fullText": "Era a terra sem forma e vazia; havia trevas sobre a face do abismo.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Era"
          },
          {
            "index": 1,
            "rawWord": "a terra",
            "conceptId": "earth"
          },
          {
            "index": 2,
            "rawWord": "sem forma"
          },
          {
            "index": 3,
            "rawWord": "e vazia;"
          },
          {
            "index": 4,
            "rawWord": "havia trevas"
          },
          {
            "index": 5,
            "rawWord": "sobre a face do abismo."
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "Now the earth was formless and empty, darkness was over the surface of the deep.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Now the earth",
            "conceptId": "earth"
          },
          {
            "index": 1,
            "rawWord": "was formless"
          },
          {
            "index": 2,
            "rawWord": "and empty,"
          },
          {
            "index": 3,
            "rawWord": "darkness"
          },
          {
            "index": 4,
            "rawWord": "was over the deep."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "地は形がなく、何もなかった。やみが大水の上にあり...",
        "tokens": [
          {
            "index": 0,
            "rawWord": "地は",
            "romajiReading": "Chi wa",
            "furiganaReading": "ちは",
            "conceptId": "earth"
          },
          {
            "index": 1,
            "rawWord": "形がなく、",
            "romajiReading": "Katachi ga naku,",
            "furiganaReading": "かたちがなく、"
          },
          {
            "index": 2,
            "rawWord": "何もなかった。",
            "romajiReading": "Nani mo nakatta.",
            "furiganaReading": "なにものかった。"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "La terre était informe et vide; il y avait des ténèbres à la surface de l'abîme.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "La terre",
            "conceptId": "earth"
          },
          {
            "index": 1,
            "rawWord": "était informe"
          },
          {
            "index": 2,
            "rawWord": "et vide;"
          },
          {
            "index": 3,
            "rawWord": "des ténèbres"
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
        "fullText": "Disse Deus: Haja luz; e houve luz.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Disse"
          },
          {
            "index": 1,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "Haja"
          },
          {
            "index": 3,
            "rawWord": "luz;",
            "conceptId": "light"
          },
          {
            "index": 4,
            "rawWord": "e houve"
          },
          {
            "index": 5,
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
            "rawWord": "And God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "said,"
          },
          {
            "index": 2,
            "rawWord": "Let there be"
          },
          {
            "index": 3,
            "rawWord": "light,",
            "conceptId": "light"
          },
          {
            "index": 4,
            "rawWord": "and there was"
          },
          {
            "index": 5,
            "rawWord": "light.",
            "conceptId": "light"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「光があれ。」すると光があった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "romajiReading": "Kami wa",
            "furiganaReading": "かみは",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "仰せられた。",
            "romajiReading": "Ōserareta.",
            "furiganaReading": "おおせられた。"
          },
          {
            "index": 2,
            "rawWord": "光があれ。",
            "romajiReading": "Hikari ga are.",
            "furiganaReading": "ひかりがあれ。",
            "conceptId": "light"
          },
          {
            "index": 3,
            "rawWord": "すると",
            "romajiReading": "Suruto",
            "furiganaReading": "すると"
          },
          {
            "index": 4,
            "rawWord": "光があった。",
            "romajiReading": "Hikari ga atta.",
            "furiganaReading": "ひかりがあった。",
            "conceptId": "light"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu dit: Que la lumière soit! Et la lumière fut.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "dit:"
          },
          {
            "index": 2,
            "rawWord": "Que la lumière",
            "conceptId": "light"
          },
          {
            "index": 3,
            "rawWord": "soit!"
          },
          {
            "index": 4,
            "rawWord": "Et la lumière",
            "conceptId": "light"
          },
          {
            "index": 5,
            "rawWord": "fut."
          }
        ]
      }
    }
  },
  {
    "id": "ps-23-1",
    "passageId": "ps-23-1-4",
    "chapter": 23,
    "verseNumber": 1,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "O Senhor é o meu pastor; nada me faltará.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "O Senhor",
            "conceptId": "lord"
          },
          {
            "index": 1,
            "rawWord": "é o"
          },
          {
            "index": 2,
            "rawWord": "meu pastor;",
            "conceptId": "shepherd"
          },
          {
            "index": 3,
            "rawWord": "nada"
          },
          {
            "index": 4,
            "rawWord": "me faltará."
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "The LORD is my shepherd, I lack nothing.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "The LORD",
            "conceptId": "lord"
          },
          {
            "index": 1,
            "rawWord": "is"
          },
          {
            "index": 2,
            "rawWord": "my shepherd,",
            "conceptId": "shepherd"
          },
          {
            "index": 3,
            "rawWord": "I lack"
          },
          {
            "index": 4,
            "rawWord": "nothing."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "主は私の羊飼い。私は、乏しいことがありません。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "主は",
            "romajiReading": "Shu wa",
            "furiganaReading": "しゅは",
            "conceptId": "lord"
          },
          {
            "index": 1,
            "rawWord": "私の",
            "romajiReading": "Watashi no",
            "furiganaReading": "わたしの"
          },
          {
            "index": 2,
            "rawWord": "羊飼い。",
            "romajiReading": "Hitsujikai.",
            "furiganaReading": "ひつじかい。",
            "conceptId": "shepherd"
          },
          {
            "index": 3,
            "rawWord": "私は、",
            "romajiReading": "Watashi wa,",
            "furiganaReading": "わたしは、"
          },
          {
            "index": 4,
            "rawWord": "乏しいことがありません。",
            "romajiReading": "Arimasen.",
            "furiganaReading": "ありません。"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "L'Éternel est mon berger: je ne manquerai de rien.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "L'Éternel",
            "conceptId": "lord"
          },
          {
            "index": 1,
            "rawWord": "est"
          },
          {
            "index": 2,
            "rawWord": "mon berger:",
            "conceptId": "shepherd"
          },
          {
            "index": 3,
            "rawWord": "je ne manquerai de rien."
          }
        ]
      }
    }
  },
  {
    "id": "jn-1-1",
    "passageId": "jn-1-1-5",
    "chapter": 1,
    "verseNumber": 1,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "No princípio",
            "conceptId": "beginning"
          },
          {
            "index": 1,
            "rawWord": "era"
          },
          {
            "index": 2,
            "rawWord": "o Verbo,",
            "conceptId": "word"
          },
          {
            "index": 3,
            "rawWord": "e o Verbo"
          },
          {
            "index": 4,
            "rawWord": "estava com"
          },
          {
            "index": 5,
            "rawWord": "Deus,",
            "conceptId": "god"
          },
          {
            "index": 6,
            "rawWord": "e o Verbo era"
          },
          {
            "index": 7,
            "rawWord": "Deus.",
            "conceptId": "god"
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "In the beginning was the Word, and the Word was with God, and the Word was God.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "In the beginning",
            "conceptId": "beginning"
          },
          {
            "index": 1,
            "rawWord": "was"
          },
          {
            "index": 2,
            "rawWord": "the Word,",
            "conceptId": "word"
          },
          {
            "index": 3,
            "rawWord": "and the Word was with"
          },
          {
            "index": 4,
            "rawWord": "God,",
            "conceptId": "god"
          },
          {
            "index": 5,
            "rawWord": "and the Word was"
          },
          {
            "index": 6,
            "rawWord": "God.",
            "conceptId": "god"
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "初めにことばがあった。ことばは神とともにあった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "初めに",
            "romajiReading": "Hajime ni",
            "furiganaReading": "はじめに",
            "conceptId": "beginning"
          },
          {
            "index": 1,
            "rawWord": "ことばが",
            "romajiReading": "Kotoba ga",
            "furiganaReading": "ことばが",
            "conceptId": "word"
          },
          {
            "index": 2,
            "rawWord": "あった。",
            "romajiReading": "Atta.",
            "furiganaReading": "あった。"
          },
          {
            "index": 3,
            "rawWord": "ことばは",
            "romajiReading": "Kotoba wa",
            "furiganaReading": "ことばは",
            "conceptId": "word"
          },
          {
            "index": 4,
            "rawWord": "神と",
            "romajiReading": "Kami to",
            "furiganaReading": "かみと",
            "conceptId": "god"
          },
          {
            "index": 5,
            "rawWord": "ともにあった。",
            "romajiReading": "Tomoni atta.",
            "furiganaReading": "ともにあった。"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Au commencement était la Parole, et la Parole était avec Dieu, et la Parole était Dieu.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Au commencement",
            "conceptId": "beginning"
          },
          {
            "index": 1,
            "rawWord": "était"
          },
          {
            "index": 2,
            "rawWord": "la Parole,",
            "conceptId": "word"
          },
          {
            "index": 3,
            "rawWord": "et la Parole était avec"
          },
          {
            "index": 4,
            "rawWord": "Dieu,",
            "conceptId": "god"
          },
          {
            "index": 5,
            "rawWord": "et la Parole était Dieu."
          }
        ]
      }
    }
  },
  {
    "id": "jn-3-16",
    "passageId": "jn-3-16-17",
    "chapter": 3,
    "verseNumber": 16,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "Porque Deus tanto amou o mundo que deu o seu Filho unigênito...",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Porque"
          },
          {
            "index": 1,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "tanto amou",
            "conceptId": "love"
          },
          {
            "index": 3,
            "rawWord": "o mundo que deu o seu Filho unigênito..."
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "For God so loved the world that he gave his one and only Son...",
        "tokens": [
          {
            "index": 0,
            "rawWord": "For God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "so loved",
            "conceptId": "love"
          },
          {
            "index": 2,
            "rawWord": "the world that he gave his Son..."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は、世を愛された。ひとり子をお与えになったほどに...",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は、",
            "romajiReading": "Kami wa,",
            "furiganaReading": "かみは、",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "世を",
            "romajiReading": "Yo wo",
            "furiganaReading": "よを"
          },
          {
            "index": 2,
            "rawWord": "愛された。",
            "romajiReading": "Aisareta.",
            "furiganaReading": "あいされた。",
            "conceptId": "love"
          },
          {
            "index": 3,
            "rawWord": "ひとり子を...",
            "romajiReading": "Hitorigo wo...",
            "furiganaReading": "ひとりごを..."
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Car Dieu a tant aimé le monde qu'il a donné son Fils unique...",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Car Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "a tant aimé",
            "conceptId": "love"
          },
          {
            "index": 2,
            "rawWord": "le monde qu'il a donné son Fils..."
          }
        ]
      }
    }
  },
  {
    "id": "1cor-13-4",
    "passageId": "1cor-13-4-7",
    "chapter": 13,
    "verseNumber": 4,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "O amor é paciente, o amor é bondoso. Não inveja, não se vangloria...",
        "tokens": [
          {
            "index": 0,
            "rawWord": "O amor",
            "conceptId": "love"
          },
          {
            "index": 1,
            "rawWord": "é paciente,"
          },
          {
            "index": 2,
            "rawWord": "o amor",
            "conceptId": "love"
          },
          {
            "index": 3,
            "rawWord": "é bondoso."
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "Love is patient, love is kind. It does not envy, it does not boast...",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Love",
            "conceptId": "love"
          },
          {
            "index": 1,
            "rawWord": "is patient,"
          },
          {
            "index": 2,
            "rawWord": "love",
            "conceptId": "love"
          },
          {
            "index": 3,
            "rawWord": "is kind."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "愛は寛容であり、愛は親切です。ねたみません...",
        "tokens": [
          {
            "index": 0,
            "rawWord": "愛は",
            "romajiReading": "Ai wa",
            "furiganaReading": "あいは",
            "conceptId": "love"
          },
          {
            "index": 1,
            "rawWord": "寛容であり、",
            "romajiReading": "Kan'yō de ari,",
            "furiganaReading": "かんようであり、"
          },
          {
            "index": 2,
            "rawWord": "愛は親切です。",
            "romajiReading": "Ai wa shinsetsu desu.",
            "furiganaReading": "あいはしんせつです。",
            "conceptId": "love"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "L'amour est patient, il est plein de bonté; l'amour n'est point envieux...",
        "tokens": [
          {
            "index": 0,
            "rawWord": "L'amour",
            "conceptId": "love"
          },
          {
            "index": 1,
            "rawWord": "est patient,"
          },
          {
            "index": 2,
            "rawWord": "plein de bonté."
          }
        ]
      }
    }
  },
  {
    "id": "phil-4-6",
    "passageId": "phil-4-6-8",
    "chapter": 4,
    "verseNumber": 6,
    "translations": {
      "pt": {
        "language": "pt",
        "versionName": "NVI",
        "fullText": "Não andeis ansiosos de coisa alguma; antes, a paz de Deus guardará os vossos corações.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Não andeis ansiosos"
          },
          {
            "index": 1,
            "rawWord": "de coisa alguma;"
          },
          {
            "index": 2,
            "rawWord": "a paz de Deus",
            "conceptId": "peace"
          },
          {
            "index": 3,
            "rawWord": "guardará os vossos corações."
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "Do not be anxious about anything, but in every situation, the peace of God will guard your hearts.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Do not be anxious"
          },
          {
            "index": 1,
            "rawWord": "about anything,"
          },
          {
            "index": 2,
            "rawWord": "the peace of God",
            "conceptId": "peace"
          },
          {
            "index": 3,
            "rawWord": "will guard your hearts."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "何も思い騒ぐな。神の平安が、あなたがたの心を守ります。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "何も思い騒ぐな。",
            "romajiReading": "Nani mo omoisawagu na.",
            "furiganaReading": "なにもおもいさわぐな。"
          },
          {
            "index": 1,
            "rawWord": "神の平安が、",
            "romajiReading": "Kami no heian ga,",
            "furiganaReading": "かみのへいあんが、",
            "conceptId": "peace"
          },
          {
            "index": 2,
            "rawWord": "心を守ります。",
            "romajiReading": "Kokoro wo mamorimasu.",
            "furiganaReading": "こころをまもります。"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Ne vous inquiétez de rien; La paix de Dieu gardera vos cœurs.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Ne vous inquiétez de rien;"
          },
          {
            "index": 1,
            "rawWord": "La paix de Dieu",
            "conceptId": "peace"
          },
          {
            "index": 2,
            "rawWord": "gardera vos cœurs."
          }
        ]
      }
    }
  }
];
