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
            "rawWord": "No"
          },
          {
            "index": 1,
            "rawWord": "princípio",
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
            "rawWord": "os"
          },
          {
            "index": 5,
            "rawWord": "céus",
            "conceptId": "heavens"
          },
          {
            "index": 6,
            "rawWord": "e"
          },
          {
            "index": 7,
            "rawWord": "a"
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
            "rawWord": "In"
          },
          {
            "index": 1,
            "rawWord": "the"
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
            "rawWord": "the"
          },
          {
            "index": 6,
            "rawWord": "heavens",
            "conceptId": "heavens"
          },
          {
            "index": 7,
            "rawWord": "and"
          },
          {
            "index": 8,
            "rawWord": "the"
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
        "versionName": "新改訳",
        "fullText": "初めに神は天と地を創造した。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "初めに神は天と地を創造した。",
            "conceptId": "god"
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
            "rawWord": "Au"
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
            "rawWord": "créa",
            "conceptId": "created"
          },
          {
            "index": 4,
            "rawWord": "les"
          },
          {
            "index": 5,
            "rawWord": "cieux",
            "conceptId": "heavens"
          },
          {
            "index": 6,
            "rawWord": "et"
          },
          {
            "index": 7,
            "rawWord": "la"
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
        "fullText": "E a terra era sem forma e vazia; e havia trevas sobre a face do abismo; e o Espírito de Deus se movia sobre a face das águas.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "a"
          },
          {
            "index": 2,
            "rawWord": "terra",
            "conceptId": "earth"
          },
          {
            "index": 3,
            "rawWord": "era"
          },
          {
            "index": 4,
            "rawWord": "sem"
          },
          {
            "index": 5,
            "rawWord": "forma"
          },
          {
            "index": 6,
            "rawWord": "e"
          },
          {
            "index": 7,
            "rawWord": "vazia;"
          },
          {
            "index": 8,
            "rawWord": "e"
          },
          {
            "index": 9,
            "rawWord": "havia"
          },
          {
            "index": 10,
            "rawWord": "trevas"
          },
          {
            "index": 11,
            "rawWord": "sobre"
          },
          {
            "index": 12,
            "rawWord": "a"
          },
          {
            "index": 13,
            "rawWord": "face"
          },
          {
            "index": 14,
            "rawWord": "do"
          },
          {
            "index": 15,
            "rawWord": "abismo;"
          },
          {
            "index": 16,
            "rawWord": "e"
          },
          {
            "index": 17,
            "rawWord": "o"
          },
          {
            "index": 18,
            "rawWord": "Espírito"
          },
          {
            "index": 19,
            "rawWord": "de"
          },
          {
            "index": 20,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 21,
            "rawWord": "se"
          },
          {
            "index": 22,
            "rawWord": "movia"
          },
          {
            "index": 23,
            "rawWord": "sobre"
          },
          {
            "index": 24,
            "rawWord": "a"
          },
          {
            "index": 25,
            "rawWord": "face"
          },
          {
            "index": 26,
            "rawWord": "das"
          },
          {
            "index": 27,
            "rawWord": "águas."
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
            "rawWord": "Now"
          },
          {
            "index": 1,
            "rawWord": "the"
          },
          {
            "index": 2,
            "rawWord": "earth",
            "conceptId": "earth"
          },
          {
            "index": 3,
            "rawWord": "was"
          },
          {
            "index": 4,
            "rawWord": "formless"
          },
          {
            "index": 5,
            "rawWord": "and"
          },
          {
            "index": 6,
            "rawWord": "empty,"
          },
          {
            "index": 7,
            "rawWord": "darkness"
          },
          {
            "index": 8,
            "rawWord": "was"
          },
          {
            "index": 9,
            "rawWord": "over"
          },
          {
            "index": 10,
            "rawWord": "the"
          },
          {
            "index": 11,
            "rawWord": "surface"
          },
          {
            "index": 12,
            "rawWord": "of"
          },
          {
            "index": 13,
            "rawWord": "the"
          },
          {
            "index": 14,
            "rawWord": "deep,"
          },
          {
            "index": 15,
            "rawWord": "and"
          },
          {
            "index": 16,
            "rawWord": "the"
          },
          {
            "index": 17,
            "rawWord": "Spirit"
          },
          {
            "index": 18,
            "rawWord": "of"
          },
          {
            "index": 19,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 20,
            "rawWord": "was"
          },
          {
            "index": 21,
            "rawWord": "hovering"
          },
          {
            "index": 22,
            "rawWord": "over"
          },
          {
            "index": 23,
            "rawWord": "the"
          },
          {
            "index": 24,
            "rawWord": "waters."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "地は形がなく、何もなかった。やみが大水の上にあり、神の霊が水の上を動いていた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "地は形がなく、何もなかった。やみが大水の上にあり、神の霊が水の上を動いていた。",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "La terre était informe et vide; il y avait des ténèbres à la surface de l'abîme, et l'esprit de Dieu se mouvait au-dessus des eaux.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "La"
          },
          {
            "index": 1,
            "rawWord": "terre",
            "conceptId": "earth"
          },
          {
            "index": 2,
            "rawWord": "était"
          },
          {
            "index": 3,
            "rawWord": "informe"
          },
          {
            "index": 4,
            "rawWord": "et"
          },
          {
            "index": 5,
            "rawWord": "vide;"
          },
          {
            "index": 6,
            "rawWord": "il"
          },
          {
            "index": 7,
            "rawWord": "y"
          },
          {
            "index": 8,
            "rawWord": "avait"
          },
          {
            "index": 9,
            "rawWord": "des"
          },
          {
            "index": 10,
            "rawWord": "ténèbres"
          },
          {
            "index": 11,
            "rawWord": "à"
          },
          {
            "index": 12,
            "rawWord": "la"
          },
          {
            "index": 13,
            "rawWord": "surface"
          },
          {
            "index": 14,
            "rawWord": "de"
          },
          {
            "index": 15,
            "rawWord": "l'abîme,"
          },
          {
            "index": 16,
            "rawWord": "et"
          },
          {
            "index": 17,
            "rawWord": "l'esprit"
          },
          {
            "index": 18,
            "rawWord": "de"
          },
          {
            "index": 19,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 20,
            "rawWord": "se"
          },
          {
            "index": 21,
            "rawWord": "mouvait"
          },
          {
            "index": 22,
            "rawWord": "au-dessus"
          },
          {
            "index": 23,
            "rawWord": "des"
          },
          {
            "index": 24,
            "rawWord": "eaux."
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
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Haja"
          },
          {
            "index": 4,
            "rawWord": "luz;",
            "conceptId": "light"
          },
          {
            "index": 5,
            "rawWord": "e"
          },
          {
            "index": 6,
            "rawWord": "houve"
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
            "rawWord": "And"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,"
          },
          {
            "index": 3,
            "rawWord": "\"Let"
          },
          {
            "index": 4,
            "rawWord": "there"
          },
          {
            "index": 5,
            "rawWord": "be"
          },
          {
            "index": 6,
            "rawWord": "light,\"",
            "conceptId": "light"
          },
          {
            "index": 7,
            "rawWord": "and"
          },
          {
            "index": 8,
            "rawWord": "there"
          },
          {
            "index": 9,
            "rawWord": "was"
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
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「光があれ。」すると光があった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は仰せられた。「光があれ。」すると光があった。",
            "conceptId": "god"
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
            "rawWord": "Que"
          },
          {
            "index": 3,
            "rawWord": "la"
          },
          {
            "index": 4,
            "rawWord": "lumière",
            "conceptId": "light"
          },
          {
            "index": 5,
            "rawWord": "soit!"
          },
          {
            "index": 6,
            "rawWord": "Et"
          },
          {
            "index": 7,
            "rawWord": "la"
          },
          {
            "index": 8,
            "rawWord": "lumière",
            "conceptId": "light"
          },
          {
            "index": 9,
            "rawWord": "fut."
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
        "fullText": "E viu Deus que era boa a luz; e fez Deus separação entre a luz e as trevas.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "viu"
          },
          {
            "index": 2,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "que"
          },
          {
            "index": 4,
            "rawWord": "era"
          },
          {
            "index": 5,
            "rawWord": "boa"
          },
          {
            "index": 6,
            "rawWord": "a"
          },
          {
            "index": 7,
            "rawWord": "luz;",
            "conceptId": "light"
          },
          {
            "index": 8,
            "rawWord": "e"
          },
          {
            "index": 9,
            "rawWord": "fez"
          },
          {
            "index": 10,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 11,
            "rawWord": "separação"
          },
          {
            "index": 12,
            "rawWord": "entre"
          },
          {
            "index": 13,
            "rawWord": "a"
          },
          {
            "index": 14,
            "rawWord": "luz",
            "conceptId": "light"
          },
          {
            "index": 15,
            "rawWord": "e"
          },
          {
            "index": 16,
            "rawWord": "as"
          },
          {
            "index": 17,
            "rawWord": "trevas."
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
            "rawWord": "saw"
          },
          {
            "index": 2,
            "rawWord": "that"
          },
          {
            "index": 3,
            "rawWord": "the"
          },
          {
            "index": 4,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 5,
            "rawWord": "was"
          },
          {
            "index": 6,
            "rawWord": "good,"
          },
          {
            "index": 7,
            "rawWord": "and"
          },
          {
            "index": 8,
            "rawWord": "he"
          },
          {
            "index": 9,
            "rawWord": "separated"
          },
          {
            "index": 10,
            "rawWord": "the"
          },
          {
            "index": 11,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 12,
            "rawWord": "from"
          },
          {
            "index": 13,
            "rawWord": "the"
          },
          {
            "index": 14,
            "rawWord": "darkness."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は光を良しと見られた。神は光とやみを分けられた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は光を良しと見られた。神は光とやみを分けられた。",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu vit que la lumière était bonne; et Dieu sépara la lumière d'avec les ténèbres.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "vit"
          },
          {
            "index": 2,
            "rawWord": "que"
          },
          {
            "index": 3,
            "rawWord": "la"
          },
          {
            "index": 4,
            "rawWord": "lumière",
            "conceptId": "light"
          },
          {
            "index": 5,
            "rawWord": "était"
          },
          {
            "index": 6,
            "rawWord": "bonne;"
          },
          {
            "index": 7,
            "rawWord": "et"
          },
          {
            "index": 8,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 9,
            "rawWord": "sépara"
          },
          {
            "index": 10,
            "rawWord": "la"
          },
          {
            "index": 11,
            "rawWord": "lumière",
            "conceptId": "light"
          },
          {
            "index": 12,
            "rawWord": "d'avec"
          },
          {
            "index": 13,
            "rawWord": "les"
          },
          {
            "index": 14,
            "rawWord": "ténèbres."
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
        "fullText": "E Deus chamou à luz Dia; e às trevas chamou Noite. E foi a tarde e a manhã, o dia primeiro.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "chamou"
          },
          {
            "index": 3,
            "rawWord": "à"
          },
          {
            "index": 4,
            "rawWord": "luz",
            "conceptId": "light"
          },
          {
            "index": 5,
            "rawWord": "Dia;"
          },
          {
            "index": 6,
            "rawWord": "e"
          },
          {
            "index": 7,
            "rawWord": "às"
          },
          {
            "index": 8,
            "rawWord": "trevas"
          },
          {
            "index": 9,
            "rawWord": "chamou"
          },
          {
            "index": 10,
            "rawWord": "Noite."
          },
          {
            "index": 11,
            "rawWord": "E"
          },
          {
            "index": 12,
            "rawWord": "foi"
          },
          {
            "index": 13,
            "rawWord": "a"
          },
          {
            "index": 14,
            "rawWord": "tarde"
          },
          {
            "index": 15,
            "rawWord": "e"
          },
          {
            "index": 16,
            "rawWord": "a"
          },
          {
            "index": 17,
            "rawWord": "manhã,"
          },
          {
            "index": 18,
            "rawWord": "o"
          },
          {
            "index": 19,
            "rawWord": "dia"
          },
          {
            "index": 20,
            "rawWord": "primeiro."
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "God called the light \"day,\" and the darkness he called \"night.\" And there was evening, and there was morning—the first day.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "called"
          },
          {
            "index": 2,
            "rawWord": "the"
          },
          {
            "index": 3,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 4,
            "rawWord": "\"day,\""
          },
          {
            "index": 5,
            "rawWord": "and"
          },
          {
            "index": 6,
            "rawWord": "the"
          },
          {
            "index": 7,
            "rawWord": "darkness"
          },
          {
            "index": 8,
            "rawWord": "he"
          },
          {
            "index": 9,
            "rawWord": "called"
          },
          {
            "index": 10,
            "rawWord": "\"night.\""
          },
          {
            "index": 11,
            "rawWord": "And"
          },
          {
            "index": 12,
            "rawWord": "there"
          },
          {
            "index": 13,
            "rawWord": "was"
          },
          {
            "index": 14,
            "rawWord": "evening,"
          },
          {
            "index": 15,
            "rawWord": "and"
          },
          {
            "index": 16,
            "rawWord": "there"
          },
          {
            "index": 17,
            "rawWord": "was"
          },
          {
            "index": 18,
            "rawWord": "morning—the"
          },
          {
            "index": 19,
            "rawWord": "first"
          },
          {
            "index": 20,
            "rawWord": "day."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は光を昼と名づけ、やみを夜と名づけられた。夕があり、朝があった。第一日。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は光を昼と名づけ、やみを夜と名づけられた。夕があり、朝があった。第一日。",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu appela la lumière jour, et il appela les ténèbres nuit. Ainsi, il y eut un soir, et il y eut un matin: ce fut le premier jour.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "appela"
          },
          {
            "index": 2,
            "rawWord": "la"
          },
          {
            "index": 3,
            "rawWord": "lumière",
            "conceptId": "light"
          },
          {
            "index": 4,
            "rawWord": "jour,"
          },
          {
            "index": 5,
            "rawWord": "et"
          },
          {
            "index": 6,
            "rawWord": "il"
          },
          {
            "index": 7,
            "rawWord": "appela"
          },
          {
            "index": 8,
            "rawWord": "les"
          },
          {
            "index": 9,
            "rawWord": "ténèbres"
          },
          {
            "index": 10,
            "rawWord": "nuit."
          },
          {
            "index": 11,
            "rawWord": "Ainsi,"
          },
          {
            "index": 12,
            "rawWord": "il"
          },
          {
            "index": 13,
            "rawWord": "y"
          },
          {
            "index": 14,
            "rawWord": "eut"
          },
          {
            "index": 15,
            "rawWord": "un"
          },
          {
            "index": 16,
            "rawWord": "soir,"
          },
          {
            "index": 17,
            "rawWord": "et"
          },
          {
            "index": 18,
            "rawWord": "il"
          },
          {
            "index": 19,
            "rawWord": "y"
          },
          {
            "index": 20,
            "rawWord": "eut"
          },
          {
            "index": 21,
            "rawWord": "un"
          },
          {
            "index": 22,
            "rawWord": "matin:"
          },
          {
            "index": 23,
            "rawWord": "ce"
          },
          {
            "index": 24,
            "rawWord": "fut"
          },
          {
            "index": 25,
            "rawWord": "le"
          },
          {
            "index": 26,
            "rawWord": "premier"
          },
          {
            "index": 27,
            "rawWord": "jour."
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
        "fullText": "E disse Deus: Haja uma expansão no meio das águas, e haja separação entre águas e águas.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Haja"
          },
          {
            "index": 4,
            "rawWord": "uma"
          },
          {
            "index": 5,
            "rawWord": "expansão"
          },
          {
            "index": 6,
            "rawWord": "no"
          },
          {
            "index": 7,
            "rawWord": "meio"
          },
          {
            "index": 8,
            "rawWord": "das"
          },
          {
            "index": 9,
            "rawWord": "águas,"
          },
          {
            "index": 10,
            "rawWord": "e"
          },
          {
            "index": 11,
            "rawWord": "haja"
          },
          {
            "index": 12,
            "rawWord": "separação"
          },
          {
            "index": 13,
            "rawWord": "entre"
          },
          {
            "index": 14,
            "rawWord": "águas"
          },
          {
            "index": 15,
            "rawWord": "e"
          },
          {
            "index": 16,
            "rawWord": "águas."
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
            "rawWord": "And"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,"
          },
          {
            "index": 3,
            "rawWord": "\"Let"
          },
          {
            "index": 4,
            "rawWord": "there"
          },
          {
            "index": 5,
            "rawWord": "be"
          },
          {
            "index": 6,
            "rawWord": "a"
          },
          {
            "index": 7,
            "rawWord": "vault"
          },
          {
            "index": 8,
            "rawWord": "between"
          },
          {
            "index": 9,
            "rawWord": "the"
          },
          {
            "index": 10,
            "rawWord": "waters"
          },
          {
            "index": 11,
            "rawWord": "to"
          },
          {
            "index": 12,
            "rawWord": "separate"
          },
          {
            "index": 13,
            "rawWord": "water"
          },
          {
            "index": 14,
            "rawWord": "from"
          },
          {
            "index": 15,
            "rawWord": "water.\""
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「大空が水の間をつくり、水と水とを分けよ。」",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は仰せられた。「大空が水の間をつくり、水と水とを分けよ。」",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu dit: Qu'il y ait une étendue entre les eaux, et qu'elle sépare les eaux d'avec les eaux.",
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
            "rawWord": "Qu'il"
          },
          {
            "index": 3,
            "rawWord": "y"
          },
          {
            "index": 4,
            "rawWord": "ait"
          },
          {
            "index": 5,
            "rawWord": "une"
          },
          {
            "index": 6,
            "rawWord": "étendue"
          },
          {
            "index": 7,
            "rawWord": "entre"
          },
          {
            "index": 8,
            "rawWord": "les"
          },
          {
            "index": 9,
            "rawWord": "eaux,"
          },
          {
            "index": 10,
            "rawWord": "et"
          },
          {
            "index": 11,
            "rawWord": "qu'elle"
          },
          {
            "index": 12,
            "rawWord": "sépare"
          },
          {
            "index": 13,
            "rawWord": "les"
          },
          {
            "index": 14,
            "rawWord": "eaux"
          },
          {
            "index": 15,
            "rawWord": "d'avec"
          },
          {
            "index": 16,
            "rawWord": "les"
          },
          {
            "index": 17,
            "rawWord": "eaux."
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
        "fullText": "E fez Deus a expansão, e fez separação entre as águas que estavam debaixo da expansão e as águas que estavam sobre a expansão; e assim foi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "fez"
          },
          {
            "index": 2,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "a"
          },
          {
            "index": 4,
            "rawWord": "expansão,"
          },
          {
            "index": 5,
            "rawWord": "e"
          },
          {
            "index": 6,
            "rawWord": "fez"
          },
          {
            "index": 7,
            "rawWord": "separação"
          },
          {
            "index": 8,
            "rawWord": "entre"
          },
          {
            "index": 9,
            "rawWord": "as"
          },
          {
            "index": 10,
            "rawWord": "águas"
          },
          {
            "index": 11,
            "rawWord": "que"
          },
          {
            "index": 12,
            "rawWord": "estavam"
          },
          {
            "index": 13,
            "rawWord": "debaixo"
          },
          {
            "index": 14,
            "rawWord": "da"
          },
          {
            "index": 15,
            "rawWord": "expansão"
          },
          {
            "index": 16,
            "rawWord": "e"
          },
          {
            "index": 17,
            "rawWord": "as"
          },
          {
            "index": 18,
            "rawWord": "águas"
          },
          {
            "index": 19,
            "rawWord": "que"
          },
          {
            "index": 20,
            "rawWord": "estavam"
          },
          {
            "index": 21,
            "rawWord": "sobre"
          },
          {
            "index": 22,
            "rawWord": "a"
          },
          {
            "index": 23,
            "rawWord": "expansão;"
          },
          {
            "index": 24,
            "rawWord": "e"
          },
          {
            "index": 25,
            "rawWord": "assim"
          },
          {
            "index": 26,
            "rawWord": "foi."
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
            "rawWord": "So"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "made"
          },
          {
            "index": 3,
            "rawWord": "the"
          },
          {
            "index": 4,
            "rawWord": "vault"
          },
          {
            "index": 5,
            "rawWord": "and"
          },
          {
            "index": 6,
            "rawWord": "separated"
          },
          {
            "index": 7,
            "rawWord": "the"
          },
          {
            "index": 8,
            "rawWord": "water"
          },
          {
            "index": 9,
            "rawWord": "under"
          },
          {
            "index": 10,
            "rawWord": "the"
          },
          {
            "index": 11,
            "rawWord": "vault"
          },
          {
            "index": 12,
            "rawWord": "from"
          },
          {
            "index": 13,
            "rawWord": "the"
          },
          {
            "index": 14,
            "rawWord": "water"
          },
          {
            "index": 15,
            "rawWord": "above"
          },
          {
            "index": 16,
            "rawWord": "it."
          },
          {
            "index": 17,
            "rawWord": "And"
          },
          {
            "index": 18,
            "rawWord": "it"
          },
          {
            "index": 19,
            "rawWord": "was"
          },
          {
            "index": 20,
            "rawWord": "so."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は大空をつくり、大空の下の水と、大空の上と水を分けられた。そのようになった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は大空をつくり、大空の下の水と、大空の上と水を分けられた。そのようになった。",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Et Dieu fit l'étendue, et il sépara les eaux qui sont au-dessous de l'étendue d'avec les eaux qui sont au-dessus de l'étendue. Et cela fut ainsi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Et"
          },
          {
            "index": 1,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "fit"
          },
          {
            "index": 3,
            "rawWord": "l'étendue,"
          },
          {
            "index": 4,
            "rawWord": "et"
          },
          {
            "index": 5,
            "rawWord": "il"
          },
          {
            "index": 6,
            "rawWord": "sépara"
          },
          {
            "index": 7,
            "rawWord": "les"
          },
          {
            "index": 8,
            "rawWord": "eaux"
          },
          {
            "index": 9,
            "rawWord": "qui"
          },
          {
            "index": 10,
            "rawWord": "sont"
          },
          {
            "index": 11,
            "rawWord": "au-dessous"
          },
          {
            "index": 12,
            "rawWord": "de"
          },
          {
            "index": 13,
            "rawWord": "l'étendue"
          },
          {
            "index": 14,
            "rawWord": "d'avec"
          },
          {
            "index": 15,
            "rawWord": "les"
          },
          {
            "index": 16,
            "rawWord": "eaux"
          },
          {
            "index": 17,
            "rawWord": "qui"
          },
          {
            "index": 18,
            "rawWord": "sont"
          },
          {
            "index": 19,
            "rawWord": "au-dessus"
          },
          {
            "index": 20,
            "rawWord": "de"
          },
          {
            "index": 21,
            "rawWord": "l'étendue."
          },
          {
            "index": 22,
            "rawWord": "Et"
          },
          {
            "index": 23,
            "rawWord": "cela"
          },
          {
            "index": 24,
            "rawWord": "fut"
          },
          {
            "index": 25,
            "rawWord": "ainsi."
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
        "fullText": "E chamou Deus à expansão Céus, e foi a tarde e a manhã, o dia segundo.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "chamou"
          },
          {
            "index": 2,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "à"
          },
          {
            "index": 4,
            "rawWord": "expansão"
          },
          {
            "index": 5,
            "rawWord": "Céus,",
            "conceptId": "heavens"
          },
          {
            "index": 6,
            "rawWord": "e"
          },
          {
            "index": 7,
            "rawWord": "foi"
          },
          {
            "index": 8,
            "rawWord": "a"
          },
          {
            "index": 9,
            "rawWord": "tarde"
          },
          {
            "index": 10,
            "rawWord": "e"
          },
          {
            "index": 11,
            "rawWord": "a"
          },
          {
            "index": 12,
            "rawWord": "manhã,"
          },
          {
            "index": 13,
            "rawWord": "o"
          },
          {
            "index": 14,
            "rawWord": "dia"
          },
          {
            "index": 15,
            "rawWord": "segundo."
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "God called the vault \"sky.\" And there was evening, and there was morning—the second day.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "called"
          },
          {
            "index": 2,
            "rawWord": "the"
          },
          {
            "index": 3,
            "rawWord": "vault"
          },
          {
            "index": 4,
            "rawWord": "\"sky.\""
          },
          {
            "index": 5,
            "rawWord": "And"
          },
          {
            "index": 6,
            "rawWord": "there"
          },
          {
            "index": 7,
            "rawWord": "was"
          },
          {
            "index": 8,
            "rawWord": "evening,"
          },
          {
            "index": 9,
            "rawWord": "and"
          },
          {
            "index": 10,
            "rawWord": "there"
          },
          {
            "index": 11,
            "rawWord": "was"
          },
          {
            "index": 12,
            "rawWord": "morning—the"
          },
          {
            "index": 13,
            "rawWord": "second"
          },
          {
            "index": 14,
            "rawWord": "day."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は大空を天と名づけられた。夕があり、朝があった。第二日。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は大空を天と名づけられた。夕があり、朝があった。第二日。",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu appela l'étendue ciel. Ainsi, il y eut un soir, et il y eut un matin: ce fut le second jour.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "appela"
          },
          {
            "index": 2,
            "rawWord": "l'étendue"
          },
          {
            "index": 3,
            "rawWord": "ciel."
          },
          {
            "index": 4,
            "rawWord": "Ainsi,"
          },
          {
            "index": 5,
            "rawWord": "il"
          },
          {
            "index": 6,
            "rawWord": "y"
          },
          {
            "index": 7,
            "rawWord": "eut"
          },
          {
            "index": 8,
            "rawWord": "un"
          },
          {
            "index": 9,
            "rawWord": "soir,"
          },
          {
            "index": 10,
            "rawWord": "et"
          },
          {
            "index": 11,
            "rawWord": "il"
          },
          {
            "index": 12,
            "rawWord": "y"
          },
          {
            "index": 13,
            "rawWord": "eut"
          },
          {
            "index": 14,
            "rawWord": "un"
          },
          {
            "index": 15,
            "rawWord": "matin:"
          },
          {
            "index": 16,
            "rawWord": "ce"
          },
          {
            "index": 17,
            "rawWord": "fut"
          },
          {
            "index": 18,
            "rawWord": "le"
          },
          {
            "index": 19,
            "rawWord": "second"
          },
          {
            "index": 20,
            "rawWord": "jour."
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
        "fullText": "E disse Deus: Ajuntem-se as águas debaixo dos céus num lugar; e apareça a porção seca; e assim foi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Ajuntem-se"
          },
          {
            "index": 4,
            "rawWord": "as"
          },
          {
            "index": 5,
            "rawWord": "águas"
          },
          {
            "index": 6,
            "rawWord": "debaixo"
          },
          {
            "index": 7,
            "rawWord": "dos"
          },
          {
            "index": 8,
            "rawWord": "céus",
            "conceptId": "heavens"
          },
          {
            "index": 9,
            "rawWord": "num"
          },
          {
            "index": 10,
            "rawWord": "lugar;"
          },
          {
            "index": 11,
            "rawWord": "e"
          },
          {
            "index": 12,
            "rawWord": "apareça"
          },
          {
            "index": 13,
            "rawWord": "a"
          },
          {
            "index": 14,
            "rawWord": "porção"
          },
          {
            "index": 15,
            "rawWord": "seca;"
          },
          {
            "index": 16,
            "rawWord": "e"
          },
          {
            "index": 17,
            "rawWord": "assim"
          },
          {
            "index": 18,
            "rawWord": "foi."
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
            "rawWord": "And"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,"
          },
          {
            "index": 3,
            "rawWord": "\"Let"
          },
          {
            "index": 4,
            "rawWord": "the"
          },
          {
            "index": 5,
            "rawWord": "water"
          },
          {
            "index": 6,
            "rawWord": "under"
          },
          {
            "index": 7,
            "rawWord": "the"
          },
          {
            "index": 8,
            "rawWord": "sky"
          },
          {
            "index": 9,
            "rawWord": "be"
          },
          {
            "index": 10,
            "rawWord": "gathered"
          },
          {
            "index": 11,
            "rawWord": "to"
          },
          {
            "index": 12,
            "rawWord": "one"
          },
          {
            "index": 13,
            "rawWord": "place,"
          },
          {
            "index": 14,
            "rawWord": "and"
          },
          {
            "index": 15,
            "rawWord": "let"
          },
          {
            "index": 16,
            "rawWord": "dry"
          },
          {
            "index": 17,
            "rawWord": "ground"
          },
          {
            "index": 18,
            "rawWord": "appear.\""
          },
          {
            "index": 19,
            "rawWord": "And"
          },
          {
            "index": 20,
            "rawWord": "it"
          },
          {
            "index": 21,
            "rawWord": "was"
          },
          {
            "index": 22,
            "rawWord": "so."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「天の下の水が一所に集まり、かわいた地が現れよ。」そのようになった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は仰せられた。「天の下の水が一所に集まり、かわいた地が現れよ。」そのようになった。",
            "conceptId": "god"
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
            "rawWord": "dit:"
          },
          {
            "index": 2,
            "rawWord": "Que"
          },
          {
            "index": 3,
            "rawWord": "les"
          },
          {
            "index": 4,
            "rawWord": "eaux"
          },
          {
            "index": 5,
            "rawWord": "qui"
          },
          {
            "index": 6,
            "rawWord": "sont"
          },
          {
            "index": 7,
            "rawWord": "au-dessous"
          },
          {
            "index": 8,
            "rawWord": "du"
          },
          {
            "index": 9,
            "rawWord": "ciel"
          },
          {
            "index": 10,
            "rawWord": "se"
          },
          {
            "index": 11,
            "rawWord": "rassemblent"
          },
          {
            "index": 12,
            "rawWord": "en"
          },
          {
            "index": 13,
            "rawWord": "un"
          },
          {
            "index": 14,
            "rawWord": "seul"
          },
          {
            "index": 15,
            "rawWord": "lieu,"
          },
          {
            "index": 16,
            "rawWord": "et"
          },
          {
            "index": 17,
            "rawWord": "que"
          },
          {
            "index": 18,
            "rawWord": "le"
          },
          {
            "index": 19,
            "rawWord": "sec"
          },
          {
            "index": 20,
            "rawWord": "paraisse."
          },
          {
            "index": 21,
            "rawWord": "Et"
          },
          {
            "index": 22,
            "rawWord": "cela"
          },
          {
            "index": 23,
            "rawWord": "fut"
          },
          {
            "index": 24,
            "rawWord": "ainsi."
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
        "fullText": "E chamou Deus à porção seca Terra; e ao ajuntamento das águas chamou Mares; e viu Deus que era bom.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "chamou"
          },
          {
            "index": 2,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "à"
          },
          {
            "index": 4,
            "rawWord": "porção"
          },
          {
            "index": 5,
            "rawWord": "seca"
          },
          {
            "index": 6,
            "rawWord": "Terra;",
            "conceptId": "earth"
          },
          {
            "index": 7,
            "rawWord": "e"
          },
          {
            "index": 8,
            "rawWord": "ao"
          },
          {
            "index": 9,
            "rawWord": "ajuntamento"
          },
          {
            "index": 10,
            "rawWord": "das"
          },
          {
            "index": 11,
            "rawWord": "águas"
          },
          {
            "index": 12,
            "rawWord": "chamou"
          },
          {
            "index": 13,
            "rawWord": "Mares;"
          },
          {
            "index": 14,
            "rawWord": "e"
          },
          {
            "index": 15,
            "rawWord": "viu"
          },
          {
            "index": 16,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 17,
            "rawWord": "que"
          },
          {
            "index": 18,
            "rawWord": "era"
          },
          {
            "index": 19,
            "rawWord": "bom."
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
            "rawWord": "called"
          },
          {
            "index": 2,
            "rawWord": "the"
          },
          {
            "index": 3,
            "rawWord": "dry"
          },
          {
            "index": 4,
            "rawWord": "ground"
          },
          {
            "index": 5,
            "rawWord": "\"land,\""
          },
          {
            "index": 6,
            "rawWord": "and"
          },
          {
            "index": 7,
            "rawWord": "the"
          },
          {
            "index": 8,
            "rawWord": "gathered"
          },
          {
            "index": 9,
            "rawWord": "waters"
          },
          {
            "index": 10,
            "rawWord": "he"
          },
          {
            "index": 11,
            "rawWord": "called"
          },
          {
            "index": 12,
            "rawWord": "\"seas.\""
          },
          {
            "index": 13,
            "rawWord": "And"
          },
          {
            "index": 14,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 15,
            "rawWord": "saw"
          },
          {
            "index": 16,
            "rawWord": "that"
          },
          {
            "index": 17,
            "rawWord": "it"
          },
          {
            "index": 18,
            "rawWord": "was"
          },
          {
            "index": 19,
            "rawWord": "good."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神はかわいた地を陸と名づけ、水の集まった所を海と名づけられた。神はそれを良しと見られた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神はかわいた地を陸と名づけ、水の集まった所を海と名づけられた。神はそれを良しと見られた。",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu appela le sec terre, et il appela l'amas des eaux mers. Dieu vit que cela était bon.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "appela"
          },
          {
            "index": 2,
            "rawWord": "le"
          },
          {
            "index": 3,
            "rawWord": "sec"
          },
          {
            "index": 4,
            "rawWord": "terre,",
            "conceptId": "earth"
          },
          {
            "index": 5,
            "rawWord": "et"
          },
          {
            "index": 6,
            "rawWord": "il"
          },
          {
            "index": 7,
            "rawWord": "appela"
          },
          {
            "index": 8,
            "rawWord": "l'amas"
          },
          {
            "index": 9,
            "rawWord": "des"
          },
          {
            "index": 10,
            "rawWord": "eaux"
          },
          {
            "index": 11,
            "rawWord": "mers."
          },
          {
            "index": 12,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 13,
            "rawWord": "vit"
          },
          {
            "index": 14,
            "rawWord": "que"
          },
          {
            "index": 15,
            "rawWord": "cela"
          },
          {
            "index": 16,
            "rawWord": "était"
          },
          {
            "index": 17,
            "rawWord": "bon."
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
        "fullText": "E disse Deus: Produza a terra erva verde, erva que dê semente, árvore frutífera que dê fruto segundo a sua espécie, cuja semente esteja nela sobre a terra; e assim foi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Produza"
          },
          {
            "index": 4,
            "rawWord": "a"
          },
          {
            "index": 5,
            "rawWord": "terra",
            "conceptId": "earth"
          },
          {
            "index": 6,
            "rawWord": "erva"
          },
          {
            "index": 7,
            "rawWord": "verde,"
          },
          {
            "index": 8,
            "rawWord": "erva"
          },
          {
            "index": 9,
            "rawWord": "que"
          },
          {
            "index": 10,
            "rawWord": "dê"
          },
          {
            "index": 11,
            "rawWord": "semente,"
          },
          {
            "index": 12,
            "rawWord": "árvore"
          },
          {
            "index": 13,
            "rawWord": "frutífera"
          },
          {
            "index": 14,
            "rawWord": "que"
          },
          {
            "index": 15,
            "rawWord": "dê"
          },
          {
            "index": 16,
            "rawWord": "fruto"
          },
          {
            "index": 17,
            "rawWord": "segundo"
          },
          {
            "index": 18,
            "rawWord": "a"
          },
          {
            "index": 19,
            "rawWord": "sua"
          },
          {
            "index": 20,
            "rawWord": "espécie,"
          },
          {
            "index": 21,
            "rawWord": "cuja"
          },
          {
            "index": 22,
            "rawWord": "semente"
          },
          {
            "index": 23,
            "rawWord": "esteja"
          },
          {
            "index": 24,
            "rawWord": "nela"
          },
          {
            "index": 25,
            "rawWord": "sobre"
          },
          {
            "index": 26,
            "rawWord": "a"
          },
          {
            "index": 27,
            "rawWord": "terra;",
            "conceptId": "earth"
          },
          {
            "index": 28,
            "rawWord": "e"
          },
          {
            "index": 29,
            "rawWord": "assim"
          },
          {
            "index": 30,
            "rawWord": "foi."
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
            "rawWord": "Then"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,"
          },
          {
            "index": 3,
            "rawWord": "\"Let"
          },
          {
            "index": 4,
            "rawWord": "the"
          },
          {
            "index": 5,
            "rawWord": "land"
          },
          {
            "index": 6,
            "rawWord": "produce"
          },
          {
            "index": 7,
            "rawWord": "vegetation:"
          },
          {
            "index": 8,
            "rawWord": "seed-bearing"
          },
          {
            "index": 9,
            "rawWord": "plants"
          },
          {
            "index": 10,
            "rawWord": "and"
          },
          {
            "index": 11,
            "rawWord": "trees"
          },
          {
            "index": 12,
            "rawWord": "on"
          },
          {
            "index": 13,
            "rawWord": "the"
          },
          {
            "index": 14,
            "rawWord": "land"
          },
          {
            "index": 15,
            "rawWord": "that"
          },
          {
            "index": 16,
            "rawWord": "bear"
          },
          {
            "index": 17,
            "rawWord": "fruit"
          },
          {
            "index": 18,
            "rawWord": "with"
          },
          {
            "index": 19,
            "rawWord": "seed"
          },
          {
            "index": 20,
            "rawWord": "in"
          },
          {
            "index": 21,
            "rawWord": "it,"
          },
          {
            "index": 22,
            "rawWord": "according"
          },
          {
            "index": 23,
            "rawWord": "to"
          },
          {
            "index": 24,
            "rawWord": "their"
          },
          {
            "index": 25,
            "rawWord": "various"
          },
          {
            "index": 26,
            "rawWord": "kinds.\""
          },
          {
            "index": 27,
            "rawWord": "And"
          },
          {
            "index": 28,
            "rawWord": "it"
          },
          {
            "index": 29,
            "rawWord": "was"
          },
          {
            "index": 30,
            "rawWord": "so."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「地は植物を、種を生じる草、種のある実を結ぶ果樹を、それぞれの種類にしたがって地の上に生ぜよ。」そのようになった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は仰せられた。「地は植物を、種を生じる草、種のある実を結ぶ果樹を、それぞれの種類にしたがって地の上に生ぜよ。」そのようになった。",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Puis Dieu dit: Que la terre produise de la verdure, de l'herbe portant de la semence, des arbres fruitiers donnant du fruit selon leur espèce et ayant en eux leur semence sur la terre. Et cela fut ainsi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Puis"
          },
          {
            "index": 1,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "dit:"
          },
          {
            "index": 3,
            "rawWord": "Que"
          },
          {
            "index": 4,
            "rawWord": "la"
          },
          {
            "index": 5,
            "rawWord": "terre",
            "conceptId": "earth"
          },
          {
            "index": 6,
            "rawWord": "produise"
          },
          {
            "index": 7,
            "rawWord": "de"
          },
          {
            "index": 8,
            "rawWord": "la"
          },
          {
            "index": 9,
            "rawWord": "verdure,"
          },
          {
            "index": 10,
            "rawWord": "de"
          },
          {
            "index": 11,
            "rawWord": "l'herbe"
          },
          {
            "index": 12,
            "rawWord": "portant"
          },
          {
            "index": 13,
            "rawWord": "de"
          },
          {
            "index": 14,
            "rawWord": "la"
          },
          {
            "index": 15,
            "rawWord": "semence,"
          },
          {
            "index": 16,
            "rawWord": "des"
          },
          {
            "index": 17,
            "rawWord": "arbres"
          },
          {
            "index": 18,
            "rawWord": "fruitiers"
          },
          {
            "index": 19,
            "rawWord": "donnant"
          },
          {
            "index": 20,
            "rawWord": "du"
          },
          {
            "index": 21,
            "rawWord": "fruit"
          },
          {
            "index": 22,
            "rawWord": "selon"
          },
          {
            "index": 23,
            "rawWord": "leur"
          },
          {
            "index": 24,
            "rawWord": "espèce"
          },
          {
            "index": 25,
            "rawWord": "et"
          },
          {
            "index": 26,
            "rawWord": "ayant"
          },
          {
            "index": 27,
            "rawWord": "en"
          },
          {
            "index": 28,
            "rawWord": "eux"
          },
          {
            "index": 29,
            "rawWord": "leur"
          },
          {
            "index": 30,
            "rawWord": "semence"
          },
          {
            "index": 31,
            "rawWord": "sur"
          },
          {
            "index": 32,
            "rawWord": "la"
          },
          {
            "index": 33,
            "rawWord": "terre.",
            "conceptId": "earth"
          },
          {
            "index": 34,
            "rawWord": "Et"
          },
          {
            "index": 35,
            "rawWord": "cela"
          },
          {
            "index": 36,
            "rawWord": "fut"
          },
          {
            "index": 37,
            "rawWord": "ainsi."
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
        "fullText": "E a terra produziu erva, erva dando semente conforme a sua espécie, e a árvore frutífera, cuja semente estava nela conforme a sua espécie; e viu Deus que era bom.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "a"
          },
          {
            "index": 2,
            "rawWord": "terra",
            "conceptId": "earth"
          },
          {
            "index": 3,
            "rawWord": "produziu"
          },
          {
            "index": 4,
            "rawWord": "erva,"
          },
          {
            "index": 5,
            "rawWord": "erva"
          },
          {
            "index": 6,
            "rawWord": "dando"
          },
          {
            "index": 7,
            "rawWord": "semente"
          },
          {
            "index": 8,
            "rawWord": "conforme"
          },
          {
            "index": 9,
            "rawWord": "a"
          },
          {
            "index": 10,
            "rawWord": "sua"
          },
          {
            "index": 11,
            "rawWord": "espécie,"
          },
          {
            "index": 12,
            "rawWord": "e"
          },
          {
            "index": 13,
            "rawWord": "a"
          },
          {
            "index": 14,
            "rawWord": "árvore"
          },
          {
            "index": 15,
            "rawWord": "frutífera,"
          },
          {
            "index": 16,
            "rawWord": "cuja"
          },
          {
            "index": 17,
            "rawWord": "semente"
          },
          {
            "index": 18,
            "rawWord": "estava"
          },
          {
            "index": 19,
            "rawWord": "nela"
          },
          {
            "index": 20,
            "rawWord": "conforme"
          },
          {
            "index": 21,
            "rawWord": "a"
          },
          {
            "index": 22,
            "rawWord": "sua"
          },
          {
            "index": 23,
            "rawWord": "espécie;"
          },
          {
            "index": 24,
            "rawWord": "e"
          },
          {
            "index": 25,
            "rawWord": "viu"
          },
          {
            "index": 26,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 27,
            "rawWord": "que"
          },
          {
            "index": 28,
            "rawWord": "era"
          },
          {
            "index": 29,
            "rawWord": "bom."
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
            "rawWord": "The"
          },
          {
            "index": 1,
            "rawWord": "land"
          },
          {
            "index": 2,
            "rawWord": "produced"
          },
          {
            "index": 3,
            "rawWord": "vegetation:"
          },
          {
            "index": 4,
            "rawWord": "plants"
          },
          {
            "index": 5,
            "rawWord": "bearing"
          },
          {
            "index": 6,
            "rawWord": "seed"
          },
          {
            "index": 7,
            "rawWord": "according"
          },
          {
            "index": 8,
            "rawWord": "to"
          },
          {
            "index": 9,
            "rawWord": "their"
          },
          {
            "index": 10,
            "rawWord": "kinds"
          },
          {
            "index": 11,
            "rawWord": "and"
          },
          {
            "index": 12,
            "rawWord": "trees"
          },
          {
            "index": 13,
            "rawWord": "bearing"
          },
          {
            "index": 14,
            "rawWord": "fruit"
          },
          {
            "index": 15,
            "rawWord": "with"
          },
          {
            "index": 16,
            "rawWord": "seed"
          },
          {
            "index": 17,
            "rawWord": "in"
          },
          {
            "index": 18,
            "rawWord": "it"
          },
          {
            "index": 19,
            "rawWord": "according"
          },
          {
            "index": 20,
            "rawWord": "to"
          },
          {
            "index": 21,
            "rawWord": "their"
          },
          {
            "index": 22,
            "rawWord": "kinds."
          },
          {
            "index": 23,
            "rawWord": "And"
          },
          {
            "index": 24,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 25,
            "rawWord": "saw"
          },
          {
            "index": 26,
            "rawWord": "that"
          },
          {
            "index": 27,
            "rawWord": "it"
          },
          {
            "index": 28,
            "rawWord": "was"
          },
          {
            "index": 29,
            "rawWord": "good."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "地は植物を、すなわち種を生じる草を、それぞれの種類にしたがって、また種のある実を結ぶ木を、それぞれの種類にしたがって生じさせた。神はそれを良しと見られた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "地は植物を、すなわち種を生じる草を、それぞれの種類にしたがって、また種のある実を結ぶ木を、それぞれの種類にしたがって生じさせた。神はそれを良しと見られた。",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "La terre produisit de la verdure, de l'herbe portant de la semence selon son espèce, et des arbres donnant du fruit et ayant en eux leur semence selon leur espèce. Dieu vit que cela était bon.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "La"
          },
          {
            "index": 1,
            "rawWord": "terre",
            "conceptId": "earth"
          },
          {
            "index": 2,
            "rawWord": "produisit"
          },
          {
            "index": 3,
            "rawWord": "de"
          },
          {
            "index": 4,
            "rawWord": "la"
          },
          {
            "index": 5,
            "rawWord": "verdure,"
          },
          {
            "index": 6,
            "rawWord": "de"
          },
          {
            "index": 7,
            "rawWord": "l'herbe"
          },
          {
            "index": 8,
            "rawWord": "portant"
          },
          {
            "index": 9,
            "rawWord": "de"
          },
          {
            "index": 10,
            "rawWord": "la"
          },
          {
            "index": 11,
            "rawWord": "semence"
          },
          {
            "index": 12,
            "rawWord": "selon"
          },
          {
            "index": 13,
            "rawWord": "son"
          },
          {
            "index": 14,
            "rawWord": "espèce,"
          },
          {
            "index": 15,
            "rawWord": "et"
          },
          {
            "index": 16,
            "rawWord": "des"
          },
          {
            "index": 17,
            "rawWord": "arbres"
          },
          {
            "index": 18,
            "rawWord": "donnant"
          },
          {
            "index": 19,
            "rawWord": "du"
          },
          {
            "index": 20,
            "rawWord": "fruit"
          },
          {
            "index": 21,
            "rawWord": "et"
          },
          {
            "index": 22,
            "rawWord": "ayant"
          },
          {
            "index": 23,
            "rawWord": "en"
          },
          {
            "index": 24,
            "rawWord": "eux"
          },
          {
            "index": 25,
            "rawWord": "leur"
          },
          {
            "index": 26,
            "rawWord": "semence"
          },
          {
            "index": 27,
            "rawWord": "selon"
          },
          {
            "index": 28,
            "rawWord": "leur"
          },
          {
            "index": 29,
            "rawWord": "espèce."
          },
          {
            "index": 30,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 31,
            "rawWord": "vit"
          },
          {
            "index": 32,
            "rawWord": "que"
          },
          {
            "index": 33,
            "rawWord": "cela"
          },
          {
            "index": 34,
            "rawWord": "était"
          },
          {
            "index": 35,
            "rawWord": "bon."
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
        "fullText": "E foi a tarde e a manhã, o dia terceiro.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "foi"
          },
          {
            "index": 2,
            "rawWord": "a"
          },
          {
            "index": 3,
            "rawWord": "tarde"
          },
          {
            "index": 4,
            "rawWord": "e"
          },
          {
            "index": 5,
            "rawWord": "a"
          },
          {
            "index": 6,
            "rawWord": "manhã,"
          },
          {
            "index": 7,
            "rawWord": "o"
          },
          {
            "index": 8,
            "rawWord": "dia"
          },
          {
            "index": 9,
            "rawWord": "terceiro."
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "And there was evening, and there was morning—the third day.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "And"
          },
          {
            "index": 1,
            "rawWord": "there"
          },
          {
            "index": 2,
            "rawWord": "was"
          },
          {
            "index": 3,
            "rawWord": "evening,"
          },
          {
            "index": 4,
            "rawWord": "and"
          },
          {
            "index": 5,
            "rawWord": "there"
          },
          {
            "index": 6,
            "rawWord": "was"
          },
          {
            "index": 7,
            "rawWord": "morning—the"
          },
          {
            "index": 8,
            "rawWord": "third"
          },
          {
            "index": 9,
            "rawWord": "day."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "夕があり、朝があった。第三日。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "夕があり、朝があった。第三日。"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Ainsi, il y eut un soir, et il y eut un matin: ce fut le troisième jour.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Ainsi,"
          },
          {
            "index": 1,
            "rawWord": "il"
          },
          {
            "index": 2,
            "rawWord": "y"
          },
          {
            "index": 3,
            "rawWord": "eut"
          },
          {
            "index": 4,
            "rawWord": "un"
          },
          {
            "index": 5,
            "rawWord": "soir,"
          },
          {
            "index": 6,
            "rawWord": "et"
          },
          {
            "index": 7,
            "rawWord": "il"
          },
          {
            "index": 8,
            "rawWord": "y"
          },
          {
            "index": 9,
            "rawWord": "eut"
          },
          {
            "index": 10,
            "rawWord": "un"
          },
          {
            "index": 11,
            "rawWord": "matin:"
          },
          {
            "index": 12,
            "rawWord": "ce"
          },
          {
            "index": 13,
            "rawWord": "fut"
          },
          {
            "index": 14,
            "rawWord": "le"
          },
          {
            "index": 15,
            "rawWord": "troisième"
          },
          {
            "index": 16,
            "rawWord": "jour."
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
        "fullText": "E disse Deus: Haja luminares na expansão dos céus, para haver separação entre o dia e a noite; e sejam eles para sinais e para tempos determinados e para dias e anos.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Haja"
          },
          {
            "index": 4,
            "rawWord": "luminares"
          },
          {
            "index": 5,
            "rawWord": "na"
          },
          {
            "index": 6,
            "rawWord": "expansão"
          },
          {
            "index": 7,
            "rawWord": "dos"
          },
          {
            "index": 8,
            "rawWord": "céus,",
            "conceptId": "heavens"
          },
          {
            "index": 9,
            "rawWord": "para"
          },
          {
            "index": 10,
            "rawWord": "haver"
          },
          {
            "index": 11,
            "rawWord": "separação"
          },
          {
            "index": 12,
            "rawWord": "entre"
          },
          {
            "index": 13,
            "rawWord": "o"
          },
          {
            "index": 14,
            "rawWord": "dia"
          },
          {
            "index": 15,
            "rawWord": "e"
          },
          {
            "index": 16,
            "rawWord": "a"
          },
          {
            "index": 17,
            "rawWord": "noite;"
          },
          {
            "index": 18,
            "rawWord": "e"
          },
          {
            "index": 19,
            "rawWord": "sejam"
          },
          {
            "index": 20,
            "rawWord": "eles"
          },
          {
            "index": 21,
            "rawWord": "para"
          },
          {
            "index": 22,
            "rawWord": "sinais"
          },
          {
            "index": 23,
            "rawWord": "e"
          },
          {
            "index": 24,
            "rawWord": "para"
          },
          {
            "index": 25,
            "rawWord": "tempos"
          },
          {
            "index": 26,
            "rawWord": "determinados"
          },
          {
            "index": 27,
            "rawWord": "e"
          },
          {
            "index": 28,
            "rawWord": "para"
          },
          {
            "index": 29,
            "rawWord": "dias"
          },
          {
            "index": 30,
            "rawWord": "e"
          },
          {
            "index": 31,
            "rawWord": "anos."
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
            "rawWord": "And"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,"
          },
          {
            "index": 3,
            "rawWord": "\"Let"
          },
          {
            "index": 4,
            "rawWord": "there"
          },
          {
            "index": 5,
            "rawWord": "be"
          },
          {
            "index": 6,
            "rawWord": "lights",
            "conceptId": "light"
          },
          {
            "index": 7,
            "rawWord": "in"
          },
          {
            "index": 8,
            "rawWord": "the"
          },
          {
            "index": 9,
            "rawWord": "vault"
          },
          {
            "index": 10,
            "rawWord": "of"
          },
          {
            "index": 11,
            "rawWord": "the"
          },
          {
            "index": 12,
            "rawWord": "sky"
          },
          {
            "index": 13,
            "rawWord": "to"
          },
          {
            "index": 14,
            "rawWord": "separate"
          },
          {
            "index": 15,
            "rawWord": "the"
          },
          {
            "index": 16,
            "rawWord": "day"
          },
          {
            "index": 17,
            "rawWord": "from"
          },
          {
            "index": 18,
            "rawWord": "the"
          },
          {
            "index": 19,
            "rawWord": "night,"
          },
          {
            "index": 20,
            "rawWord": "and"
          },
          {
            "index": 21,
            "rawWord": "let"
          },
          {
            "index": 22,
            "rawWord": "them"
          },
          {
            "index": 23,
            "rawWord": "serve"
          },
          {
            "index": 24,
            "rawWord": "as"
          },
          {
            "index": 25,
            "rawWord": "signs"
          },
          {
            "index": 26,
            "rawWord": "to"
          },
          {
            "index": 27,
            "rawWord": "mark"
          },
          {
            "index": 28,
            "rawWord": "sacred"
          },
          {
            "index": 29,
            "rawWord": "times,"
          },
          {
            "index": 30,
            "rawWord": "and"
          },
          {
            "index": 31,
            "rawWord": "days"
          },
          {
            "index": 32,
            "rawWord": "and"
          },
          {
            "index": 33,
            "rawWord": "years,\""
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「天の大空に光る物があって、昼と夜とを分けよ。季節、日、年のためのしるしとなれ。」",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は仰せられた。「天の大空に光る物があって、昼と夜とを分けよ。季節、日、年のためのしるしとなれ。」",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu dit: Qu'il y ait des luminaires dans l'étendue du ciel, pour séparer le jour d'avec la nuit; que ce soient des signes pour marquer les époques, les jours et les années;",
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
            "rawWord": "Qu'il"
          },
          {
            "index": 3,
            "rawWord": "y"
          },
          {
            "index": 4,
            "rawWord": "ait"
          },
          {
            "index": 5,
            "rawWord": "des"
          },
          {
            "index": 6,
            "rawWord": "luminaires"
          },
          {
            "index": 7,
            "rawWord": "dans"
          },
          {
            "index": 8,
            "rawWord": "l'étendue"
          },
          {
            "index": 9,
            "rawWord": "du"
          },
          {
            "index": 10,
            "rawWord": "ciel,"
          },
          {
            "index": 11,
            "rawWord": "pour"
          },
          {
            "index": 12,
            "rawWord": "séparer"
          },
          {
            "index": 13,
            "rawWord": "le"
          },
          {
            "index": 14,
            "rawWord": "jour"
          },
          {
            "index": 15,
            "rawWord": "d'avec"
          },
          {
            "index": 16,
            "rawWord": "la"
          },
          {
            "index": 17,
            "rawWord": "nuit;"
          },
          {
            "index": 18,
            "rawWord": "que"
          },
          {
            "index": 19,
            "rawWord": "ce"
          },
          {
            "index": 20,
            "rawWord": "soient"
          },
          {
            "index": 21,
            "rawWord": "des"
          },
          {
            "index": 22,
            "rawWord": "signes"
          },
          {
            "index": 23,
            "rawWord": "pour"
          },
          {
            "index": 24,
            "rawWord": "marquer"
          },
          {
            "index": 25,
            "rawWord": "les"
          },
          {
            "index": 26,
            "rawWord": "époques,"
          },
          {
            "index": 27,
            "rawWord": "les"
          },
          {
            "index": 28,
            "rawWord": "jours"
          },
          {
            "index": 29,
            "rawWord": "et"
          },
          {
            "index": 30,
            "rawWord": "les"
          },
          {
            "index": 31,
            "rawWord": "années;"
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
        "fullText": "E sejam para luminares na expansão dos céus, para iluminar a terra; e assim foi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "sejam"
          },
          {
            "index": 2,
            "rawWord": "para"
          },
          {
            "index": 3,
            "rawWord": "luminares"
          },
          {
            "index": 4,
            "rawWord": "na"
          },
          {
            "index": 5,
            "rawWord": "expansão"
          },
          {
            "index": 6,
            "rawWord": "dos"
          },
          {
            "index": 7,
            "rawWord": "céus,",
            "conceptId": "heavens"
          },
          {
            "index": 8,
            "rawWord": "para"
          },
          {
            "index": 9,
            "rawWord": "iluminar"
          },
          {
            "index": 10,
            "rawWord": "a"
          },
          {
            "index": 11,
            "rawWord": "terra;",
            "conceptId": "earth"
          },
          {
            "index": 12,
            "rawWord": "e"
          },
          {
            "index": 13,
            "rawWord": "assim"
          },
          {
            "index": 14,
            "rawWord": "foi."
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
            "rawWord": "\"and"
          },
          {
            "index": 1,
            "rawWord": "let"
          },
          {
            "index": 2,
            "rawWord": "them"
          },
          {
            "index": 3,
            "rawWord": "be"
          },
          {
            "index": 4,
            "rawWord": "lights",
            "conceptId": "light"
          },
          {
            "index": 5,
            "rawWord": "in"
          },
          {
            "index": 6,
            "rawWord": "the"
          },
          {
            "index": 7,
            "rawWord": "vault"
          },
          {
            "index": 8,
            "rawWord": "of"
          },
          {
            "index": 9,
            "rawWord": "the"
          },
          {
            "index": 10,
            "rawWord": "sky"
          },
          {
            "index": 11,
            "rawWord": "to"
          },
          {
            "index": 12,
            "rawWord": "give"
          },
          {
            "index": 13,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 14,
            "rawWord": "on"
          },
          {
            "index": 15,
            "rawWord": "the"
          },
          {
            "index": 16,
            "rawWord": "earth.\"",
            "conceptId": "earth"
          },
          {
            "index": 17,
            "rawWord": "And"
          },
          {
            "index": 18,
            "rawWord": "it"
          },
          {
            "index": 19,
            "rawWord": "was"
          },
          {
            "index": 20,
            "rawWord": "so."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "「それらは天の大空で光る物となり、地の上を照らせ。」そのようになった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "「それらは天の大空で光る物となり、地の上を照らせ。」そのようになった。",
            "conceptId": "heavens"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "et qu'ils servent de luminaires dans l'étendue du ciel, pour éclairer la terre. Et cela fut ainsi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "et"
          },
          {
            "index": 1,
            "rawWord": "qu'ils"
          },
          {
            "index": 2,
            "rawWord": "servent"
          },
          {
            "index": 3,
            "rawWord": "de"
          },
          {
            "index": 4,
            "rawWord": "luminaires"
          },
          {
            "index": 5,
            "rawWord": "dans"
          },
          {
            "index": 6,
            "rawWord": "l'étendue"
          },
          {
            "index": 7,
            "rawWord": "du"
          },
          {
            "index": 8,
            "rawWord": "ciel,"
          },
          {
            "index": 9,
            "rawWord": "pour"
          },
          {
            "index": 10,
            "rawWord": "éclairer"
          },
          {
            "index": 11,
            "rawWord": "la"
          },
          {
            "index": 12,
            "rawWord": "terre.",
            "conceptId": "earth"
          },
          {
            "index": 13,
            "rawWord": "Et"
          },
          {
            "index": 14,
            "rawWord": "cela"
          },
          {
            "index": 15,
            "rawWord": "fut"
          },
          {
            "index": 16,
            "rawWord": "ainsi."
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
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "fez"
          },
          {
            "index": 2,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "os"
          },
          {
            "index": 4,
            "rawWord": "dois"
          },
          {
            "index": 5,
            "rawWord": "grandes"
          },
          {
            "index": 6,
            "rawWord": "luminares:"
          },
          {
            "index": 7,
            "rawWord": "o"
          },
          {
            "index": 8,
            "rawWord": "luminar"
          },
          {
            "index": 9,
            "rawWord": "maior"
          },
          {
            "index": 10,
            "rawWord": "para"
          },
          {
            "index": 11,
            "rawWord": "governar"
          },
          {
            "index": 12,
            "rawWord": "o"
          },
          {
            "index": 13,
            "rawWord": "dia,"
          },
          {
            "index": 14,
            "rawWord": "e"
          },
          {
            "index": 15,
            "rawWord": "o"
          },
          {
            "index": 16,
            "rawWord": "luminar"
          },
          {
            "index": 17,
            "rawWord": "menor"
          },
          {
            "index": 18,
            "rawWord": "para"
          },
          {
            "index": 19,
            "rawWord": "governar"
          },
          {
            "index": 20,
            "rawWord": "a"
          },
          {
            "index": 21,
            "rawWord": "noite;"
          },
          {
            "index": 22,
            "rawWord": "e"
          },
          {
            "index": 23,
            "rawWord": "fez"
          },
          {
            "index": 24,
            "rawWord": "as"
          },
          {
            "index": 25,
            "rawWord": "estrelas."
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "God made two great lights—the greater light to govern the day and the lesser light to govern the night. He also made the stars.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "made"
          },
          {
            "index": 2,
            "rawWord": "two"
          },
          {
            "index": 3,
            "rawWord": "great"
          },
          {
            "index": 4,
            "rawWord": "lights—the",
            "conceptId": "light"
          },
          {
            "index": 5,
            "rawWord": "greater"
          },
          {
            "index": 6,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 7,
            "rawWord": "to"
          },
          {
            "index": 8,
            "rawWord": "govern"
          },
          {
            "index": 9,
            "rawWord": "the"
          },
          {
            "index": 10,
            "rawWord": "day"
          },
          {
            "index": 11,
            "rawWord": "and"
          },
          {
            "index": 12,
            "rawWord": "the"
          },
          {
            "index": 13,
            "rawWord": "lesser"
          },
          {
            "index": 14,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 15,
            "rawWord": "to"
          },
          {
            "index": 16,
            "rawWord": "govern"
          },
          {
            "index": 17,
            "rawWord": "the"
          },
          {
            "index": 18,
            "rawWord": "night."
          },
          {
            "index": 19,
            "rawWord": "He"
          },
          {
            "index": 20,
            "rawWord": "also"
          },
          {
            "index": 21,
            "rawWord": "made"
          },
          {
            "index": 22,
            "rawWord": "the"
          },
          {
            "index": 23,
            "rawWord": "stars."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は二つの大きな光る物を造られた。大きいほうの光る物には昼を司らせ、小さいほうの光る物には夜を司らせられた。また星を造られた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は二つの大きな光る物を造られた。大きいほうの光る物には昼を司らせ、小さいほうの光る物には夜を司らせられた。また星を造られた。",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu fit les deux grands luminaires, le plus grand luminaire pour présider au jour, et le plus petit luminaire pour présider à la nuit; il fit aussi les étoiles.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "fit"
          },
          {
            "index": 2,
            "rawWord": "les"
          },
          {
            "index": 3,
            "rawWord": "deux"
          },
          {
            "index": 4,
            "rawWord": "grands"
          },
          {
            "index": 5,
            "rawWord": "luminaires,"
          },
          {
            "index": 6,
            "rawWord": "le"
          },
          {
            "index": 7,
            "rawWord": "plus"
          },
          {
            "index": 8,
            "rawWord": "grand"
          },
          {
            "index": 9,
            "rawWord": "luminaire"
          },
          {
            "index": 10,
            "rawWord": "pour"
          },
          {
            "index": 11,
            "rawWord": "présider"
          },
          {
            "index": 12,
            "rawWord": "au"
          },
          {
            "index": 13,
            "rawWord": "jour,"
          },
          {
            "index": 14,
            "rawWord": "et"
          },
          {
            "index": 15,
            "rawWord": "le"
          },
          {
            "index": 16,
            "rawWord": "plus"
          },
          {
            "index": 17,
            "rawWord": "petit"
          },
          {
            "index": 18,
            "rawWord": "luminaire"
          },
          {
            "index": 19,
            "rawWord": "pour"
          },
          {
            "index": 20,
            "rawWord": "présider"
          },
          {
            "index": 21,
            "rawWord": "à"
          },
          {
            "index": 22,
            "rawWord": "la"
          },
          {
            "index": 23,
            "rawWord": "nuit;"
          },
          {
            "index": 24,
            "rawWord": "il"
          },
          {
            "index": 25,
            "rawWord": "fit"
          },
          {
            "index": 26,
            "rawWord": "aussi"
          },
          {
            "index": 27,
            "rawWord": "les"
          },
          {
            "index": 28,
            "rawWord": "étoiles."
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
        "fullText": "E Deus os pôs na expansão dos céus para iluminar a terra,",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "os"
          },
          {
            "index": 3,
            "rawWord": "pôs"
          },
          {
            "index": 4,
            "rawWord": "na"
          },
          {
            "index": 5,
            "rawWord": "expansão"
          },
          {
            "index": 6,
            "rawWord": "dos"
          },
          {
            "index": 7,
            "rawWord": "céus",
            "conceptId": "heavens"
          },
          {
            "index": 8,
            "rawWord": "para"
          },
          {
            "index": 9,
            "rawWord": "iluminar"
          },
          {
            "index": 10,
            "rawWord": "a"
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
            "rawWord": "set"
          },
          {
            "index": 2,
            "rawWord": "them"
          },
          {
            "index": 3,
            "rawWord": "in"
          },
          {
            "index": 4,
            "rawWord": "the"
          },
          {
            "index": 5,
            "rawWord": "vault"
          },
          {
            "index": 6,
            "rawWord": "of"
          },
          {
            "index": 7,
            "rawWord": "the"
          },
          {
            "index": 8,
            "rawWord": "sky"
          },
          {
            "index": 9,
            "rawWord": "to"
          },
          {
            "index": 10,
            "rawWord": "give"
          },
          {
            "index": 11,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 12,
            "rawWord": "on"
          },
          {
            "index": 13,
            "rawWord": "the"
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
        "versionName": "新改訳",
        "fullText": "神はそれらを天の大空に置き、地の上を照らさせ、",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神はそれらを天の大空に置き、地の上を照らさせ、",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu les plaça dans l'étendue du ciel, pour éclairer la terre,",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "les"
          },
          {
            "index": 2,
            "rawWord": "plaça"
          },
          {
            "index": 3,
            "rawWord": "dans"
          },
          {
            "index": 4,
            "rawWord": "l'étendue"
          },
          {
            "index": 5,
            "rawWord": "du"
          },
          {
            "index": 6,
            "rawWord": "ciel,"
          },
          {
            "index": 7,
            "rawWord": "pour"
          },
          {
            "index": 8,
            "rawWord": "éclairer"
          },
          {
            "index": 9,
            "rawWord": "la"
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
        "fullText": "E para governar o dia e a noite, e para fazer separação entre a luz e as trevas; e viu Deus que era bom.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "para"
          },
          {
            "index": 2,
            "rawWord": "governar"
          },
          {
            "index": 3,
            "rawWord": "o"
          },
          {
            "index": 4,
            "rawWord": "dia"
          },
          {
            "index": 5,
            "rawWord": "e"
          },
          {
            "index": 6,
            "rawWord": "a"
          },
          {
            "index": 7,
            "rawWord": "noite,"
          },
          {
            "index": 8,
            "rawWord": "e"
          },
          {
            "index": 9,
            "rawWord": "para"
          },
          {
            "index": 10,
            "rawWord": "fazer"
          },
          {
            "index": 11,
            "rawWord": "separação"
          },
          {
            "index": 12,
            "rawWord": "entre"
          },
          {
            "index": 13,
            "rawWord": "a"
          },
          {
            "index": 14,
            "rawWord": "luz",
            "conceptId": "light"
          },
          {
            "index": 15,
            "rawWord": "e"
          },
          {
            "index": 16,
            "rawWord": "as"
          },
          {
            "index": 17,
            "rawWord": "trevas;"
          },
          {
            "index": 18,
            "rawWord": "e"
          },
          {
            "index": 19,
            "rawWord": "viu"
          },
          {
            "index": 20,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 21,
            "rawWord": "que"
          },
          {
            "index": 22,
            "rawWord": "era"
          },
          {
            "index": 23,
            "rawWord": "bom."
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
            "rawWord": "to"
          },
          {
            "index": 1,
            "rawWord": "govern"
          },
          {
            "index": 2,
            "rawWord": "the"
          },
          {
            "index": 3,
            "rawWord": "day"
          },
          {
            "index": 4,
            "rawWord": "and"
          },
          {
            "index": 5,
            "rawWord": "the"
          },
          {
            "index": 6,
            "rawWord": "night,"
          },
          {
            "index": 7,
            "rawWord": "and"
          },
          {
            "index": 8,
            "rawWord": "to"
          },
          {
            "index": 9,
            "rawWord": "separate"
          },
          {
            "index": 10,
            "rawWord": "light",
            "conceptId": "light"
          },
          {
            "index": 11,
            "rawWord": "from"
          },
          {
            "index": 12,
            "rawWord": "darkness."
          },
          {
            "index": 13,
            "rawWord": "And"
          },
          {
            "index": 14,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 15,
            "rawWord": "saw"
          },
          {
            "index": 16,
            "rawWord": "that"
          },
          {
            "index": 17,
            "rawWord": "it"
          },
          {
            "index": 18,
            "rawWord": "was"
          },
          {
            "index": 19,
            "rawWord": "good."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "昼と夜とを司らせ、光とやみとを分けさせられた。神はそれを良しと見られた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "昼と夜とを司らせ、光とやみとを分けさせられた。神はそれを良しと見られた。",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "pour présider au jour et à la nuit, et pour séparer la lumière d'avec les ténèbres. Dieu vit que cela était bon.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "pour"
          },
          {
            "index": 1,
            "rawWord": "présider"
          },
          {
            "index": 2,
            "rawWord": "au"
          },
          {
            "index": 3,
            "rawWord": "jour"
          },
          {
            "index": 4,
            "rawWord": "et"
          },
          {
            "index": 5,
            "rawWord": "à"
          },
          {
            "index": 6,
            "rawWord": "la"
          },
          {
            "index": 7,
            "rawWord": "nuit,"
          },
          {
            "index": 8,
            "rawWord": "et"
          },
          {
            "index": 9,
            "rawWord": "pour"
          },
          {
            "index": 10,
            "rawWord": "séparer"
          },
          {
            "index": 11,
            "rawWord": "la"
          },
          {
            "index": 12,
            "rawWord": "lumière",
            "conceptId": "light"
          },
          {
            "index": 13,
            "rawWord": "d'avec"
          },
          {
            "index": 14,
            "rawWord": "les"
          },
          {
            "index": 15,
            "rawWord": "ténèbres."
          },
          {
            "index": 16,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 17,
            "rawWord": "vit"
          },
          {
            "index": 18,
            "rawWord": "que"
          },
          {
            "index": 19,
            "rawWord": "cela"
          },
          {
            "index": 20,
            "rawWord": "était"
          },
          {
            "index": 21,
            "rawWord": "bon."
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
        "fullText": "E foi a tarde e a manhã, o dia quarto.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "foi"
          },
          {
            "index": 2,
            "rawWord": "a"
          },
          {
            "index": 3,
            "rawWord": "tarde"
          },
          {
            "index": 4,
            "rawWord": "e"
          },
          {
            "index": 5,
            "rawWord": "a"
          },
          {
            "index": 6,
            "rawWord": "manhã,"
          },
          {
            "index": 7,
            "rawWord": "o"
          },
          {
            "index": 8,
            "rawWord": "dia"
          },
          {
            "index": 9,
            "rawWord": "quarto."
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "And there was evening, and there was morning—the fourth day.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "And"
          },
          {
            "index": 1,
            "rawWord": "there"
          },
          {
            "index": 2,
            "rawWord": "was"
          },
          {
            "index": 3,
            "rawWord": "evening,"
          },
          {
            "index": 4,
            "rawWord": "and"
          },
          {
            "index": 5,
            "rawWord": "there"
          },
          {
            "index": 6,
            "rawWord": "was"
          },
          {
            "index": 7,
            "rawWord": "morning—the"
          },
          {
            "index": 8,
            "rawWord": "fourth"
          },
          {
            "index": 9,
            "rawWord": "day."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "夕があり、朝があった。第四日。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "夕があり、朝があった。第四日。"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Ainsi, il y eut un soir, et il y eut un matin: ce fut le quatrième jour.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Ainsi,"
          },
          {
            "index": 1,
            "rawWord": "il"
          },
          {
            "index": 2,
            "rawWord": "y"
          },
          {
            "index": 3,
            "rawWord": "eut"
          },
          {
            "index": 4,
            "rawWord": "un"
          },
          {
            "index": 5,
            "rawWord": "soir,"
          },
          {
            "index": 6,
            "rawWord": "et"
          },
          {
            "index": 7,
            "rawWord": "il"
          },
          {
            "index": 8,
            "rawWord": "y"
          },
          {
            "index": 9,
            "rawWord": "eut"
          },
          {
            "index": 10,
            "rawWord": "un"
          },
          {
            "index": 11,
            "rawWord": "matin:"
          },
          {
            "index": 12,
            "rawWord": "ce"
          },
          {
            "index": 13,
            "rawWord": "fut"
          },
          {
            "index": 14,
            "rawWord": "le"
          },
          {
            "index": 15,
            "rawWord": "quatrième"
          },
          {
            "index": 16,
            "rawWord": "jour."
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
        "fullText": "E disse Deus: Produzam as águas abundantemente seres viventes; e voem as aves sobre a terra, expostas na expansão dos céus.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Produzam"
          },
          {
            "index": 4,
            "rawWord": "as"
          },
          {
            "index": 5,
            "rawWord": "águas"
          },
          {
            "index": 6,
            "rawWord": "abundantemente"
          },
          {
            "index": 7,
            "rawWord": "seres"
          },
          {
            "index": 8,
            "rawWord": "viventes;"
          },
          {
            "index": 9,
            "rawWord": "e"
          },
          {
            "index": 10,
            "rawWord": "voem"
          },
          {
            "index": 11,
            "rawWord": "as"
          },
          {
            "index": 12,
            "rawWord": "aves"
          },
          {
            "index": 13,
            "rawWord": "sobre"
          },
          {
            "index": 14,
            "rawWord": "a"
          },
          {
            "index": 15,
            "rawWord": "terra,",
            "conceptId": "earth"
          },
          {
            "index": 16,
            "rawWord": "expostas"
          },
          {
            "index": 17,
            "rawWord": "na"
          },
          {
            "index": 18,
            "rawWord": "expansão"
          },
          {
            "index": 19,
            "rawWord": "dos"
          },
          {
            "index": 20,
            "rawWord": "céus.",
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
            "rawWord": "And"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,"
          },
          {
            "index": 3,
            "rawWord": "\"Let"
          },
          {
            "index": 4,
            "rawWord": "the"
          },
          {
            "index": 5,
            "rawWord": "water"
          },
          {
            "index": 6,
            "rawWord": "teem"
          },
          {
            "index": 7,
            "rawWord": "with"
          },
          {
            "index": 8,
            "rawWord": "living"
          },
          {
            "index": 9,
            "rawWord": "creatures,"
          },
          {
            "index": 10,
            "rawWord": "and"
          },
          {
            "index": 11,
            "rawWord": "let"
          },
          {
            "index": 12,
            "rawWord": "birds"
          },
          {
            "index": 13,
            "rawWord": "fly"
          },
          {
            "index": 14,
            "rawWord": "above"
          },
          {
            "index": 15,
            "rawWord": "the"
          },
          {
            "index": 16,
            "rawWord": "earth",
            "conceptId": "earth"
          },
          {
            "index": 17,
            "rawWord": "across"
          },
          {
            "index": 18,
            "rawWord": "the"
          },
          {
            "index": 19,
            "rawWord": "vault"
          },
          {
            "index": 20,
            "rawWord": "of"
          },
          {
            "index": 21,
            "rawWord": "the"
          },
          {
            "index": 22,
            "rawWord": "sky.\""
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「水は生き物の群れを群がり生じさせよ。鳥は地の上、天の大空を飛べ。」",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は仰せられた。「水は生き物の群れを群がり生じさせよ。鳥は地の上、天の大空を飛べ。」",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu dit: Que les eaux produisent en abondance des animaux vivants, et que des oiseaux volent sur la terre vers l'étendue du ciel.",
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
            "rawWord": "Que"
          },
          {
            "index": 3,
            "rawWord": "les"
          },
          {
            "index": 4,
            "rawWord": "eaux"
          },
          {
            "index": 5,
            "rawWord": "produisent"
          },
          {
            "index": 6,
            "rawWord": "en"
          },
          {
            "index": 7,
            "rawWord": "abondance"
          },
          {
            "index": 8,
            "rawWord": "des"
          },
          {
            "index": 9,
            "rawWord": "animaux"
          },
          {
            "index": 10,
            "rawWord": "vivants,"
          },
          {
            "index": 11,
            "rawWord": "et"
          },
          {
            "index": 12,
            "rawWord": "que"
          },
          {
            "index": 13,
            "rawWord": "des"
          },
          {
            "index": 14,
            "rawWord": "oiseaux"
          },
          {
            "index": 15,
            "rawWord": "volent"
          },
          {
            "index": 16,
            "rawWord": "sur"
          },
          {
            "index": 17,
            "rawWord": "la"
          },
          {
            "index": 18,
            "rawWord": "terre",
            "conceptId": "earth"
          },
          {
            "index": 19,
            "rawWord": "vers"
          },
          {
            "index": 20,
            "rawWord": "l'étendue"
          },
          {
            "index": 21,
            "rawWord": "du"
          },
          {
            "index": 22,
            "rawWord": "ciel."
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
        "fullText": "E Deus criou as grandes baleias, e todo o ser vivo que se move, que as águas produziram abundantemente segundo as suas espécies; e toda a ave de asas segundo a sua espécie; e viu Deus que era bom.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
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
            "rawWord": "as"
          },
          {
            "index": 4,
            "rawWord": "grandes"
          },
          {
            "index": 5,
            "rawWord": "baleias,"
          },
          {
            "index": 6,
            "rawWord": "e"
          },
          {
            "index": 7,
            "rawWord": "todo"
          },
          {
            "index": 8,
            "rawWord": "o"
          },
          {
            "index": 9,
            "rawWord": "ser"
          },
          {
            "index": 10,
            "rawWord": "vivo"
          },
          {
            "index": 11,
            "rawWord": "que"
          },
          {
            "index": 12,
            "rawWord": "se"
          },
          {
            "index": 13,
            "rawWord": "move,"
          },
          {
            "index": 14,
            "rawWord": "que"
          },
          {
            "index": 15,
            "rawWord": "as"
          },
          {
            "index": 16,
            "rawWord": "águas"
          },
          {
            "index": 17,
            "rawWord": "produziram"
          },
          {
            "index": 18,
            "rawWord": "abundantemente"
          },
          {
            "index": 19,
            "rawWord": "segundo"
          },
          {
            "index": 20,
            "rawWord": "as"
          },
          {
            "index": 21,
            "rawWord": "suas"
          },
          {
            "index": 22,
            "rawWord": "espécies;"
          },
          {
            "index": 23,
            "rawWord": "e"
          },
          {
            "index": 24,
            "rawWord": "toda"
          },
          {
            "index": 25,
            "rawWord": "a"
          },
          {
            "index": 26,
            "rawWord": "ave"
          },
          {
            "index": 27,
            "rawWord": "de"
          },
          {
            "index": 28,
            "rawWord": "asas"
          },
          {
            "index": 29,
            "rawWord": "segundo"
          },
          {
            "index": 30,
            "rawWord": "a"
          },
          {
            "index": 31,
            "rawWord": "sua"
          },
          {
            "index": 32,
            "rawWord": "espécie;"
          },
          {
            "index": 33,
            "rawWord": "e"
          },
          {
            "index": 34,
            "rawWord": "viu"
          },
          {
            "index": 35,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 36,
            "rawWord": "que"
          },
          {
            "index": 37,
            "rawWord": "era"
          },
          {
            "index": 38,
            "rawWord": "bom."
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
            "rawWord": "So"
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
            "rawWord": "the"
          },
          {
            "index": 4,
            "rawWord": "great"
          },
          {
            "index": 5,
            "rawWord": "creatures"
          },
          {
            "index": 6,
            "rawWord": "of"
          },
          {
            "index": 7,
            "rawWord": "the"
          },
          {
            "index": 8,
            "rawWord": "sea"
          },
          {
            "index": 9,
            "rawWord": "and"
          },
          {
            "index": 10,
            "rawWord": "every"
          },
          {
            "index": 11,
            "rawWord": "living"
          },
          {
            "index": 12,
            "rawWord": "thing"
          },
          {
            "index": 13,
            "rawWord": "with"
          },
          {
            "index": 14,
            "rawWord": "which"
          },
          {
            "index": 15,
            "rawWord": "the"
          },
          {
            "index": 16,
            "rawWord": "water"
          },
          {
            "index": 17,
            "rawWord": "teems"
          },
          {
            "index": 18,
            "rawWord": "and"
          },
          {
            "index": 19,
            "rawWord": "that"
          },
          {
            "index": 20,
            "rawWord": "moves"
          },
          {
            "index": 21,
            "rawWord": "about"
          },
          {
            "index": 22,
            "rawWord": "in"
          },
          {
            "index": 23,
            "rawWord": "it,"
          },
          {
            "index": 24,
            "rawWord": "according"
          },
          {
            "index": 25,
            "rawWord": "to"
          },
          {
            "index": 26,
            "rawWord": "their"
          },
          {
            "index": 27,
            "rawWord": "kinds,"
          },
          {
            "index": 28,
            "rawWord": "and"
          },
          {
            "index": 29,
            "rawWord": "every"
          },
          {
            "index": 30,
            "rawWord": "winged"
          },
          {
            "index": 31,
            "rawWord": "bird"
          },
          {
            "index": 32,
            "rawWord": "according"
          },
          {
            "index": 33,
            "rawWord": "to"
          },
          {
            "index": 34,
            "rawWord": "its"
          },
          {
            "index": 35,
            "rawWord": "kind."
          },
          {
            "index": 36,
            "rawWord": "And"
          },
          {
            "index": 37,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 38,
            "rawWord": "saw"
          },
          {
            "index": 39,
            "rawWord": "that"
          },
          {
            "index": 40,
            "rawWord": "it"
          },
          {
            "index": 41,
            "rawWord": "was"
          },
          {
            "index": 42,
            "rawWord": "good."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は大きな海の獣と、水に群がるすべての動く生き物とを、それぞれの種類にしたがって創造し、また翼のあるすべての鳥を、それぞれの種類にしたがって創造された。神はそれを良しと見られた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は大きな海の獣と、水に群がるすべての動く生き物とを、それぞれの種類にしたがって創造し、また翼のあるすべての鳥を、それぞれの種類にしたがって創造された。神はそれを良しと見られた。",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu créa les grands poissons et tous les animaux vivants qui se meuvent et que les eaux produisirent en abondance selon leurs espèces; il créa aussi tout oiseau ailé selon son espèce. Dieu vit que cela était bon.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "créa",
            "conceptId": "created"
          },
          {
            "index": 2,
            "rawWord": "les"
          },
          {
            "index": 3,
            "rawWord": "grands"
          },
          {
            "index": 4,
            "rawWord": "poissons"
          },
          {
            "index": 5,
            "rawWord": "et"
          },
          {
            "index": 6,
            "rawWord": "tous"
          },
          {
            "index": 7,
            "rawWord": "les"
          },
          {
            "index": 8,
            "rawWord": "animaux"
          },
          {
            "index": 9,
            "rawWord": "vivants"
          },
          {
            "index": 10,
            "rawWord": "qui"
          },
          {
            "index": 11,
            "rawWord": "se"
          },
          {
            "index": 12,
            "rawWord": "meuvent"
          },
          {
            "index": 13,
            "rawWord": "et"
          },
          {
            "index": 14,
            "rawWord": "que"
          },
          {
            "index": 15,
            "rawWord": "les"
          },
          {
            "index": 16,
            "rawWord": "eaux"
          },
          {
            "index": 17,
            "rawWord": "produisirent"
          },
          {
            "index": 18,
            "rawWord": "en"
          },
          {
            "index": 19,
            "rawWord": "abondance"
          },
          {
            "index": 20,
            "rawWord": "selon"
          },
          {
            "index": 21,
            "rawWord": "leurs"
          },
          {
            "index": 22,
            "rawWord": "espèces;"
          },
          {
            "index": 23,
            "rawWord": "il"
          },
          {
            "index": 24,
            "rawWord": "créa",
            "conceptId": "created"
          },
          {
            "index": 25,
            "rawWord": "aussi"
          },
          {
            "index": 26,
            "rawWord": "tout"
          },
          {
            "index": 27,
            "rawWord": "oiseau"
          },
          {
            "index": 28,
            "rawWord": "ailé"
          },
          {
            "index": 29,
            "rawWord": "selon"
          },
          {
            "index": 30,
            "rawWord": "son"
          },
          {
            "index": 31,
            "rawWord": "espèce."
          },
          {
            "index": 32,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 33,
            "rawWord": "vit"
          },
          {
            "index": 34,
            "rawWord": "que"
          },
          {
            "index": 35,
            "rawWord": "cela"
          },
          {
            "index": 36,
            "rawWord": "était"
          },
          {
            "index": 37,
            "rawWord": "bon."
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
        "fullText": "E Deus os abençoou, dizendo: Frutificai e multiplicai-vos, e enchei as águas nos mares; e as aves se multipliquem na terra.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "os"
          },
          {
            "index": 3,
            "rawWord": "abençoou,"
          },
          {
            "index": 4,
            "rawWord": "dizendo:"
          },
          {
            "index": 5,
            "rawWord": "Frutificai"
          },
          {
            "index": 6,
            "rawWord": "e"
          },
          {
            "index": 7,
            "rawWord": "multiplicai-vos,"
          },
          {
            "index": 8,
            "rawWord": "e"
          },
          {
            "index": 9,
            "rawWord": "enchei"
          },
          {
            "index": 10,
            "rawWord": "as"
          },
          {
            "index": 11,
            "rawWord": "águas"
          },
          {
            "index": 12,
            "rawWord": "nos"
          },
          {
            "index": 13,
            "rawWord": "mares;"
          },
          {
            "index": 14,
            "rawWord": "e"
          },
          {
            "index": 15,
            "rawWord": "as"
          },
          {
            "index": 16,
            "rawWord": "aves"
          },
          {
            "index": 17,
            "rawWord": "se"
          },
          {
            "index": 18,
            "rawWord": "multipliquem"
          },
          {
            "index": 19,
            "rawWord": "na"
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
            "rawWord": "blessed"
          },
          {
            "index": 2,
            "rawWord": "them"
          },
          {
            "index": 3,
            "rawWord": "and"
          },
          {
            "index": 4,
            "rawWord": "said,"
          },
          {
            "index": 5,
            "rawWord": "\"Be"
          },
          {
            "index": 6,
            "rawWord": "fruitful"
          },
          {
            "index": 7,
            "rawWord": "and"
          },
          {
            "index": 8,
            "rawWord": "increase"
          },
          {
            "index": 9,
            "rawWord": "in"
          },
          {
            "index": 10,
            "rawWord": "number"
          },
          {
            "index": 11,
            "rawWord": "and"
          },
          {
            "index": 12,
            "rawWord": "fill"
          },
          {
            "index": 13,
            "rawWord": "the"
          },
          {
            "index": 14,
            "rawWord": "water"
          },
          {
            "index": 15,
            "rawWord": "in"
          },
          {
            "index": 16,
            "rawWord": "the"
          },
          {
            "index": 17,
            "rawWord": "seas,"
          },
          {
            "index": 18,
            "rawWord": "and"
          },
          {
            "index": 19,
            "rawWord": "let"
          },
          {
            "index": 20,
            "rawWord": "the"
          },
          {
            "index": 21,
            "rawWord": "birds"
          },
          {
            "index": 22,
            "rawWord": "increase"
          },
          {
            "index": 23,
            "rawWord": "on"
          },
          {
            "index": 24,
            "rawWord": "the"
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
        "versionName": "新改訳",
        "fullText": "神はそれらを祝福して仰せられた。「生めよ、増えよ、海の水に満ちよ。鳥は地に増えよ。」",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神はそれらを祝福して仰せられた。「生めよ、増えよ、海の水に満ちよ。鳥は地に増えよ。」",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu les bénit, en disant: Soyez féconds, multipliez, et remplissez les eaux des mers; et que les oiseaux multiplient sur la terre.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "les"
          },
          {
            "index": 2,
            "rawWord": "bénit,"
          },
          {
            "index": 3,
            "rawWord": "en"
          },
          {
            "index": 4,
            "rawWord": "disant:"
          },
          {
            "index": 5,
            "rawWord": "Soyez"
          },
          {
            "index": 6,
            "rawWord": "féconds,"
          },
          {
            "index": 7,
            "rawWord": "multipliez,"
          },
          {
            "index": 8,
            "rawWord": "et"
          },
          {
            "index": 9,
            "rawWord": "remplissez"
          },
          {
            "index": 10,
            "rawWord": "les"
          },
          {
            "index": 11,
            "rawWord": "eaux"
          },
          {
            "index": 12,
            "rawWord": "des"
          },
          {
            "index": 13,
            "rawWord": "mers;"
          },
          {
            "index": 14,
            "rawWord": "et"
          },
          {
            "index": 15,
            "rawWord": "que"
          },
          {
            "index": 16,
            "rawWord": "les"
          },
          {
            "index": 17,
            "rawWord": "oiseaux"
          },
          {
            "index": 18,
            "rawWord": "multiplient"
          },
          {
            "index": 19,
            "rawWord": "sur"
          },
          {
            "index": 20,
            "rawWord": "la"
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
        "fullText": "E foi a tarde e a manhã, o dia quinto.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "foi"
          },
          {
            "index": 2,
            "rawWord": "a"
          },
          {
            "index": 3,
            "rawWord": "tarde"
          },
          {
            "index": 4,
            "rawWord": "e"
          },
          {
            "index": 5,
            "rawWord": "a"
          },
          {
            "index": 6,
            "rawWord": "manhã,"
          },
          {
            "index": 7,
            "rawWord": "o"
          },
          {
            "index": 8,
            "rawWord": "dia"
          },
          {
            "index": 9,
            "rawWord": "quinto."
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "And there was evening, and there was morning—the fifth day.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "And"
          },
          {
            "index": 1,
            "rawWord": "there"
          },
          {
            "index": 2,
            "rawWord": "was"
          },
          {
            "index": 3,
            "rawWord": "evening,"
          },
          {
            "index": 4,
            "rawWord": "and"
          },
          {
            "index": 5,
            "rawWord": "there"
          },
          {
            "index": 6,
            "rawWord": "was"
          },
          {
            "index": 7,
            "rawWord": "morning—the"
          },
          {
            "index": 8,
            "rawWord": "fifth"
          },
          {
            "index": 9,
            "rawWord": "day."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "夕があり、朝があった。第五日。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "夕があり、朝があった。第五日。"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Ainsi, il y eut un soir, et il y eut un matin: ce fut le cinquième jour.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Ainsi,"
          },
          {
            "index": 1,
            "rawWord": "il"
          },
          {
            "index": 2,
            "rawWord": "y"
          },
          {
            "index": 3,
            "rawWord": "eut"
          },
          {
            "index": 4,
            "rawWord": "un"
          },
          {
            "index": 5,
            "rawWord": "soir,"
          },
          {
            "index": 6,
            "rawWord": "et"
          },
          {
            "index": 7,
            "rawWord": "il"
          },
          {
            "index": 8,
            "rawWord": "y"
          },
          {
            "index": 9,
            "rawWord": "eut"
          },
          {
            "index": 10,
            "rawWord": "un"
          },
          {
            "index": 11,
            "rawWord": "matin:"
          },
          {
            "index": 12,
            "rawWord": "ce"
          },
          {
            "index": 13,
            "rawWord": "fut"
          },
          {
            "index": 14,
            "rawWord": "le"
          },
          {
            "index": 15,
            "rawWord": "cinquième"
          },
          {
            "index": 16,
            "rawWord": "jour."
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
        "fullText": "E disse Deus: Produza a terra seres viventes segundo a sua espécie; gado, e répteis e feras da terra segundo a sua espécie; e assim foi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Produza"
          },
          {
            "index": 4,
            "rawWord": "a"
          },
          {
            "index": 5,
            "rawWord": "terra",
            "conceptId": "earth"
          },
          {
            "index": 6,
            "rawWord": "seres"
          },
          {
            "index": 7,
            "rawWord": "viventes"
          },
          {
            "index": 8,
            "rawWord": "segundo"
          },
          {
            "index": 9,
            "rawWord": "a"
          },
          {
            "index": 10,
            "rawWord": "sua"
          },
          {
            "index": 11,
            "rawWord": "espécie;"
          },
          {
            "index": 12,
            "rawWord": "gado,"
          },
          {
            "index": 13,
            "rawWord": "e"
          },
          {
            "index": 14,
            "rawWord": "répteis"
          },
          {
            "index": 15,
            "rawWord": "e"
          },
          {
            "index": 16,
            "rawWord": "feras"
          },
          {
            "index": 17,
            "rawWord": "da"
          },
          {
            "index": 18,
            "rawWord": "terra",
            "conceptId": "earth"
          },
          {
            "index": 19,
            "rawWord": "segundo"
          },
          {
            "index": 20,
            "rawWord": "a"
          },
          {
            "index": 21,
            "rawWord": "sua"
          },
          {
            "index": 22,
            "rawWord": "espécie;"
          },
          {
            "index": 23,
            "rawWord": "e"
          },
          {
            "index": 24,
            "rawWord": "assim"
          },
          {
            "index": 25,
            "rawWord": "foi."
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
            "rawWord": "And"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,"
          },
          {
            "index": 3,
            "rawWord": "\"Let"
          },
          {
            "index": 4,
            "rawWord": "the"
          },
          {
            "index": 5,
            "rawWord": "land"
          },
          {
            "index": 6,
            "rawWord": "produce"
          },
          {
            "index": 7,
            "rawWord": "living"
          },
          {
            "index": 8,
            "rawWord": "creatures"
          },
          {
            "index": 9,
            "rawWord": "according"
          },
          {
            "index": 10,
            "rawWord": "to"
          },
          {
            "index": 11,
            "rawWord": "their"
          },
          {
            "index": 12,
            "rawWord": "kinds:"
          },
          {
            "index": 13,
            "rawWord": "the"
          },
          {
            "index": 14,
            "rawWord": "livestock,"
          },
          {
            "index": 15,
            "rawWord": "the"
          },
          {
            "index": 16,
            "rawWord": "creatures"
          },
          {
            "index": 17,
            "rawWord": "that"
          },
          {
            "index": 18,
            "rawWord": "move"
          },
          {
            "index": 19,
            "rawWord": "along"
          },
          {
            "index": 20,
            "rawWord": "the"
          },
          {
            "index": 21,
            "rawWord": "ground,"
          },
          {
            "index": 22,
            "rawWord": "and"
          },
          {
            "index": 23,
            "rawWord": "the"
          },
          {
            "index": 24,
            "rawWord": "wild"
          },
          {
            "index": 25,
            "rawWord": "animals,"
          },
          {
            "index": 26,
            "rawWord": "each"
          },
          {
            "index": 27,
            "rawWord": "according"
          },
          {
            "index": 28,
            "rawWord": "to"
          },
          {
            "index": 29,
            "rawWord": "its"
          },
          {
            "index": 30,
            "rawWord": "kind.\""
          },
          {
            "index": 31,
            "rawWord": "And"
          },
          {
            "index": 32,
            "rawWord": "it"
          },
          {
            "index": 33,
            "rawWord": "was"
          },
          {
            "index": 34,
            "rawWord": "so."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「地は生き物を、家畜や、はうもの、地の獣を、それぞれの種類にしたがって生ぜよ。」そのようになった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は仰せられた。「地は生き物を、家畜や、はうもの、地の獣を、それぞれの種類にしたがって生ぜよ。」そのようになった。",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu dit: Que la terre produise des animaux vivants selon leur espèce, du bétail, des reptiles et des animaux terrestres selon leur espèce. Et cela fut ainsi.",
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
            "rawWord": "Que"
          },
          {
            "index": 3,
            "rawWord": "la"
          },
          {
            "index": 4,
            "rawWord": "terre",
            "conceptId": "earth"
          },
          {
            "index": 5,
            "rawWord": "produise"
          },
          {
            "index": 6,
            "rawWord": "des"
          },
          {
            "index": 7,
            "rawWord": "animaux"
          },
          {
            "index": 8,
            "rawWord": "vivants"
          },
          {
            "index": 9,
            "rawWord": "selon"
          },
          {
            "index": 10,
            "rawWord": "leur"
          },
          {
            "index": 11,
            "rawWord": "espèce,"
          },
          {
            "index": 12,
            "rawWord": "du"
          },
          {
            "index": 13,
            "rawWord": "bétail,"
          },
          {
            "index": 14,
            "rawWord": "des"
          },
          {
            "index": 15,
            "rawWord": "reptiles"
          },
          {
            "index": 16,
            "rawWord": "et"
          },
          {
            "index": 17,
            "rawWord": "des"
          },
          {
            "index": 18,
            "rawWord": "animaux"
          },
          {
            "index": 19,
            "rawWord": "terrestres",
            "conceptId": "earth"
          },
          {
            "index": 20,
            "rawWord": "selon"
          },
          {
            "index": 21,
            "rawWord": "leur"
          },
          {
            "index": 22,
            "rawWord": "espèce."
          },
          {
            "index": 23,
            "rawWord": "Et"
          },
          {
            "index": 24,
            "rawWord": "cela"
          },
          {
            "index": 25,
            "rawWord": "fut"
          },
          {
            "index": 26,
            "rawWord": "ainsi."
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
        "fullText": "E fez Deus as feras da terra segundo a sua espécie, e o gado segundo a sua espécie, e todo o réptil da terra segundo a sua espécie; e viu Deus que era bom.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "fez"
          },
          {
            "index": 2,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "as"
          },
          {
            "index": 4,
            "rawWord": "feras"
          },
          {
            "index": 5,
            "rawWord": "da"
          },
          {
            "index": 6,
            "rawWord": "terra",
            "conceptId": "earth"
          },
          {
            "index": 7,
            "rawWord": "segundo"
          },
          {
            "index": 8,
            "rawWord": "a"
          },
          {
            "index": 9,
            "rawWord": "sua"
          },
          {
            "index": 10,
            "rawWord": "espécie,"
          },
          {
            "index": 11,
            "rawWord": "e"
          },
          {
            "index": 12,
            "rawWord": "o"
          },
          {
            "index": 13,
            "rawWord": "gado"
          },
          {
            "index": 14,
            "rawWord": "segundo"
          },
          {
            "index": 15,
            "rawWord": "a"
          },
          {
            "index": 16,
            "rawWord": "sua"
          },
          {
            "index": 17,
            "rawWord": "espécie,"
          },
          {
            "index": 18,
            "rawWord": "e"
          },
          {
            "index": 19,
            "rawWord": "todo"
          },
          {
            "index": 20,
            "rawWord": "o"
          },
          {
            "index": 21,
            "rawWord": "réptil"
          },
          {
            "index": 22,
            "rawWord": "da"
          },
          {
            "index": 23,
            "rawWord": "terra",
            "conceptId": "earth"
          },
          {
            "index": 24,
            "rawWord": "segundo"
          },
          {
            "index": 25,
            "rawWord": "a"
          },
          {
            "index": 26,
            "rawWord": "sua"
          },
          {
            "index": 27,
            "rawWord": "espécie;"
          },
          {
            "index": 28,
            "rawWord": "e"
          },
          {
            "index": 29,
            "rawWord": "viu"
          },
          {
            "index": 30,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 31,
            "rawWord": "que"
          },
          {
            "index": 32,
            "rawWord": "era"
          },
          {
            "index": 33,
            "rawWord": "bom."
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
            "rawWord": "made"
          },
          {
            "index": 2,
            "rawWord": "the"
          },
          {
            "index": 3,
            "rawWord": "wild"
          },
          {
            "index": 4,
            "rawWord": "animals"
          },
          {
            "index": 5,
            "rawWord": "according"
          },
          {
            "index": 6,
            "rawWord": "to"
          },
          {
            "index": 7,
            "rawWord": "their"
          },
          {
            "index": 8,
            "rawWord": "kinds,"
          },
          {
            "index": 9,
            "rawWord": "the"
          },
          {
            "index": 10,
            "rawWord": "livestock"
          },
          {
            "index": 11,
            "rawWord": "according"
          },
          {
            "index": 12,
            "rawWord": "to"
          },
          {
            "index": 13,
            "rawWord": "their"
          },
          {
            "index": 14,
            "rawWord": "kinds,"
          },
          {
            "index": 15,
            "rawWord": "and"
          },
          {
            "index": 16,
            "rawWord": "all"
          },
          {
            "index": 17,
            "rawWord": "the"
          },
          {
            "index": 18,
            "rawWord": "creatures"
          },
          {
            "index": 19,
            "rawWord": "that"
          },
          {
            "index": 20,
            "rawWord": "move"
          },
          {
            "index": 21,
            "rawWord": "along"
          },
          {
            "index": 22,
            "rawWord": "the"
          },
          {
            "index": 23,
            "rawWord": "ground"
          },
          {
            "index": 24,
            "rawWord": "according"
          },
          {
            "index": 25,
            "rawWord": "to"
          },
          {
            "index": 26,
            "rawWord": "their"
          },
          {
            "index": 27,
            "rawWord": "kinds."
          },
          {
            "index": 28,
            "rawWord": "And"
          },
          {
            "index": 29,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 30,
            "rawWord": "saw"
          },
          {
            "index": 31,
            "rawWord": "that"
          },
          {
            "index": 32,
            "rawWord": "it"
          },
          {
            "index": 33,
            "rawWord": "was"
          },
          {
            "index": 34,
            "rawWord": "good."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は地の獣をそれぞれの種類にしたがって、家畜をそれぞれの種類にしたがって、また地をはうすべてのものをそれぞれの種類にしたがって造られた。神はそれを良しと見られた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は地の獣をそれぞれの種類にしたがって、家畜をそれぞれの種類にしたがって、また地をはうすべてのものをそれぞれの種類にしたがって造られた。神はそれを良しと見られた。",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu fit les animaux de la terre selon leur espèce, le bétail selon son espèce, et tous les reptiles de la terre selon leur espèce. Dieu vit que cela était bon.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "fit"
          },
          {
            "index": 2,
            "rawWord": "les"
          },
          {
            "index": 3,
            "rawWord": "animaux"
          },
          {
            "index": 4,
            "rawWord": "de"
          },
          {
            "index": 5,
            "rawWord": "la"
          },
          {
            "index": 6,
            "rawWord": "terre",
            "conceptId": "earth"
          },
          {
            "index": 7,
            "rawWord": "selon"
          },
          {
            "index": 8,
            "rawWord": "leur"
          },
          {
            "index": 9,
            "rawWord": "espèce,"
          },
          {
            "index": 10,
            "rawWord": "le"
          },
          {
            "index": 11,
            "rawWord": "bétail"
          },
          {
            "index": 12,
            "rawWord": "selon"
          },
          {
            "index": 13,
            "rawWord": "son"
          },
          {
            "index": 14,
            "rawWord": "espèce,"
          },
          {
            "index": 15,
            "rawWord": "et"
          },
          {
            "index": 16,
            "rawWord": "tous"
          },
          {
            "index": 17,
            "rawWord": "les"
          },
          {
            "index": 18,
            "rawWord": "reptiles"
          },
          {
            "index": 19,
            "rawWord": "de"
          },
          {
            "index": 20,
            "rawWord": "la"
          },
          {
            "index": 21,
            "rawWord": "terre",
            "conceptId": "earth"
          },
          {
            "index": 22,
            "rawWord": "selon"
          },
          {
            "index": 23,
            "rawWord": "leur"
          },
          {
            "index": 24,
            "rawWord": "espèce."
          },
          {
            "index": 25,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 26,
            "rawWord": "vit"
          },
          {
            "index": 27,
            "rawWord": "que"
          },
          {
            "index": 28,
            "rawWord": "cela"
          },
          {
            "index": 29,
            "rawWord": "était"
          },
          {
            "index": 30,
            "rawWord": "bon."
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
        "fullText": "E disse Deus: Façamos o homem à nossa imagem, conforme a nossa semelhança; e domine sobre os peixes do mar, e sobre as aves dos céus, e sobre o gado, e sobre toda a terra, e sobre todo o réptil que se move sobre a terra.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Façamos"
          },
          {
            "index": 4,
            "rawWord": "o"
          },
          {
            "index": 5,
            "rawWord": "homem"
          },
          {
            "index": 6,
            "rawWord": "à"
          },
          {
            "index": 7,
            "rawWord": "nossa"
          },
          {
            "index": 8,
            "rawWord": "imagem,"
          },
          {
            "index": 9,
            "rawWord": "conforme"
          },
          {
            "index": 10,
            "rawWord": "a"
          },
          {
            "index": 11,
            "rawWord": "nossa"
          },
          {
            "index": 12,
            "rawWord": "semelhança;"
          },
          {
            "index": 13,
            "rawWord": "e"
          },
          {
            "index": 14,
            "rawWord": "domine"
          },
          {
            "index": 15,
            "rawWord": "sobre"
          },
          {
            "index": 16,
            "rawWord": "os"
          },
          {
            "index": 17,
            "rawWord": "peixes"
          },
          {
            "index": 18,
            "rawWord": "do"
          },
          {
            "index": 19,
            "rawWord": "mar,"
          },
          {
            "index": 20,
            "rawWord": "e"
          },
          {
            "index": 21,
            "rawWord": "sobre"
          },
          {
            "index": 22,
            "rawWord": "as"
          },
          {
            "index": 23,
            "rawWord": "aves"
          },
          {
            "index": 24,
            "rawWord": "dos"
          },
          {
            "index": 25,
            "rawWord": "céus,",
            "conceptId": "heavens"
          },
          {
            "index": 26,
            "rawWord": "e"
          },
          {
            "index": 27,
            "rawWord": "sobre"
          },
          {
            "index": 28,
            "rawWord": "o"
          },
          {
            "index": 29,
            "rawWord": "gado,"
          },
          {
            "index": 30,
            "rawWord": "e"
          },
          {
            "index": 31,
            "rawWord": "sobre"
          },
          {
            "index": 32,
            "rawWord": "toda"
          },
          {
            "index": 33,
            "rawWord": "a"
          },
          {
            "index": 34,
            "rawWord": "terra,",
            "conceptId": "earth"
          },
          {
            "index": 35,
            "rawWord": "e"
          },
          {
            "index": 36,
            "rawWord": "sobre"
          },
          {
            "index": 37,
            "rawWord": "todo"
          },
          {
            "index": 38,
            "rawWord": "o"
          },
          {
            "index": 39,
            "rawWord": "réptil"
          },
          {
            "index": 40,
            "rawWord": "que"
          },
          {
            "index": 41,
            "rawWord": "se"
          },
          {
            "index": 42,
            "rawWord": "move"
          },
          {
            "index": 43,
            "rawWord": "sobre"
          },
          {
            "index": 44,
            "rawWord": "a"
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
            "rawWord": "Then"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,"
          },
          {
            "index": 3,
            "rawWord": "\"Let"
          },
          {
            "index": 4,
            "rawWord": "us"
          },
          {
            "index": 5,
            "rawWord": "make"
          },
          {
            "index": 6,
            "rawWord": "mankind"
          },
          {
            "index": 7,
            "rawWord": "in"
          },
          {
            "index": 8,
            "rawWord": "our"
          },
          {
            "index": 9,
            "rawWord": "image,"
          },
          {
            "index": 10,
            "rawWord": "in"
          },
          {
            "index": 11,
            "rawWord": "our"
          },
          {
            "index": 12,
            "rawWord": "likeness,"
          },
          {
            "index": 13,
            "rawWord": "so"
          },
          {
            "index": 14,
            "rawWord": "that"
          },
          {
            "index": 15,
            "rawWord": "they"
          },
          {
            "index": 16,
            "rawWord": "may"
          },
          {
            "index": 17,
            "rawWord": "rule"
          },
          {
            "index": 18,
            "rawWord": "over"
          },
          {
            "index": 19,
            "rawWord": "the"
          },
          {
            "index": 20,
            "rawWord": "fish"
          },
          {
            "index": 21,
            "rawWord": "in"
          },
          {
            "index": 22,
            "rawWord": "the"
          },
          {
            "index": 23,
            "rawWord": "sea"
          },
          {
            "index": 24,
            "rawWord": "and"
          },
          {
            "index": 25,
            "rawWord": "the"
          },
          {
            "index": 26,
            "rawWord": "birds"
          },
          {
            "index": 27,
            "rawWord": "in"
          },
          {
            "index": 28,
            "rawWord": "the"
          },
          {
            "index": 29,
            "rawWord": "sky,"
          },
          {
            "index": 30,
            "rawWord": "over"
          },
          {
            "index": 31,
            "rawWord": "the"
          },
          {
            "index": 32,
            "rawWord": "livestock"
          },
          {
            "index": 33,
            "rawWord": "and"
          },
          {
            "index": 34,
            "rawWord": "all"
          },
          {
            "index": 35,
            "rawWord": "the"
          },
          {
            "index": 36,
            "rawWord": "wild"
          },
          {
            "index": 37,
            "rawWord": "animals,"
          },
          {
            "index": 38,
            "rawWord": "and"
          },
          {
            "index": 39,
            "rawWord": "over"
          },
          {
            "index": 40,
            "rawWord": "all"
          },
          {
            "index": 41,
            "rawWord": "the"
          },
          {
            "index": 42,
            "rawWord": "creatures"
          },
          {
            "index": 43,
            "rawWord": "that"
          },
          {
            "index": 44,
            "rawWord": "move"
          },
          {
            "index": 45,
            "rawWord": "along"
          },
          {
            "index": 46,
            "rawWord": "the"
          },
          {
            "index": 47,
            "rawWord": "ground.\""
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「さあ、人をわれわれののかたちとして、われわれのの likeness に造ろう。彼らに、海の魚、天の鳥、家畜、地全体、地の上をはうすべてのものを治めさせよう。」",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は仰せられた。「さあ、人をわれわれののかたちとして、われわれのの",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "likeness"
          },
          {
            "index": 2,
            "rawWord": "に造ろう。彼らに、海の魚、天の鳥、家畜、地全体、地の上をはうすべてのものを治めさせよう。」",
            "conceptId": "heavens"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Puis Dieu dit: Faisons l'homme à notre image, selon notre ressemblance, et qu'il domine sur les poissons de la mer, sur les oiseaux du ciel, sur le bétail, sur toute la terre, et sur tous les reptiles qui rampent sur la terre.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Puis"
          },
          {
            "index": 1,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "dit:"
          },
          {
            "index": 3,
            "rawWord": "Faisons"
          },
          {
            "index": 4,
            "rawWord": "l'homme"
          },
          {
            "index": 5,
            "rawWord": "à"
          },
          {
            "index": 6,
            "rawWord": "notre"
          },
          {
            "index": 7,
            "rawWord": "image,"
          },
          {
            "index": 8,
            "rawWord": "selon"
          },
          {
            "index": 9,
            "rawWord": "notre"
          },
          {
            "index": 10,
            "rawWord": "ressemblance,"
          },
          {
            "index": 11,
            "rawWord": "et"
          },
          {
            "index": 12,
            "rawWord": "qu'il"
          },
          {
            "index": 13,
            "rawWord": "domine"
          },
          {
            "index": 14,
            "rawWord": "sur"
          },
          {
            "index": 15,
            "rawWord": "les"
          },
          {
            "index": 16,
            "rawWord": "poissons"
          },
          {
            "index": 17,
            "rawWord": "de"
          },
          {
            "index": 18,
            "rawWord": "la"
          },
          {
            "index": 19,
            "rawWord": "mer,"
          },
          {
            "index": 20,
            "rawWord": "sur"
          },
          {
            "index": 21,
            "rawWord": "les"
          },
          {
            "index": 22,
            "rawWord": "oiseaux"
          },
          {
            "index": 23,
            "rawWord": "du"
          },
          {
            "index": 24,
            "rawWord": "ciel,"
          },
          {
            "index": 25,
            "rawWord": "sur"
          },
          {
            "index": 26,
            "rawWord": "le"
          },
          {
            "index": 27,
            "rawWord": "bétail,"
          },
          {
            "index": 28,
            "rawWord": "sur"
          },
          {
            "index": 29,
            "rawWord": "toute"
          },
          {
            "index": 30,
            "rawWord": "la"
          },
          {
            "index": 31,
            "rawWord": "terre,",
            "conceptId": "earth"
          },
          {
            "index": 32,
            "rawWord": "et"
          },
          {
            "index": 33,
            "rawWord": "sur"
          },
          {
            "index": 34,
            "rawWord": "tous"
          },
          {
            "index": 35,
            "rawWord": "les"
          },
          {
            "index": 36,
            "rawWord": "reptiles"
          },
          {
            "index": 37,
            "rawWord": "qui"
          },
          {
            "index": 38,
            "rawWord": "rampent"
          },
          {
            "index": 39,
            "rawWord": "sur"
          },
          {
            "index": 40,
            "rawWord": "la"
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
        "fullText": "E criou Deus o homem à sua imagem; à imagem de Deus o criou; homem e mulher os criou.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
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
            "rawWord": "o"
          },
          {
            "index": 4,
            "rawWord": "homem"
          },
          {
            "index": 5,
            "rawWord": "à"
          },
          {
            "index": 6,
            "rawWord": "sua"
          },
          {
            "index": 7,
            "rawWord": "imagem;"
          },
          {
            "index": 8,
            "rawWord": "à"
          },
          {
            "index": 9,
            "rawWord": "imagem"
          },
          {
            "index": 10,
            "rawWord": "de"
          },
          {
            "index": 11,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 12,
            "rawWord": "o"
          },
          {
            "index": 13,
            "rawWord": "criou;",
            "conceptId": "created"
          },
          {
            "index": 14,
            "rawWord": "homem"
          },
          {
            "index": 15,
            "rawWord": "e"
          },
          {
            "index": 16,
            "rawWord": "mulher"
          },
          {
            "index": 17,
            "rawWord": "os"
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
            "rawWord": "So"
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
            "rawWord": "mankind"
          },
          {
            "index": 4,
            "rawWord": "in"
          },
          {
            "index": 5,
            "rawWord": "his"
          },
          {
            "index": 6,
            "rawWord": "own"
          },
          {
            "index": 7,
            "rawWord": "image,"
          },
          {
            "index": 8,
            "rawWord": "in"
          },
          {
            "index": 9,
            "rawWord": "the"
          },
          {
            "index": 10,
            "rawWord": "image"
          },
          {
            "index": 11,
            "rawWord": "of"
          },
          {
            "index": 12,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 13,
            "rawWord": "he"
          },
          {
            "index": 14,
            "rawWord": "created",
            "conceptId": "created"
          },
          {
            "index": 15,
            "rawWord": "them;"
          },
          {
            "index": 16,
            "rawWord": "male"
          },
          {
            "index": 17,
            "rawWord": "and"
          },
          {
            "index": 18,
            "rawWord": "female"
          },
          {
            "index": 19,
            "rawWord": "he"
          },
          {
            "index": 20,
            "rawWord": "created",
            "conceptId": "created"
          },
          {
            "index": 21,
            "rawWord": "them."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は人をご自身のかたちとして創造された。神のかたちとして人を創造し、男と女に彼らを創造された。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は人をご自身のかたちとして創造された。神のかたちとして人を創造し、男と女に彼らを創造された。",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu créa l'homme à son image, il le créa à l'image de Dieu, il créa l'homme et la femme.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "créa",
            "conceptId": "created"
          },
          {
            "index": 2,
            "rawWord": "l'homme"
          },
          {
            "index": 3,
            "rawWord": "à"
          },
          {
            "index": 4,
            "rawWord": "son"
          },
          {
            "index": 5,
            "rawWord": "image,"
          },
          {
            "index": 6,
            "rawWord": "il"
          },
          {
            "index": 7,
            "rawWord": "le"
          },
          {
            "index": 8,
            "rawWord": "créa",
            "conceptId": "created"
          },
          {
            "index": 9,
            "rawWord": "à"
          },
          {
            "index": 10,
            "rawWord": "l'image"
          },
          {
            "index": 11,
            "rawWord": "de"
          },
          {
            "index": 12,
            "rawWord": "Dieu,",
            "conceptId": "god"
          },
          {
            "index": 13,
            "rawWord": "il"
          },
          {
            "index": 14,
            "rawWord": "créa",
            "conceptId": "created"
          },
          {
            "index": 15,
            "rawWord": "l'homme"
          },
          {
            "index": 16,
            "rawWord": "et"
          },
          {
            "index": 17,
            "rawWord": "la"
          },
          {
            "index": 18,
            "rawWord": "femme."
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
        "fullText": "E Deus os abençoou, e Deus lhes disse: Frutificai e multiplicai-vos, e enchei a terra, e sujeitai-a; e dominai sobre os peixes do mar e sobre as aves dos céus, e sobre todo o animal que se move sobre a terra.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "os"
          },
          {
            "index": 3,
            "rawWord": "abençoou,"
          },
          {
            "index": 4,
            "rawWord": "e"
          },
          {
            "index": 5,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 6,
            "rawWord": "lhes"
          },
          {
            "index": 7,
            "rawWord": "disse:"
          },
          {
            "index": 8,
            "rawWord": "Frutificai"
          },
          {
            "index": 9,
            "rawWord": "e"
          },
          {
            "index": 10,
            "rawWord": "multiplicai-vos,"
          },
          {
            "index": 11,
            "rawWord": "e"
          },
          {
            "index": 12,
            "rawWord": "enchei"
          },
          {
            "index": 13,
            "rawWord": "a"
          },
          {
            "index": 14,
            "rawWord": "terra,",
            "conceptId": "earth"
          },
          {
            "index": 15,
            "rawWord": "e"
          },
          {
            "index": 16,
            "rawWord": "sujeitai-a;"
          },
          {
            "index": 17,
            "rawWord": "e"
          },
          {
            "index": 18,
            "rawWord": "dominai"
          },
          {
            "index": 19,
            "rawWord": "sobre"
          },
          {
            "index": 20,
            "rawWord": "os"
          },
          {
            "index": 21,
            "rawWord": "peixes"
          },
          {
            "index": 22,
            "rawWord": "do"
          },
          {
            "index": 23,
            "rawWord": "mar"
          },
          {
            "index": 24,
            "rawWord": "e"
          },
          {
            "index": 25,
            "rawWord": "sobre"
          },
          {
            "index": 26,
            "rawWord": "as"
          },
          {
            "index": 27,
            "rawWord": "aves"
          },
          {
            "index": 28,
            "rawWord": "dos"
          },
          {
            "index": 29,
            "rawWord": "céus,",
            "conceptId": "heavens"
          },
          {
            "index": 30,
            "rawWord": "e"
          },
          {
            "index": 31,
            "rawWord": "sobre"
          },
          {
            "index": 32,
            "rawWord": "todo"
          },
          {
            "index": 33,
            "rawWord": "o"
          },
          {
            "index": 34,
            "rawWord": "animal"
          },
          {
            "index": 35,
            "rawWord": "que"
          },
          {
            "index": 36,
            "rawWord": "se"
          },
          {
            "index": 37,
            "rawWord": "move"
          },
          {
            "index": 38,
            "rawWord": "sobre"
          },
          {
            "index": 39,
            "rawWord": "a"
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
            "rawWord": "blessed"
          },
          {
            "index": 2,
            "rawWord": "them"
          },
          {
            "index": 3,
            "rawWord": "and"
          },
          {
            "index": 4,
            "rawWord": "said"
          },
          {
            "index": 5,
            "rawWord": "to"
          },
          {
            "index": 6,
            "rawWord": "them,"
          },
          {
            "index": 7,
            "rawWord": "\"Be"
          },
          {
            "index": 8,
            "rawWord": "fruitful"
          },
          {
            "index": 9,
            "rawWord": "and"
          },
          {
            "index": 10,
            "rawWord": "increase"
          },
          {
            "index": 11,
            "rawWord": "in"
          },
          {
            "index": 12,
            "rawWord": "number;"
          },
          {
            "index": 13,
            "rawWord": "fill"
          },
          {
            "index": 14,
            "rawWord": "the"
          },
          {
            "index": 15,
            "rawWord": "earth",
            "conceptId": "earth"
          },
          {
            "index": 16,
            "rawWord": "and"
          },
          {
            "index": 17,
            "rawWord": "subdue"
          },
          {
            "index": 18,
            "rawWord": "it."
          },
          {
            "index": 19,
            "rawWord": "Rule"
          },
          {
            "index": 20,
            "rawWord": "over"
          },
          {
            "index": 21,
            "rawWord": "the"
          },
          {
            "index": 22,
            "rawWord": "fish"
          },
          {
            "index": 23,
            "rawWord": "in"
          },
          {
            "index": 24,
            "rawWord": "the"
          },
          {
            "index": 25,
            "rawWord": "sea"
          },
          {
            "index": 26,
            "rawWord": "and"
          },
          {
            "index": 27,
            "rawWord": "the"
          },
          {
            "index": 28,
            "rawWord": "birds"
          },
          {
            "index": 29,
            "rawWord": "in"
          },
          {
            "index": 30,
            "rawWord": "the"
          },
          {
            "index": 31,
            "rawWord": "sky"
          },
          {
            "index": 32,
            "rawWord": "and"
          },
          {
            "index": 33,
            "rawWord": "over"
          },
          {
            "index": 34,
            "rawWord": "every"
          },
          {
            "index": 35,
            "rawWord": "living"
          },
          {
            "index": 36,
            "rawWord": "creature"
          },
          {
            "index": 37,
            "rawWord": "that"
          },
          {
            "index": 38,
            "rawWord": "moves"
          },
          {
            "index": 39,
            "rawWord": "on"
          },
          {
            "index": 40,
            "rawWord": "the"
          },
          {
            "index": 41,
            "rawWord": "ground.\""
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は彼らを祝福された。神は彼らに仰せられた。「生めよ、増えよ、地に満ちよ。地を従えよ。海の魚、天の鳥、地の上をはうすべての生き物を治めよ。」",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は彼らを祝福された。神は彼らに仰せられた。「生めよ、増えよ、地に満ちよ。地を従えよ。海の魚、天の鳥、地の上をはうすべての生き物を治めよ。」",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu les bénit, et Dieu leur dit: Soyez féconds, multipliez, remplissez la terre, et l'assujettissez; et dominez sur les poissons de la mer, sur les oiseaux du ciel, et sur tout animal qui se meut sur la terre.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "les"
          },
          {
            "index": 2,
            "rawWord": "bénit,"
          },
          {
            "index": 3,
            "rawWord": "et"
          },
          {
            "index": 4,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 5,
            "rawWord": "leur"
          },
          {
            "index": 6,
            "rawWord": "dit:"
          },
          {
            "index": 7,
            "rawWord": "Soyez"
          },
          {
            "index": 8,
            "rawWord": "féconds,"
          },
          {
            "index": 9,
            "rawWord": "multipliez,"
          },
          {
            "index": 10,
            "rawWord": "remplissez"
          },
          {
            "index": 11,
            "rawWord": "la"
          },
          {
            "index": 12,
            "rawWord": "terre,",
            "conceptId": "earth"
          },
          {
            "index": 13,
            "rawWord": "et"
          },
          {
            "index": 14,
            "rawWord": "l'assujettissez;"
          },
          {
            "index": 15,
            "rawWord": "et"
          },
          {
            "index": 16,
            "rawWord": "dominez"
          },
          {
            "index": 17,
            "rawWord": "sur"
          },
          {
            "index": 18,
            "rawWord": "les"
          },
          {
            "index": 19,
            "rawWord": "poissons"
          },
          {
            "index": 20,
            "rawWord": "de"
          },
          {
            "index": 21,
            "rawWord": "la"
          },
          {
            "index": 22,
            "rawWord": "mer,"
          },
          {
            "index": 23,
            "rawWord": "sur"
          },
          {
            "index": 24,
            "rawWord": "les"
          },
          {
            "index": 25,
            "rawWord": "oiseaux"
          },
          {
            "index": 26,
            "rawWord": "du"
          },
          {
            "index": 27,
            "rawWord": "ciel,"
          },
          {
            "index": 28,
            "rawWord": "et"
          },
          {
            "index": 29,
            "rawWord": "sur"
          },
          {
            "index": 30,
            "rawWord": "tout"
          },
          {
            "index": 31,
            "rawWord": "animal"
          },
          {
            "index": 32,
            "rawWord": "qui"
          },
          {
            "index": 33,
            "rawWord": "se"
          },
          {
            "index": 34,
            "rawWord": "meut"
          },
          {
            "index": 35,
            "rawWord": "sur"
          },
          {
            "index": 36,
            "rawWord": "la"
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
        "fullText": "E disse Deus: Eis que vos tenho dado toda a erva que dê semente, que está sobre a face de toda a terra; e toda a árvore, em que há fruto que dê semente, ser-vos-á para mantimento.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "disse"
          },
          {
            "index": 2,
            "rawWord": "Deus:",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "Eis"
          },
          {
            "index": 4,
            "rawWord": "que"
          },
          {
            "index": 5,
            "rawWord": "vos"
          },
          {
            "index": 6,
            "rawWord": "tenho"
          },
          {
            "index": 7,
            "rawWord": "dado"
          },
          {
            "index": 8,
            "rawWord": "toda"
          },
          {
            "index": 9,
            "rawWord": "a"
          },
          {
            "index": 10,
            "rawWord": "erva"
          },
          {
            "index": 11,
            "rawWord": "que"
          },
          {
            "index": 12,
            "rawWord": "dê"
          },
          {
            "index": 13,
            "rawWord": "semente,"
          },
          {
            "index": 14,
            "rawWord": "que"
          },
          {
            "index": 15,
            "rawWord": "está"
          },
          {
            "index": 16,
            "rawWord": "sobre"
          },
          {
            "index": 17,
            "rawWord": "a"
          },
          {
            "index": 18,
            "rawWord": "face"
          },
          {
            "index": 19,
            "rawWord": "de"
          },
          {
            "index": 20,
            "rawWord": "toda"
          },
          {
            "index": 21,
            "rawWord": "a"
          },
          {
            "index": 22,
            "rawWord": "terra;",
            "conceptId": "earth"
          },
          {
            "index": 23,
            "rawWord": "e"
          },
          {
            "index": 24,
            "rawWord": "toda"
          },
          {
            "index": 25,
            "rawWord": "a"
          },
          {
            "index": 26,
            "rawWord": "árvore,"
          },
          {
            "index": 27,
            "rawWord": "em"
          },
          {
            "index": 28,
            "rawWord": "que"
          },
          {
            "index": 29,
            "rawWord": "há"
          },
          {
            "index": 30,
            "rawWord": "fruto"
          },
          {
            "index": 31,
            "rawWord": "que"
          },
          {
            "index": 32,
            "rawWord": "dê"
          },
          {
            "index": 33,
            "rawWord": "semente,"
          },
          {
            "index": 34,
            "rawWord": "ser-vos-á"
          },
          {
            "index": 35,
            "rawWord": "para"
          },
          {
            "index": 36,
            "rawWord": "mantimento."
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
            "rawWord": "Then"
          },
          {
            "index": 1,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "said,"
          },
          {
            "index": 3,
            "rawWord": "\"I"
          },
          {
            "index": 4,
            "rawWord": "give"
          },
          {
            "index": 5,
            "rawWord": "you"
          },
          {
            "index": 6,
            "rawWord": "every"
          },
          {
            "index": 7,
            "rawWord": "seed-bearing"
          },
          {
            "index": 8,
            "rawWord": "plant"
          },
          {
            "index": 9,
            "rawWord": "on"
          },
          {
            "index": 10,
            "rawWord": "the"
          },
          {
            "index": 11,
            "rawWord": "face"
          },
          {
            "index": 12,
            "rawWord": "of"
          },
          {
            "index": 13,
            "rawWord": "the"
          },
          {
            "index": 14,
            "rawWord": "whole"
          },
          {
            "index": 15,
            "rawWord": "earth",
            "conceptId": "earth"
          },
          {
            "index": 16,
            "rawWord": "and"
          },
          {
            "index": 17,
            "rawWord": "every"
          },
          {
            "index": 18,
            "rawWord": "tree"
          },
          {
            "index": 19,
            "rawWord": "that"
          },
          {
            "index": 20,
            "rawWord": "has"
          },
          {
            "index": 21,
            "rawWord": "fruit"
          },
          {
            "index": 22,
            "rawWord": "with"
          },
          {
            "index": 23,
            "rawWord": "seed"
          },
          {
            "index": 24,
            "rawWord": "in"
          },
          {
            "index": 25,
            "rawWord": "it."
          },
          {
            "index": 26,
            "rawWord": "They"
          },
          {
            "index": 27,
            "rawWord": "will"
          },
          {
            "index": 28,
            "rawWord": "be"
          },
          {
            "index": 29,
            "rawWord": "yours"
          },
          {
            "index": 30,
            "rawWord": "for"
          },
          {
            "index": 31,
            "rawWord": "food.\""
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「見よ、全地の上にある種を生じるすべての草と、種のある実を結ぶすべての木を、あなた方に与える。それがあなた方の食物となる。」",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は仰せられた。「見よ、全地の上にある種を生じるすべての草と、種のある実を結ぶすべての木を、あなた方に与える。それがあなた方の食物となる。」",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Et Dieu dit: Voici, je vous donne toute herbe portant de la semence et qui est à la surface de toute la terre, et tout arbre ayant en lui du fruit d'arbre et portant de la semence: ce sera votre nourriture.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Et"
          },
          {
            "index": 1,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "dit:"
          },
          {
            "index": 3,
            "rawWord": "Voici,"
          },
          {
            "index": 4,
            "rawWord": "je"
          },
          {
            "index": 5,
            "rawWord": "vous"
          },
          {
            "index": 6,
            "rawWord": "donne"
          },
          {
            "index": 7,
            "rawWord": "toute"
          },
          {
            "index": 8,
            "rawWord": "herbe"
          },
          {
            "index": 9,
            "rawWord": "portant"
          },
          {
            "index": 10,
            "rawWord": "de"
          },
          {
            "index": 11,
            "rawWord": "la"
          },
          {
            "index": 12,
            "rawWord": "semence"
          },
          {
            "index": 13,
            "rawWord": "et"
          },
          {
            "index": 14,
            "rawWord": "qui"
          },
          {
            "index": 15,
            "rawWord": "est"
          },
          {
            "index": 16,
            "rawWord": "à"
          },
          {
            "index": 17,
            "rawWord": "la"
          },
          {
            "index": 18,
            "rawWord": "surface"
          },
          {
            "index": 19,
            "rawWord": "de"
          },
          {
            "index": 20,
            "rawWord": "toute"
          },
          {
            "index": 21,
            "rawWord": "la"
          },
          {
            "index": 22,
            "rawWord": "terre,",
            "conceptId": "earth"
          },
          {
            "index": 23,
            "rawWord": "et"
          },
          {
            "index": 24,
            "rawWord": "tout"
          },
          {
            "index": 25,
            "rawWord": "arbre"
          },
          {
            "index": 26,
            "rawWord": "ayant"
          },
          {
            "index": 27,
            "rawWord": "en"
          },
          {
            "index": 28,
            "rawWord": "lui"
          },
          {
            "index": 29,
            "rawWord": "du"
          },
          {
            "index": 30,
            "rawWord": "fruit"
          },
          {
            "index": 31,
            "rawWord": "d'arbre"
          },
          {
            "index": 32,
            "rawWord": "et"
          },
          {
            "index": 33,
            "rawWord": "portant"
          },
          {
            "index": 34,
            "rawWord": "de"
          },
          {
            "index": 35,
            "rawWord": "la"
          },
          {
            "index": 36,
            "rawWord": "semence:"
          },
          {
            "index": 37,
            "rawWord": "ce"
          },
          {
            "index": 38,
            "rawWord": "sera"
          },
          {
            "index": 39,
            "rawWord": "votre"
          },
          {
            "index": 40,
            "rawWord": "nourriture."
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
        "fullText": "E a todo o animal da terra, e a toda a ave dos céus, e a todo o réptil sobre a terra, em que há alma vivente, toda a erva verde será para mantimento; e assim foi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "a"
          },
          {
            "index": 2,
            "rawWord": "todo"
          },
          {
            "index": 3,
            "rawWord": "o"
          },
          {
            "index": 4,
            "rawWord": "animal"
          },
          {
            "index": 5,
            "rawWord": "da"
          },
          {
            "index": 6,
            "rawWord": "terra,",
            "conceptId": "earth"
          },
          {
            "index": 7,
            "rawWord": "e"
          },
          {
            "index": 8,
            "rawWord": "a"
          },
          {
            "index": 9,
            "rawWord": "toda"
          },
          {
            "index": 10,
            "rawWord": "a"
          },
          {
            "index": 11,
            "rawWord": "ave"
          },
          {
            "index": 12,
            "rawWord": "dos"
          },
          {
            "index": 13,
            "rawWord": "céus,",
            "conceptId": "heavens"
          },
          {
            "index": 14,
            "rawWord": "e"
          },
          {
            "index": 15,
            "rawWord": "a"
          },
          {
            "index": 16,
            "rawWord": "todo"
          },
          {
            "index": 17,
            "rawWord": "o"
          },
          {
            "index": 18,
            "rawWord": "réptil"
          },
          {
            "index": 19,
            "rawWord": "sobre"
          },
          {
            "index": 20,
            "rawWord": "a"
          },
          {
            "index": 21,
            "rawWord": "terra,",
            "conceptId": "earth"
          },
          {
            "index": 22,
            "rawWord": "em"
          },
          {
            "index": 23,
            "rawWord": "que"
          },
          {
            "index": 24,
            "rawWord": "há"
          },
          {
            "index": 25,
            "rawWord": "alma"
          },
          {
            "index": 26,
            "rawWord": "vivente,"
          },
          {
            "index": 27,
            "rawWord": "toda"
          },
          {
            "index": 28,
            "rawWord": "a"
          },
          {
            "index": 29,
            "rawWord": "erva"
          },
          {
            "index": 30,
            "rawWord": "verde"
          },
          {
            "index": 31,
            "rawWord": "será"
          },
          {
            "index": 32,
            "rawWord": "para"
          },
          {
            "index": 33,
            "rawWord": "mantimento;"
          },
          {
            "index": 34,
            "rawWord": "e"
          },
          {
            "index": 35,
            "rawWord": "assim"
          },
          {
            "index": 36,
            "rawWord": "foi."
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "\"And to all the beasts of the earth and all the birds in the sky and all the creatures that move along the ground—everything that has the breath of life in it—I give every green plant for food.\" And it was so.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "\"And"
          },
          {
            "index": 1,
            "rawWord": "to"
          },
          {
            "index": 2,
            "rawWord": "all"
          },
          {
            "index": 3,
            "rawWord": "the"
          },
          {
            "index": 4,
            "rawWord": "beasts"
          },
          {
            "index": 5,
            "rawWord": "of"
          },
          {
            "index": 6,
            "rawWord": "the"
          },
          {
            "index": 7,
            "rawWord": "earth",
            "conceptId": "earth"
          },
          {
            "index": 8,
            "rawWord": "and"
          },
          {
            "index": 9,
            "rawWord": "all"
          },
          {
            "index": 10,
            "rawWord": "the"
          },
          {
            "index": 11,
            "rawWord": "birds"
          },
          {
            "index": 12,
            "rawWord": "in"
          },
          {
            "index": 13,
            "rawWord": "the"
          },
          {
            "index": 14,
            "rawWord": "sky"
          },
          {
            "index": 15,
            "rawWord": "and"
          },
          {
            "index": 16,
            "rawWord": "all"
          },
          {
            "index": 17,
            "rawWord": "the"
          },
          {
            "index": 18,
            "rawWord": "creatures"
          },
          {
            "index": 19,
            "rawWord": "that"
          },
          {
            "index": 20,
            "rawWord": "move"
          },
          {
            "index": 21,
            "rawWord": "along"
          },
          {
            "index": 22,
            "rawWord": "the"
          },
          {
            "index": 23,
            "rawWord": "ground—everything"
          },
          {
            "index": 24,
            "rawWord": "that"
          },
          {
            "index": 25,
            "rawWord": "has"
          },
          {
            "index": 26,
            "rawWord": "the"
          },
          {
            "index": 27,
            "rawWord": "breath"
          },
          {
            "index": 28,
            "rawWord": "of"
          },
          {
            "index": 29,
            "rawWord": "life"
          },
          {
            "index": 30,
            "rawWord": "in"
          },
          {
            "index": 31,
            "rawWord": "it—I"
          },
          {
            "index": 32,
            "rawWord": "give"
          },
          {
            "index": 33,
            "rawWord": "every"
          },
          {
            "index": 34,
            "rawWord": "green"
          },
          {
            "index": 35,
            "rawWord": "plant"
          },
          {
            "index": 36,
            "rawWord": "for"
          },
          {
            "index": 37,
            "rawWord": "food.\""
          },
          {
            "index": 38,
            "rawWord": "And"
          },
          {
            "index": 39,
            "rawWord": "it"
          },
          {
            "index": 40,
            "rawWord": "was"
          },
          {
            "index": 41,
            "rawWord": "so."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "「また、地のすべての獣、天のすべての鳥、地の上をはうすべての生き物、すなわちいのちのあるすべてのものに、すべての緑の草を食物として与える。」そのようになった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "「また、地のすべての獣、天のすべての鳥、地の上をはうすべての生き物、すなわちいのちのあるすべてのものに、すべての緑の草を食物として与える。」そのようになった。",
            "conceptId": "heavens"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Et à tout animal de la terre, à tout oiseau du ciel, et à tout ce qui se meut sur la terre, ayant en soi un souffle de vie, je donne toute herbe verte pour nourriture. Et cela fut ainsi.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Et"
          },
          {
            "index": 1,
            "rawWord": "à"
          },
          {
            "index": 2,
            "rawWord": "tout"
          },
          {
            "index": 3,
            "rawWord": "animal"
          },
          {
            "index": 4,
            "rawWord": "de"
          },
          {
            "index": 5,
            "rawWord": "la"
          },
          {
            "index": 6,
            "rawWord": "terre,",
            "conceptId": "earth"
          },
          {
            "index": 7,
            "rawWord": "à"
          },
          {
            "index": 8,
            "rawWord": "tout"
          },
          {
            "index": 9,
            "rawWord": "oiseau"
          },
          {
            "index": 10,
            "rawWord": "du"
          },
          {
            "index": 11,
            "rawWord": "ciel,"
          },
          {
            "index": 12,
            "rawWord": "et"
          },
          {
            "index": 13,
            "rawWord": "à"
          },
          {
            "index": 14,
            "rawWord": "tout"
          },
          {
            "index": 15,
            "rawWord": "ce"
          },
          {
            "index": 16,
            "rawWord": "qui"
          },
          {
            "index": 17,
            "rawWord": "se"
          },
          {
            "index": 18,
            "rawWord": "meut"
          },
          {
            "index": 19,
            "rawWord": "sur"
          },
          {
            "index": 20,
            "rawWord": "la"
          },
          {
            "index": 21,
            "rawWord": "terre,",
            "conceptId": "earth"
          },
          {
            "index": 22,
            "rawWord": "ayant"
          },
          {
            "index": 23,
            "rawWord": "en"
          },
          {
            "index": 24,
            "rawWord": "soi"
          },
          {
            "index": 25,
            "rawWord": "un"
          },
          {
            "index": 26,
            "rawWord": "souffle"
          },
          {
            "index": 27,
            "rawWord": "de"
          },
          {
            "index": 28,
            "rawWord": "vie,"
          },
          {
            "index": 29,
            "rawWord": "je"
          },
          {
            "index": 30,
            "rawWord": "donne"
          },
          {
            "index": 31,
            "rawWord": "toute"
          },
          {
            "index": 32,
            "rawWord": "herbe"
          },
          {
            "index": 33,
            "rawWord": "verte"
          },
          {
            "index": 34,
            "rawWord": "pour"
          },
          {
            "index": 35,
            "rawWord": "nourriture."
          },
          {
            "index": 36,
            "rawWord": "Et"
          },
          {
            "index": 37,
            "rawWord": "cela"
          },
          {
            "index": 38,
            "rawWord": "fut"
          },
          {
            "index": 39,
            "rawWord": "ainsi."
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
        "fullText": "E viu Deus tudo quanto tinha feito, e eis que era muito bom; e foi a tarde e a manhã, o dia sexto.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "E"
          },
          {
            "index": 1,
            "rawWord": "viu"
          },
          {
            "index": 2,
            "rawWord": "Deus",
            "conceptId": "god"
          },
          {
            "index": 3,
            "rawWord": "tudo"
          },
          {
            "index": 4,
            "rawWord": "quanto"
          },
          {
            "index": 5,
            "rawWord": "tinha"
          },
          {
            "index": 6,
            "rawWord": "feito,"
          },
          {
            "index": 7,
            "rawWord": "e"
          },
          {
            "index": 8,
            "rawWord": "eis"
          },
          {
            "index": 9,
            "rawWord": "que"
          },
          {
            "index": 10,
            "rawWord": "era"
          },
          {
            "index": 11,
            "rawWord": "muito"
          },
          {
            "index": 12,
            "rawWord": "bom;"
          },
          {
            "index": 13,
            "rawWord": "e"
          },
          {
            "index": 14,
            "rawWord": "foi"
          },
          {
            "index": 15,
            "rawWord": "a"
          },
          {
            "index": 16,
            "rawWord": "tarde"
          },
          {
            "index": 17,
            "rawWord": "e"
          },
          {
            "index": 18,
            "rawWord": "a"
          },
          {
            "index": 19,
            "rawWord": "manhã,"
          },
          {
            "index": 20,
            "rawWord": "o"
          },
          {
            "index": 21,
            "rawWord": "dia"
          },
          {
            "index": 22,
            "rawWord": "sexto."
          }
        ]
      },
      "en": {
        "language": "en",
        "versionName": "NIV",
        "fullText": "God saw all that he had made, and it was very good. And there was evening, and there was morning—the sixth day.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "God",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "saw"
          },
          {
            "index": 2,
            "rawWord": "all"
          },
          {
            "index": 3,
            "rawWord": "that"
          },
          {
            "index": 4,
            "rawWord": "he"
          },
          {
            "index": 5,
            "rawWord": "had"
          },
          {
            "index": 6,
            "rawWord": "made,"
          },
          {
            "index": 7,
            "rawWord": "and"
          },
          {
            "index": 8,
            "rawWord": "it"
          },
          {
            "index": 9,
            "rawWord": "was"
          },
          {
            "index": 10,
            "rawWord": "very"
          },
          {
            "index": 11,
            "rawWord": "good."
          },
          {
            "index": 12,
            "rawWord": "And"
          },
          {
            "index": 13,
            "rawWord": "there"
          },
          {
            "index": 14,
            "rawWord": "was"
          },
          {
            "index": 15,
            "rawWord": "evening,"
          },
          {
            "index": 16,
            "rawWord": "and"
          },
          {
            "index": 17,
            "rawWord": "there"
          },
          {
            "index": 18,
            "rawWord": "was"
          },
          {
            "index": 19,
            "rawWord": "morning—the"
          },
          {
            "index": 20,
            "rawWord": "sixth"
          },
          {
            "index": 21,
            "rawWord": "day."
          }
        ]
      },
      "ja": {
        "language": "ja",
        "versionName": "新改訳",
        "fullText": "神は造られたすべてのものを見られた。見よ、それは非常に良かった。夕があり、朝があった。第六日。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は造られたすべてのものを見られた。見よ、それは非常に良かった。夕があり、朝があった。第六日。",
            "conceptId": "god"
          }
        ]
      },
      "fr": {
        "language": "fr",
        "versionName": "LSG",
        "fullText": "Dieu vit tout ce qu'il avait fait et voici, cela était très bon. Ainsi, il y eut un soir, et il y eut un matin: ce fut le sixième jour.",
        "tokens": [
          {
            "index": 0,
            "rawWord": "Dieu",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "vit"
          },
          {
            "index": 2,
            "rawWord": "tout"
          },
          {
            "index": 3,
            "rawWord": "ce"
          },
          {
            "index": 4,
            "rawWord": "qu'il"
          },
          {
            "index": 5,
            "rawWord": "avait"
          },
          {
            "index": 6,
            "rawWord": "fait"
          },
          {
            "index": 7,
            "rawWord": "et"
          },
          {
            "index": 8,
            "rawWord": "voici,"
          },
          {
            "index": 9,
            "rawWord": "cela"
          },
          {
            "index": 10,
            "rawWord": "était"
          },
          {
            "index": 11,
            "rawWord": "très"
          },
          {
            "index": 12,
            "rawWord": "bon."
          },
          {
            "index": 13,
            "rawWord": "Ainsi,"
          },
          {
            "index": 14,
            "rawWord": "il"
          },
          {
            "index": 15,
            "rawWord": "y"
          },
          {
            "index": 16,
            "rawWord": "eut"
          },
          {
            "index": 17,
            "rawWord": "un"
          },
          {
            "index": 18,
            "rawWord": "soir,"
          },
          {
            "index": 19,
            "rawWord": "et"
          },
          {
            "index": 20,
            "rawWord": "il"
          },
          {
            "index": 21,
            "rawWord": "y"
          },
          {
            "index": 22,
            "rawWord": "eut"
          },
          {
            "index": 23,
            "rawWord": "un"
          },
          {
            "index": 24,
            "rawWord": "matin:"
          },
          {
            "index": 25,
            "rawWord": "ce"
          },
          {
            "index": 26,
            "rawWord": "fut"
          },
          {
            "index": 27,
            "rawWord": "le"
          },
          {
            "index": 28,
            "rawWord": "sixième"
          },
          {
            "index": 29,
            "rawWord": "jour."
          }
        ]
      }
    }
  }
];
