import { ParallelWordGroup, Passage, Verse, Concept } from '../models/bible.model';

export const PARALLEL_GROUPS: Record<string, ParallelWordGroup> = {
  "g1_1_beginning": {
    id: "g1_1_beginning",
    grammar_pt: "Locução Substantiva Temporal",
    meaning_pt: "Origem primordial do universo e do tempo antes da criação.",
    root_note: "Heb: בְּרֵאשִׁית (Bereshit - Strong H7225) - 'no princípio', derivado de rosh (cabeça/início). Grk: ἐν ἀρχῇ (en archē).",
    linguistic_note: "PT: 'No princípio' | EN: 'In the beginning' | JA: '初めに' (Hajime ni) | FR: 'Au commencement'",
    translations: {
      pt: { word: "No princípio", ipa: "/nu pɾĩ.ˈsi.pju/" },
      en: { word: "In the beginning", ipa: "/ɪn ðə bɪˈɡɪn.ɪŋ/" },
      ja: { word: "初めに", romaji: "Hajime ni", furigana: "はじめに" },
      fr: { word: "Au commencement", ipa: "/o kɔ.mɑ̃s.mɑ̃/" }
    }
  },
  "g1_1_created": {
    id: "g1_1_created",
    grammar_pt: "Verbo (Passado Perfeito)",
    meaning_pt: "Ato exclusivo de Deus de fazer existir a matéria ex nihilo (do nada).",
    root_note: "Heb: בָּרָא (bara - Strong H1254) - criar do nada, atribuição soberana divina. Grk: ἐποίησεν (epoiēsen).",
    linguistic_note: "PT: 'criou' | EN: 'created' | JA: '創造した' (Sōzō shita) | FR: 'créa'",
    translations: {
      pt: { word: "criou", ipa: "/kɾi.ˈow/" },
      en: { word: "created", ipa: "/kɹi.ˈeɪ.tɪd/" },
      ja: { word: "創造した", romaji: "Sōzō shita", furigana: "そうぞうした" },
      fr: { word: "créa", ipa: "/kʁe.a/" }
    }
  },
  "g1_1_god": {
    id: "g1_1_god",
    grammar_pt: "Substantivo Próprio (Plural de Majestade)",
    meaning_pt: "O Ser Supremo, Criador e Sustentador Todo-Poderoso do cosmos.",
    root_note: "Heb: אֱלֹהִים (Elohim - Strong H430) - Deus Criador em plenitude de majestade. Grk: Θεός (Theos).",
    linguistic_note: "PT: 'Deus' | EN: 'God' | JA: '神は' (Kami wa) | FR: 'Dieu'",
    translations: {
      pt: { word: "Deus", ipa: "/ˈdewʃ/" },
      en: { word: "God", ipa: "/ɡɒd/" },
      ja: { word: "神は", romaji: "Kami wa", furigana: "かみは" },
      fr: { word: "Dieu", ipa: "/djø/" }
    }
  },
  "g1_1_heavens": {
    id: "g1_1_heavens",
    grammar_pt: "Substantivo Plural / Artigo",
    meaning_pt: "A expansão cósmica, os céus siderais e o domínio celestial.",
    root_note: "Heb: הַשָּׁמַיִם (hashamayim - Strong H8064) - os céus em plural de grandeza. Grk: τὸν οὐρανόν.",
    linguistic_note: "PT: 'os céus' | EN: 'the heavens' | JA: '天と' (Ten to) | FR: 'les cieux'",
    translations: {
      pt: { word: "os céus", ipa: "/uʃ ˈsɛwʃ/" },
      en: { word: "the heavens", ipa: "/ðə ˈhɛv.ənz/" },
      ja: { word: "天と", romaji: "Ten to", furigana: "てんと" },
      fr: { word: "les cieux", ipa: "/le sjø/" }
    }
  },
  "g1_1_earth": {
    id: "g1_1_earth",
    grammar_pt: "Substantivo Feminino / Artigo",
    meaning_pt: "O planeta terrestre e a esfera da matéria visível criada.",
    root_note: "Heb: הָאָרֶץ (ha'aretz - Strong H776) - a terra física. Grk: τὴν γῆν.",
    linguistic_note: "PT: 'e a terra' | EN: 'and the earth' | JA: '地を' (Chi wo) | FR: 'et la terra'",
    translations: {
      pt: { word: "e a terra", ipa: "/i a ˈtɛ.ʁɐ/" },
      en: { word: "and the earth", ipa: "/ænd ðə ɜːθ/" },
      ja: { word: "地を", romaji: "Chi wo", furigana: "ちを" },
      fr: { word: "et la terre", ipa: "/e la tɛʁ/" }
    }
  },
  "g1_2_formless": {
    id: "g1_2_formless",
    grammar_pt: "Expressão Adjetiva",
    meaning_pt: "Estado amorfo, caótico e não estruturado da matéria inicial.",
    root_note: "Heb: תֹּהוּ (Tohu - Strong H8414) - desolado, sem forma ordenada. Grk: ἀόρατος.",
    linguistic_note: "PT: 'sem forma' | EN: 'formless' | JA: '形がなく' (Katachi ga naku) | FR: 'informe'",
    translations: {
      pt: { word: "sem forma", ipa: "/sẽ ˈfɔʁ.mɐ/" },
      en: { word: "formless", ipa: "/ˈfɔːm.lɪs/" },
      ja: { word: "形がなく", romaji: "Katachi ga naku", furigana: "かたちがなく" },
      fr: { word: "informe", ipa: "/ɛ̃.fɔʁm/" }
    }
  },
  "g1_2_empty": {
    id: "g1_2_empty",
    grammar_pt: "Expressão Adjetiva",
    meaning_pt: "Ausência de habitação e de vida na fase inicial do planeta.",
    root_note: "Heb: וָבֹהוּ (Vabohu - Strong H922) - vazio, despovoado. Grk: ἀκατασκεύαστος.",
    linguistic_note: "PT: 'e vazia' | EN: 'and empty' | JA: '何もなかった' (Nani mo nakatta) | FR: 'et vide'",
    translations: {
      pt: { word: "e vazia", ipa: "/i va.ˈzi.ɐ/" },
      en: { word: "and empty", ipa: "/ænd ˈɛmp.ti/" },
      ja: { word: "何もなかった", romaji: "Nani mo nakatta", furigana: "なにものかった" },
      fr: { word: "et vide", ipa: "/e vid/" }
    }
  },
  "g1_2_darkness": {
    id: "g1_2_darkness",
    grammar_pt: "Substantivo Plural / Sujeito",
    meaning_pt: "Escuridão densa cobrindo as águas do abismo primordial.",
    root_note: "Heb: וְחֹשֶׁךְ (vechoshek - Strong H2822) - trevas primordiais. Grk: σκότος.",
    linguistic_note: "PT: 'havia trevas' | EN: 'darkness was' | JA: 'やみが' (Yami ga) | FR: 'des ténèbres'",
    translations: {
      pt: { word: "havia trevas", ipa: "/a.ˈvi.ɐ ˈtɾɛ.vɐʃ/" },
      en: { word: "darkness was", ipa: "/ˈdɑːk.nɪs wɒz/" },
      ja: { word: "やみが", romaji: "Yami ga", furigana: "やみが" },
      fr: { word: "des ténèbres", ipa: "/de te.nɛbʁ/" }
    }
  },
  "g1_2_deep": {
    id: "g1_2_deep",
    grammar_pt: "Substantivo Masculino",
    meaning_pt: "As águas profundas e o oceano abissal não formado.",
    root_note: "Heb: תְּהוֹם (Tehom - Strong H8415) - abismo aquático primordial. Grk: ἄβυσσος.",
    linguistic_note: "PT: 'do abismo' | EN: 'of the deep' | JA: '大水の' (Ōmizu no) | FR: 'de l\'abîme'",
    translations: {
      pt: { word: "do abismo", ipa: "/du a.ˈbiz.mu/" },
      en: { word: "of the deep", ipa: "/ɒv ðə diːp/" },
      ja: { word: "大水の", romaji: "Ōmizu no", furigana: "おおみずの" },
      fr: { word: "de l'abîme", ipa: "/də l a.bim/" }
    }
  },
  "g1_2_spirit": {
    id: "g1_2_spirit",
    grammar_pt: "Substantivo Masculino / Sujeito Divino",
    meaning_pt: "A Terceira Pessoa da Trindade, o Espírito de Deus vivificador.",
    root_note: "Heb: וְרוּחַ אֱלֹהִים (Ruach Elohim - Strong H7307 / H430) - Sopro/Espírito de Deus. Grk: πνεῦμα θεοῦ.",
    linguistic_note: "PT: 'Espírito de Deus' | EN: 'Spirit of God' | JA: '神の霊が' (Kami no rei ga) | FR: 'l\'esprit de Dieu'",
    translations: {
      pt: { word: "Espírito de Deus", ipa: "/is.ˈpi.ɾi.tu dji ˈdewʃ/" },
      en: { word: "Spirit of God", ipa: "/ˈspɪɹ.ɪt ɒv ɡɒd/" },
      ja: { word: "神の霊が", romaji: "Kami no rei ga", furigana: "かみのれいが" },
      fr: { word: "l'esprit de Dieu", ipa: "/l ɛs.pʁi də djø/" }
    }
  },
  "g1_2_hovering": {
    id: "g1_2_hovering",
    grammar_pt: "Verbo (Imperfeito Continuativo)",
    meaning_pt: "Ação atenciosa, protetora e vivificadora do Espírito sobre a criação.",
    root_note: "Heb: מְרַחֶפֶת (merachephet - Strong H7363) - pairando, chocando como uma ave sobre o ninho. Grk: ἐπεφέρετο.",
    linguistic_note: "PT: 'se movia' | EN: 'was hovering' | JA: '動いていた' (Ugokite ita) | FR: 'se mouvait'",
    translations: {
      pt: { word: "se movia", ipa: "/si mu.ˈvi.ɐ/" },
      en: { word: "was hovering", ipa: "/wəz ˈhʌv.ə.ɹɪŋ/" },
      ja: { word: "動いていた", romaji: "Ugokite ita", furigana: "うごいていた" },
      fr: { word: "se mouvait", ipa: "/sə mu.vɛ/" }
    }
  },
  "g1_3_said": {
    id: "g1_3_said",
    grammar_pt: "Verbo (Passado)",
    meaning_pt: "Decreto por ordem da palavra falada por Deus.",
    root_note: "Heb: וַיֹּאמֶר (Vayomer - Strong H559) - E disse/decretou. Grk: εἶπεν.",
    linguistic_note: "PT: 'E disse Deus' | EN: 'And God said' | JA: '神は仰せられた' (Kami wa Ōserareta) | FR: 'Dieu dit'",
    translations: {
      pt: { word: "E disse Deus", ipa: "/i ˈdji.si ˈdewʃ/" },
      en: { word: "And God said", ipa: "/ænd ɡɒd sɛd/" },
      ja: { word: "神は仰せられた", romaji: "Kami wa Ōserareta", furigana: "かみはおおせられた" },
      fr: { word: "Dieu dit", ipa: "/djø di/" }
    }
  },
  "g1_3_light": {
    id: "g1_3_light",
    grammar_pt: "Substantivo Feminino",
    meaning_pt: "Criação da luz primordial que ilumina o cosmos.",
    root_note: "Heb: יְהִי אוֹר (Yehi or - Strong H216) - Haja luz. Grk: φῶς.",
    linguistic_note: "PT: 'Haja luz' | EN: 'Let there be light' | JA: '光があれ' (Hikari ga are) | FR: 'Que la lumière soit'",
    translations: {
      pt: { word: "Haja luz", ipa: "/ˈa.ʒɐ lus/" },
      en: { word: "Let there be light", ipa: "/lɛt ðɛə biː laɪt/" },
      ja: { word: "光があれ", romaji: "Hikari ga are", furigana: "ひかりがあれ" },
      fr: { word: "Que la lumière soit", ipa: "/kə la ly.mi.ɛʁ swa/" }
    }
  },
  "g1_3_was_light": {
    id: "g1_3_was_light",
    grammar_pt: "Verbo / Substantivo (Cumprimento)",
    meaning_pt: "A manifestação instantânea da luz em resposta ao mandato divino.",
    root_note: "Heb: וַיְהִי-אוֹר (Vayehi-or - Strong H1961 / H216) - E houve luz. Grk: ἐγένετο φῶς.",
    linguistic_note: "PT: 'e houve luz' | EN: 'and there was light' | JA: 'すると光があった' (Suruto hikari ga atta) | FR: 'Et la lumière fut'",
    translations: {
      pt: { word: "e houve luz", ipa: "/i ˈo.vi lus/" },
      en: { word: "and there was light", ipa: "/ænd ðɛə wɒz laɪt/" },
      ja: { word: "すると光があった", romaji: "Suruto hikari ga atta", furigana: "するとひかりがあった" },
      fr: { word: "Et la lumière fut", ipa: "/e la ly.mi.ɛʁ fy/" }
    }
  },
  "g1_16_luminares": {
    id: "g1_16_luminares",
    grammar_pt: "Substantivo Masculino Plural",
    meaning_pt: "Os dois grandes corpos celestes luminosos (Sol e Lua) estabelecidos no firmamento.",
    root_note: "Heb: הַמְּאֹרֹת (Hame'orot - Strong H3974) - os luminares/portadores de luz. Grk: φωστῆρας.",
    linguistic_note: "PT: 'luminares' | EN: 'lights' | JA: '光る物' (Hikaru mono) | FR: 'luminaires'",
    translations: {
      pt: { word: "luminares", ipa: "/lu.mi.ˈna.ɾis/" },
      en: { word: "lights", ipa: "/laɪts/" },
      ja: { word: "光る物", romaji: "Hikaru mono", furigana: "ひかるもの" },
      fr: { word: "luminaires", ipa: "/ly.mi.nɛʁ/" }
    }
  },
  "g1_16_made": {
    id: "g1_16_made",
    grammar_pt: "Verbo (Passado)",
    meaning_pt: "Ato de fazer, estruturar e ordenar o Sol, a Lua e as estrelas.",
    root_note: "Heb: וַיַּעַשׂ (Vaya'as - Strong H6213) - E fez/organizou. Grk: ἐποίησεν.",
    linguistic_note: "PT: 'fez' | EN: 'made' | JA: '造られた' (Tsukurareta) | FR: 'fit'",
    translations: {
      pt: { word: "fez", ipa: "/feʃ/" },
      en: { word: "made", ipa: "/meɪd/" },
      ja: { word: "造られた", romaji: "Tsukurareta", furigana: "つくられた" },
      fr: { word: "fit", ipa: "/fi/" }
    }
  },
  "g1_16_stars": {
    id: "g1_16_stars",
    grammar_pt: "Substantivo Plural",
    meaning_pt: "A criação de todas as estrelas e corpos cósmicos do universo.",
    root_note: "Heb: הַכּוֹכָבִים (Hakochavim - Strong H3556) - as estrelas. Grk: ἀστέρας.",
    linguistic_note: "PT: 'as estrelas' | EN: 'the stars' | JA: '星を' (Hoshi wo) | FR: 'les étoiles'",
    translations: {
      pt: { word: "as estrelas", ipa: "/ɐʃ is.ˈtɾɛ.lɐʃ/" },
      en: { word: "the stars", ipa: "/ðə stɑːz/" },
      ja: { word: "星を", romaji: "Hoshi wo", furigana: "ほしを" },
      fr: { word: "les étoiles", ipa: "/le z etwal/" }
    }
  }
};

export const CONCEPTS: Record<string, Concept> = PARALLEL_GROUPS as any;
export const DICTIONARY_PT: Record<string, any> = {};
export const DICTIONARY_EN: Record<string, any> = {};
export const DICTIONARY_FR: Record<string, any> = {};
export const DICTIONARY_JA: Record<string, any> = {};

export const PASSAGES: Passage[] = [
  {
    id: 'gen-1',
    reference: 'Gênesis 1:1–31',
    title: 'A Criação do Mundo',
    description: 'Narrativa completa dos seis dias da criação do universo, da terra, da vida e da humanidade.',
    totalVerses: 31
  },
  {
    id: 'gen-2',
    reference: 'Gênesis 2:1–25',
    title: 'O Jardim do Éden e a Humanidade',
    description: 'A criação do homem e da mulher, o Jardim do Éden e a instituição do casamento.',
    totalVerses: 25
  },
  {
    id: 'gen-3',
    reference: 'Gênesis 3:1–24',
    title: 'A Queda da Humanidade',
    description: 'A tentação pela serpente, a desobediência do homem, a promessa de redenção e a expulsão do Éden.',
    totalVerses: 24
  },
  {
    id: 'gen-4',
    reference: 'Gênesis 4:1–26',
    title: 'Caim e Abel',
    description: 'O primeiro homicídio, a linhagem de Caim e o nascimento de Sete.',
    totalVerses: 26
  },
  {
    id: 'gen-5',
    reference: 'Gênesis 5:1–32',
    title: 'Genealogia de Adão a Noé',
    description: 'A linhagem dos patriarcas pré-diluvianos de Adão até Noé e seus filhos.',
    totalVerses: 32
  },
  {
    id: 'gen-6',
    reference: 'Gênesis 6:1–22',
    title: 'A Corrupção da Terra e a Arca',
    description: 'A maldade humana cresce sobre a terra, a ordem divina para construir a arca e a salvação de Noé.',
    totalVerses: 22
  },
  {
    id: 'gen-7',
    reference: 'Gênesis 7:1–24',
    title: 'O Dilúvio Sobre a Terra',
    description: 'A entrada dos animais na arca, as fontes do grande abismo se rompem e a terra é coberta pelas águas.',
    totalVerses: 24
  },
  {
    id: 'gen-8',
    reference: 'Gênesis 8:1–22',
    title: 'O Fim do Dilúvio e a Promessa',
    description: 'As águas diminuem, a pomba é solta, Noé sai da arca e oferece um sacrifício a Deus.',
    totalVerses: 22
  },
  {
    id: 'gen-9',
    reference: 'Gênesis 9:1–29',
    title: 'A Aliança com Noé e o Arco-Íris',
    description: 'O pacto de Deus com a humanidade, o sinal do arco-íris e a bênção de Noé aos seus filhos.',
    totalVerses: 29
  },
  {
    id: 'gen-10',
    reference: 'Gênesis 10:1–32',
    title: 'A Tabela das Nações',
    description: 'A descendência de Sem, Cão e Jafé e a formação dos povos antigos.',
    totalVerses: 32
  },
  {
    id: 'gen-11',
    reference: 'Gênesis 11:1–32',
    title: 'A Torre de Babel e a Linhagem de Abrão',
    description: 'A confusão das línguas em Babel e a genealogia que leva a Abrão.',
    totalVerses: 32
  },
  {
    id: 'gen-12',
    reference: 'Gênesis 12:1–20',
    title: 'O Chamado e a Viagem de Abrão',
    description: 'A promessa de Deus a Abrão, sua ida para Canaã e sua jornada ao Egito.',
    totalVerses: 20
  },
  {
    id: 'gen-13',
    reference: 'Gênesis 13:1–18',
    title: 'Abrão e Ló se Separam',
    description: 'A prosperidade de Abrão e Ló, a escolha de Ló pelas campinas de Sodoma e a promessa reafirmada.',
    totalVerses: 18
  },
  {
    id: 'gen-14',
    reference: 'Gênesis 14:1–24',
    title: 'A Vitória de Abrão e Melquisedeque',
    description: 'A guerra dos reis, o resgate de Ló e o encontro com o rei de Salém.',
    totalVerses: 24
  },
  {
    id: 'gen-15',
    reference: 'Gênesis 15:1–21',
    title: 'A Aliança de Deus com Abrão',
    description: 'A visão de Abrão, a fé imputada por justiça e o pacto das metades.',
    totalVerses: 21
  },
  {
    id: 'gen-16',
    reference: 'Gênesis 16:1–16',
    title: 'Hagar e o Nascimento de Ismael',
    description: 'A tentativa humana com Hagar, o encontro com o Anjo do Senhor e o nascimento de Ismael.',
    totalVerses: 16
  },
  {
    id: 'gen-17',
    reference: 'Gênesis 17:1–27',
    title: 'A Aliança da Circuncisão e Abraão',
    description: 'Deus muda os nomes para Abraão e Sara, institui o sinal da circuncisão e promete Isaque.',
    totalVerses: 27
  },
  {
    id: 'gen-18',
    reference: 'Gênesis 18:1–33',
    title: 'Os Três Visitantes e Sodoma',
    description: 'A hospitalidade em Manre, a promessa renovada e a intercessão de Abraão por Sodoma.',
    totalVerses: 33
  },
  {
    id: 'gen-19',
    reference: 'Gênesis 19:1–38',
    title: 'A Destruição de Sodoma e Gomorra',
    description: 'Os anjos resgatam Ló, a chuva de enxofre e fogo e a origem de Moabe e Amom.',
    totalVerses: 38
  },
  {
    id: 'gen-20',
    reference: 'Gênesis 20:1–18',
    title: 'Abraão e Abimeleque em Gerar',
    description: 'Abraão em Gerar, a repreensão a Abimeleque em sonho e a restauração da casa de Abimeleque.',
    totalVerses: 18
  },
  {
    id: 'gen-21',
    reference: 'Gênesis 21:1–34',
    title: 'O Nascimento de Isaque',
    description: 'O cumprimento da promessa, a despedida de Hagar e Ismael e o pacto em Berseba.',
    totalVerses: 34
  },
  {
    id: 'gen-22',
    reference: 'Gênesis 22:1–24',
    title: 'A Prova de Abraão no Monte Moriá',
    description: 'A suprema prova de fé, a provisão do cordeiro em lugar de Isaque e a bênção confirmada.',
    totalVerses: 24
  },
  {
    id: 'gen-23',
    reference: 'Gênesis 23:1–20',
    title: 'A Morte e Sepultamento de Sara',
    description: 'A morte de Sara em Quiriate-Arba e a compra da caverna de Macpela.',
    totalVerses: 20
  },
  {
    id: 'gen-24',
    reference: 'Gênesis 24:1–67',
    title: 'Rebeca Escolhida para Isaque',
    description: 'A missão do servo de Abraão em Padã-Aram, a resposta de Rebeca e o encontro com Isaque.',
    totalVerses: 67
  },
  {
    id: 'gen-25',
    reference: 'Gênesis 25:1–34',
    title: 'Morte de Abraão; Esaú e Jacó',
    description: 'Os filhos de Quetura, a morte de Abraão, o nascimento dos gêmeos Esaú e Jacó e a venda da primogenitura.',
    totalVerses: 34
  },
  {
    id: 'gen-26',
    reference: 'Gênesis 26:1–35',
    title: 'Isaque em Gerar e a Aliança',
    description: 'A fome na terra, a promessa renovada a Isaque, os conflitos pelos poços e a paz com Abimeleque.',
    totalVerses: 35
  },
  {
    id: 'gen-27',
    reference: 'Gênesis 27:1–46',
    title: 'Jacó Obtém a Bênção de Isaque',
    description: 'A estratagema de Rebeca e Jacó para obter a bênção patriarcal e a ira de Esaú.',
    totalVerses: 46
  },
  {
    id: 'gen-28',
    reference: 'Gênesis 28:1–22',
    title: 'A Visão da Escada em Betel',
    description: 'A fuga de Jacó para Padã-Aram, a visão da escada até o céu em Betel e o voto a Deus.',
    totalVerses: 22
  },
  {
    id: 'gen-29',
    reference: 'Gênesis 29:1–35',
    title: 'Jacó, Lia e Raquel em Padã-Aram',
    description: 'Jacó encontra Raquel no poço, trabalha sete anos por ela, é enganado por Labão e casa com Lia e Raquel.',
    totalVerses: 35
  },
  {
    id: 'gen-30',
    reference: 'Gênesis 30:1–43',
    title: 'O Nascimento dos Filhos de Jacó',
    description: 'As disputas entre Lia e Raquel, os nascimentos dos patriarcas e a prosperidade dos rebanhos de Jacó.',
    totalVerses: 43
  },
  {
    id: 'gen-31',
    reference: 'Gênesis 31:1–55',
    title: 'A Partida de Jacó e o Pacto com Labão',
    description: 'Jacó foge de Labão com sua família e rebanhos, o confronto em Gileade e a aliança de paz.',
    totalVerses: 55
  },
  {
    id: 'gen-32',
    reference: 'Gênesis 32:1–32',
    title: 'Jacó Prepara-se e Luta em Peniel',
    description: 'Jacó envia mensageiros a Esaú, teme o encontro e luta com Deus até a alvorada, recebendo o nome Israel.',
    totalVerses: 32
  },
  {
    id: 'gen-33',
    reference: 'Gênesis 33:1–20',
    title: 'O Reencontro de Jacó e Esaú',
    description: 'O abraço reconciliador entre os irmãos e a chegada de Jacó a Siquém.',
    totalVerses: 20
  },
  {
    id: 'gen-34',
    reference: 'Gênesis 34:1–31',
    title: 'O Incidente em Siquém',
    description: 'A violência contra Diná, a vingança de Simeão e Levi e a repreensão de Jacó.',
    totalVerses: 31
  },
  {
    id: 'gen-35',
    reference: 'Gênesis 35:1–29',
    title: 'Deus Abençoa Jacó em Betel',
    description: 'A purificação da família de Jacó, a renovação do pacto em Betel, a morte de Raquel e o sepultamento de Isaque.',
    totalVerses: 29
  },
  {
    id: 'gen-36',
    reference: 'Gênesis 36:1–43',
    title: 'A Descendência e Reis de Edom',
    description: 'As gerações de Esaú, seus chefes e os reis que governaram em Edom.',
    totalVerses: 43
  },
  {
    id: 'gen-37',
    reference: 'Gênesis 37:1–36',
    title: 'José e a Túnica Colorida',
    description: 'Os sonhos de José, o ciúme dos irmãos, a venda de José aos midianitas e sua chegada ao Egito.',
    totalVerses: 36
  },
  {
    id: 'gen-38',
    reference: 'Gênesis 38:1–30',
    title: 'Judá e Tamar',
    description: 'A história de Judá, a viuvez de Tamar, a gestação dos gêmeos Peres e Zerá.',
    totalVerses: 30
  },
  {
    id: 'gen-39',
    reference: 'Gênesis 39:1–23',
    title: 'José na Casa de Potifar',
    description: 'A bênção do Senhor sobre José, a falsa acusação da mulher de Potifar e a prisão.',
    totalVerses: 23
  },
  {
    id: 'gen-40',
    reference: 'Gênesis 40:1–23',
    title: 'José Interpreta Sonhos na Prisão',
    description: 'Os sonhos do copeiro-mor e do padeiro-mor na prisão e as interpretações exatas de José.',
    totalVerses: 23
  },
  {
    id: 'gen-41',
    reference: 'Gênesis 41:1–57',
    title: 'O Sonho de Faraó e a Ascensão de José',
    description: 'Faraó tem sonhos com vacas e espigas, José interpreta os sete anos de fartura e fome e torna-se governador do Egito.',
    totalVerses: 57
  },
  {
    id: 'gen-42',
    reference: 'Gênesis 42:1–38',
    title: 'A Primeira Viagem dos Irmãos ao Egito',
    description: 'A fome atinge Canaã, os irmãos de José vão comprar trigo no Egito e são testados por José.',
    totalVerses: 38
  },
  {
    id: 'gen-43',
    reference: 'Gênesis 43:1–34',
    title: 'A Segunda Viagem ao Egito',
    description: 'Os irmãos retornam ao Egito levando Benjamim e são recebidos no banquete da casa de José.',
    totalVerses: 34
  },
  {
    id: 'gen-44',
    reference: 'Gênesis 44:1–34',
    title: 'A Prova da Taça de Prata',
    description: 'A taça escondida na bagagem de Benjamim e o comovente discurso de intercessão de Judá.',
    totalVerses: 34
  },
  {
    id: 'gen-45',
    reference: 'Gênesis 45:1–28',
    title: 'José se Revela a Seus Irmãos',
    description: 'José chora e revela sua identidade, perdoa seus irmãos e envia carros para buscar seu pai Jacó.',
    totalVerses: 28
  },
  {
    id: 'gen-46',
    reference: 'Gênesis 46:1–34',
    title: 'Jacó e sua Família Mudam para o Egito',
    description: 'Deus fala a Jacó em Berseba, a lista da família de 70 pessoas e o emocionante reencontro com José em Gósen.',
    totalVerses: 34
  },
  {
    id: 'gen-47',
    reference: 'Gênesis 47:1–31',
    title: 'A Família em Gósen e a Fome no Egito',
    description: 'Jacó abençoa Faraó, a administração sábia de José durante a fome e o juramento de não sepultar Jacó no Egito.',
    totalVerses: 31
  },
  {
    id: 'gen-48',
    reference: 'Gênesis 48:1–22',
    title: 'Jacó Abençoa Efraim e Manassés',
    description: 'Jacó adoece, cruza as mãos para abençoar Efraim (o menor) antes de Manassés (o maior).',
    totalVerses: 22
  },
  {
    id: 'gen-49',
    reference: 'Gênesis 49:1–33',
    title: 'A Profecia e Bênção aos 12 Filhos',
    description: 'As profecias finais de Jacó para cada uma das doze tribos de Israel e suas últimas instruções.',
    totalVerses: 33
  },
  {
    id: 'gen-50',
    reference: 'Gênesis 50:1–26',
    title: 'Sepultamento de Jacó e Morte de José',
    description: 'O luto nacional no Egito, o sepultamento de Jacó na caverna de Macpela, o perdão aos irmãos e a morte de José.',
    totalVerses: 26
  },
  {
    id: 'gen-1-1-31',
    reference: 'Gênesis 1:1–31',
    title: 'A Criação do Mundo',
    description: 'Narrativa completa dos seis dias da criação do universo, da terra, da vida e da humanidade.',
    totalVerses: 31
  }
];

export const VERSES: Verse[] = [
  {
    "id": "gen-1-1",
    "passageId": "gen-1",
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
            "rawWord": "No",
            "conceptId": "g1_no"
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
            "rawWord": "os",
            "conceptId": "g1_os"
          },
          {
            "index": 5,
            "rawWord": "céus",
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
        "versionName": "新改訳",
        "fullText": "初めに神は天と地を創造した。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "初めに",
            "conceptId": "beginning"
          },
          {
            "index": 1,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 2,
            "rawWord": "天と",
            "conceptId": "g1_天と"
          },
          {
            "index": 3,
            "rawWord": "地を",
            "conceptId": "earth"
          },
          {
            "index": 4,
            "rawWord": "創造した",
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
            "rawWord": "créa",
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
    "passageId": "gen-1",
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
            "rawWord": "Espírito",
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
            "rawWord": "águas.",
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
        "versionName": "新改訳",
        "fullText": "地は形がなく、何もなかった。やみが大水の上にあり、神の霊が水の上を動いていた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "地は",
            "conceptId": "earth"
          },
          {
            "index": 1,
            "rawWord": "形がなく",
            "conceptId": "formless"
          },
          {
            "index": 2,
            "rawWord": "何もなかった",
            "conceptId": "empty"
          },
          {
            "index": 3,
            "rawWord": "やみが",
            "conceptId": "darkness"
          },
          {
            "index": 4,
            "rawWord": "大水の",
            "conceptId": "deep"
          },
          {
            "index": 5,
            "rawWord": "上に",
            "conceptId": "g1_上に"
          },
          {
            "index": 6,
            "rawWord": "あり",
            "conceptId": "g1_あり"
          },
          {
            "index": 7,
            "rawWord": "神の",
            "conceptId": "god"
          },
          {
            "index": 8,
            "rawWord": "霊が",
            "conceptId": "spirit"
          },
          {
            "index": 9,
            "rawWord": "水の",
            "conceptId": "water"
          },
          {
            "index": 10,
            "rawWord": "上を",
            "conceptId": "g1_上を"
          },
          {
            "index": 11,
            "rawWord": "動いていた",
            "conceptId": "g1_動いていた"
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
            "rawWord": "était",
            "conceptId": "g1_était"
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
            "rawWord": "ténèbres",
            "conceptId": "darkness"
          },
          {
            "index": 11,
            "rawWord": "à",
            "conceptId": "g1_à"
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
            "rawWord": "l'abîme,",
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
    "passageId": "gen-1",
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
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「光があれ。」すると光があった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "仰せられた",
            "conceptId": "g1_仰せられた"
          },
          {
            "index": 2,
            "rawWord": "「"
          },
          {
            "index": 3,
            "rawWord": "光があれ",
            "conceptId": "g1_光があれ"
          },
          {
            "index": 4,
            "rawWord": "」"
          },
          {
            "index": 5,
            "rawWord": "すると",
            "conceptId": "g1_すると"
          },
          {
            "index": 6,
            "rawWord": "光があった",
            "conceptId": "g1_光があった"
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
            "rawWord": "lumière",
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
            "rawWord": "lumière",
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
    "passageId": "gen-1",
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
            "rawWord": "separação",
            "conceptId": "g1_separação"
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
        "versionName": "新改訳",
        "fullText": "神は光を良しと見られた。神は光とやみを分けられた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "光を",
            "conceptId": "light"
          },
          {
            "index": 2,
            "rawWord": "良しと",
            "conceptId": "good"
          },
          {
            "index": 3,
            "rawWord": "見られた",
            "conceptId": "g1_見られた"
          },
          {
            "index": 4,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 5,
            "rawWord": "光と",
            "conceptId": "g1_光と"
          },
          {
            "index": 6,
            "rawWord": "やみ",
            "conceptId": "darkness"
          },
          {
            "index": 7,
            "rawWord": "を",
            "conceptId": "g1_を"
          },
          {
            "index": 8,
            "rawWord": "分けられた",
            "conceptId": "g1_分けられた"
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
            "rawWord": "lumière",
            "conceptId": "light"
          },
          {
            "index": 5,
            "rawWord": "était",
            "conceptId": "g1_était"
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
            "rawWord": "sépara",
            "conceptId": "g1_sépara"
          },
          {
            "index": 10,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 11,
            "rawWord": "lumière",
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
            "rawWord": "ténèbres.",
            "conceptId": "darkness"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-5",
    "passageId": "gen-1",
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
            "rawWord": "à",
            "conceptId": "g1_à"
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
            "rawWord": "às",
            "conceptId": "g1_às"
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
            "rawWord": "manhã,",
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
        "fullText": "God called the light \"day,\" and the darkness he called \"night.\" And there was evening, and there was morning—the first day.",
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
            "rawWord": "morning—the",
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
        "versionName": "新改訳",
        "fullText": "神は光を昼と名づけ、やみを夜と名づけられた。夕があり、朝があった。第一日。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "光を",
            "conceptId": "light"
          },
          {
            "index": 2,
            "rawWord": "昼と",
            "conceptId": "day"
          },
          {
            "index": 3,
            "rawWord": "名づけ",
            "conceptId": "g1_名づけ"
          },
          {
            "index": 4,
            "rawWord": "やみ",
            "conceptId": "darkness"
          },
          {
            "index": 5,
            "rawWord": "を",
            "conceptId": "g1_を"
          },
          {
            "index": 6,
            "rawWord": "夜と",
            "conceptId": "night"
          },
          {
            "index": 7,
            "rawWord": "名づけられた",
            "conceptId": "g1_名づけられた"
          },
          {
            "index": 8,
            "rawWord": "夕があり",
            "conceptId": "evening"
          },
          {
            "index": 9,
            "rawWord": "朝があった",
            "conceptId": "morning"
          },
          {
            "index": 10,
            "rawWord": "第一日",
            "conceptId": "day"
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
            "rawWord": "lumière",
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
            "rawWord": "ténèbres",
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
    "passageId": "gen-1",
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
            "rawWord": "expansão",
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
            "rawWord": "águas,",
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
            "rawWord": "separação",
            "conceptId": "g1_separação"
          },
          {
            "index": 13,
            "rawWord": "entre",
            "conceptId": "g1_entre"
          },
          {
            "index": 14,
            "rawWord": "águas",
            "conceptId": "water"
          },
          {
            "index": 15,
            "rawWord": "e",
            "conceptId": "g1_e"
          },
          {
            "index": 16,
            "rawWord": "águas.",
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
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「大空が水の間をつくり、水と水とを分けよ。」",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "仰せられた",
            "conceptId": "g1_仰せられた"
          },
          {
            "index": 2,
            "rawWord": "「"
          },
          {
            "index": 3,
            "rawWord": "大空が",
            "conceptId": "g1_大空が"
          },
          {
            "index": 4,
            "rawWord": "水の",
            "conceptId": "water"
          },
          {
            "index": 5,
            "rawWord": "間をつくり",
            "conceptId": "g1_間をつくり"
          },
          {
            "index": 6,
            "rawWord": "水と",
            "conceptId": "g1_水と"
          },
          {
            "index": 7,
            "rawWord": "水と",
            "conceptId": "g1_水と"
          },
          {
            "index": 8,
            "rawWord": "を",
            "conceptId": "g1_を"
          },
          {
            "index": 9,
            "rawWord": "分けよ",
            "conceptId": "g1_分けよ"
          },
          {
            "index": 10,
            "rawWord": "」"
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
            "rawWord": "étendue",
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
            "rawWord": "sépare",
            "conceptId": "g1_sépare"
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
    "passageId": "gen-1",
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
            "rawWord": "expansão,",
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
            "rawWord": "separação",
            "conceptId": "g1_separação"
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
            "rawWord": "águas",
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
            "rawWord": "expansão",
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
            "rawWord": "águas",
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
            "rawWord": "expansão;",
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
        "versionName": "新改訳",
        "fullText": "神は大空をつくり、大空の下の水と、大空の上と水を分けられた。そのようになった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "大空を",
            "conceptId": "firmament"
          },
          {
            "index": 2,
            "rawWord": "つくり",
            "conceptId": "g1_つくり"
          },
          {
            "index": 3,
            "rawWord": "大空の",
            "conceptId": "firmament"
          },
          {
            "index": 4,
            "rawWord": "下",
            "conceptId": "g1_下"
          },
          {
            "index": 5,
            "rawWord": "の",
            "conceptId": "g1_の"
          },
          {
            "index": 6,
            "rawWord": "水と",
            "conceptId": "g1_水と"
          },
          {
            "index": 7,
            "rawWord": "大空の",
            "conceptId": "firmament"
          },
          {
            "index": 8,
            "rawWord": "上",
            "conceptId": "g1_上"
          },
          {
            "index": 9,
            "rawWord": "と",
            "conceptId": "g1_と"
          },
          {
            "index": 10,
            "rawWord": "水",
            "conceptId": "water"
          },
          {
            "index": 11,
            "rawWord": "を",
            "conceptId": "g1_を"
          },
          {
            "index": 12,
            "rawWord": "分けられた",
            "conceptId": "g1_分けられた"
          },
          {
            "index": 13,
            "rawWord": "そのようになった",
            "conceptId": "g1_そのようになった"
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
            "rawWord": "l'étendue,",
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
            "rawWord": "sépara",
            "conceptId": "g1_sépara"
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
            "rawWord": "l'étendue",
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
            "rawWord": "l'étendue.",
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
    "passageId": "gen-1",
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
            "rawWord": "à",
            "conceptId": "g1_à"
          },
          {
            "index": 4,
            "rawWord": "expansão",
            "conceptId": "firmament"
          },
          {
            "index": 5,
            "rawWord": "Céus,",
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
            "rawWord": "manhã,",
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
        "fullText": "God called the vault \"sky.\" And there was evening, and there was morning—the second day.",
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
            "rawWord": "morning—the",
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
        "versionName": "新改訳",
        "fullText": "神は大空を天と名づけられた。夕があり、朝があった。第二日。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "大空を",
            "conceptId": "firmament"
          },
          {
            "index": 2,
            "rawWord": "天と",
            "conceptId": "g1_天と"
          },
          {
            "index": 3,
            "rawWord": "名づけられた",
            "conceptId": "g1_名づけられた"
          },
          {
            "index": 4,
            "rawWord": "夕があり",
            "conceptId": "evening"
          },
          {
            "index": 5,
            "rawWord": "朝があった",
            "conceptId": "morning"
          },
          {
            "index": 6,
            "rawWord": "第二日",
            "conceptId": "day"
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
            "rawWord": "appela",
            "conceptId": "g1_appela"
          },
          {
            "index": 2,
            "rawWord": "l'étendue",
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
    "passageId": "gen-1",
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
            "rawWord": "águas",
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
            "rawWord": "céus",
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
            "rawWord": "apareça",
            "conceptId": "g1_apareça"
          },
          {
            "index": 13,
            "rawWord": "a",
            "conceptId": "g1_a"
          },
          {
            "index": 14,
            "rawWord": "porção",
            "conceptId": "g1_porção"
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
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「天の下の水が一所に集まり、かわいた地が現れよ。」そのようになった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "仰せられた",
            "conceptId": "g1_仰せられた"
          },
          {
            "index": 2,
            "rawWord": "「"
          },
          {
            "index": 3,
            "rawWord": "天の",
            "conceptId": "heavens"
          },
          {
            "index": 4,
            "rawWord": "下",
            "conceptId": "g1_下"
          },
          {
            "index": 5,
            "rawWord": "の",
            "conceptId": "g1_の"
          },
          {
            "index": 6,
            "rawWord": "水",
            "conceptId": "water"
          },
          {
            "index": 7,
            "rawWord": "が",
            "conceptId": "g1_が"
          },
          {
            "index": 8,
            "rawWord": "一所に",
            "conceptId": "g1_一所に"
          },
          {
            "index": 9,
            "rawWord": "集まり",
            "conceptId": "g1_集まり"
          },
          {
            "index": 10,
            "rawWord": "かわいた",
            "conceptId": "g1_かわいた"
          },
          {
            "index": 11,
            "rawWord": "地",
            "conceptId": "earth"
          },
          {
            "index": 12,
            "rawWord": "が",
            "conceptId": "g1_が"
          },
          {
            "index": 13,
            "rawWord": "現れよ",
            "conceptId": "g1_現れよ"
          },
          {
            "index": 14,
            "rawWord": "」"
          },
          {
            "index": 15,
            "rawWord": "そのようになった",
            "conceptId": "g1_そのようになった"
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
    "passageId": "gen-1",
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
            "rawWord": "à",
            "conceptId": "g1_à"
          },
          {
            "index": 4,
            "rawWord": "porção",
            "conceptId": "g1_porção"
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
            "rawWord": "águas",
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
        "versionName": "新改訳",
        "fullText": "神はかわいた地を陸と名づけ、水の集まった所を海と名づけられた。神はそれを良しと見られた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "かわいた",
            "conceptId": "g1_かわいた"
          },
          {
            "index": 2,
            "rawWord": "地を",
            "conceptId": "earth"
          },
          {
            "index": 3,
            "rawWord": "陸と",
            "conceptId": "g1_陸と"
          },
          {
            "index": 4,
            "rawWord": "名づけ",
            "conceptId": "g1_名づけ"
          },
          {
            "index": 5,
            "rawWord": "水の",
            "conceptId": "water"
          },
          {
            "index": 6,
            "rawWord": "集まった",
            "conceptId": "g1_集まった"
          },
          {
            "index": 7,
            "rawWord": "所を",
            "conceptId": "g1_所を"
          },
          {
            "index": 8,
            "rawWord": "海と",
            "conceptId": "g1_海と"
          },
          {
            "index": 9,
            "rawWord": "名づけられた",
            "conceptId": "g1_名づけられた"
          },
          {
            "index": 10,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 11,
            "rawWord": "それを",
            "conceptId": "g1_それを"
          },
          {
            "index": 12,
            "rawWord": "良しと",
            "conceptId": "good"
          },
          {
            "index": 13,
            "rawWord": "見られた",
            "conceptId": "g1_見られた"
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
            "rawWord": "était",
            "conceptId": "g1_était"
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
    "passageId": "gen-1",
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
            "rawWord": "dê",
            "conceptId": "g1_dê"
          },
          {
            "index": 11,
            "rawWord": "semente,",
            "conceptId": "g1_semente"
          },
          {
            "index": 12,
            "rawWord": "árvore",
            "conceptId": "tree"
          },
          {
            "index": 13,
            "rawWord": "frutífera",
            "conceptId": "g1_frutífera"
          },
          {
            "index": 14,
            "rawWord": "que",
            "conceptId": "g1_que"
          },
          {
            "index": 15,
            "rawWord": "dê",
            "conceptId": "g1_dê"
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
            "rawWord": "espécie,",
            "conceptId": "g1_espécie"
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
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「地は植物を、種を生じる草、種のある実を結ぶ果樹を、それぞれの種類にしたがって地の上に生ぜよ。」そのようになった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "仰せられた",
            "conceptId": "g1_仰せられた"
          },
          {
            "index": 2,
            "rawWord": "「"
          },
          {
            "index": 3,
            "rawWord": "地は",
            "conceptId": "earth"
          },
          {
            "index": 4,
            "rawWord": "植物を",
            "conceptId": "vegetation"
          },
          {
            "index": 5,
            "rawWord": "種を",
            "conceptId": "g1_種を"
          },
          {
            "index": 6,
            "rawWord": "生じる",
            "conceptId": "g1_生じる"
          },
          {
            "index": 7,
            "rawWord": "草",
            "conceptId": "vegetation"
          },
          {
            "index": 8,
            "rawWord": "種のある",
            "conceptId": "g1_種のある"
          },
          {
            "index": 9,
            "rawWord": "実を結ぶ",
            "conceptId": "g1_実を結ぶ"
          },
          {
            "index": 10,
            "rawWord": "果樹を",
            "conceptId": "tree"
          },
          {
            "index": 11,
            "rawWord": "それぞれの",
            "conceptId": "g1_それぞれの"
          },
          {
            "index": 12,
            "rawWord": "種",
            "conceptId": "g1_種"
          },
          {
            "index": 13,
            "rawWord": "類にしたがって",
            "conceptId": "g1_類にしたがって"
          },
          {
            "index": 14,
            "rawWord": "地の",
            "conceptId": "earth"
          },
          {
            "index": 15,
            "rawWord": "上に",
            "conceptId": "g1_上に"
          },
          {
            "index": 16,
            "rawWord": "生ぜよ",
            "conceptId": "g1_生ぜよ"
          },
          {
            "index": 17,
            "rawWord": "」"
          },
          {
            "index": 18,
            "rawWord": "そのようになった",
            "conceptId": "g1_そのようになった"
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
            "rawWord": "espèce",
            "conceptId": "g1_espèce"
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
    "passageId": "gen-1",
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
            "rawWord": "espécie,",
            "conceptId": "g1_espécie"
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
            "rawWord": "árvore",
            "conceptId": "tree"
          },
          {
            "index": 15,
            "rawWord": "frutífera,",
            "conceptId": "g1_frutífera"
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
            "rawWord": "espécie;",
            "conceptId": "g1_espécie"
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
        "versionName": "新改訳",
        "fullText": "地は植物を、すなわち種を生じる草を、それぞれの種類にしたがって、また種のある実を結ぶ木を、それぞれの種類にしたがって生じさせた。神はそれを良しと見られた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "地は",
            "conceptId": "earth"
          },
          {
            "index": 1,
            "rawWord": "植物を",
            "conceptId": "vegetation"
          },
          {
            "index": 2,
            "rawWord": "すなわち",
            "conceptId": "g1_すなわち"
          },
          {
            "index": 3,
            "rawWord": "種を",
            "conceptId": "g1_種を"
          },
          {
            "index": 4,
            "rawWord": "生じる",
            "conceptId": "g1_生じる"
          },
          {
            "index": 5,
            "rawWord": "草",
            "conceptId": "vegetation"
          },
          {
            "index": 6,
            "rawWord": "を",
            "conceptId": "g1_を"
          },
          {
            "index": 7,
            "rawWord": "それぞれの",
            "conceptId": "g1_それぞれの"
          },
          {
            "index": 8,
            "rawWord": "種",
            "conceptId": "g1_種"
          },
          {
            "index": 9,
            "rawWord": "類にしたがって",
            "conceptId": "g1_類にしたがって"
          },
          {
            "index": 10,
            "rawWord": "また",
            "conceptId": "g1_また"
          },
          {
            "index": 11,
            "rawWord": "種のある",
            "conceptId": "g1_種のある"
          },
          {
            "index": 12,
            "rawWord": "実を結ぶ",
            "conceptId": "g1_実を結ぶ"
          },
          {
            "index": 13,
            "rawWord": "木を",
            "conceptId": "tree"
          },
          {
            "index": 14,
            "rawWord": "それぞれの",
            "conceptId": "g1_それぞれの"
          },
          {
            "index": 15,
            "rawWord": "種",
            "conceptId": "g1_種"
          },
          {
            "index": 16,
            "rawWord": "類にしたがって",
            "conceptId": "g1_類にしたがって"
          },
          {
            "index": 17,
            "rawWord": "生じさせた",
            "conceptId": "g1_生じさせた"
          },
          {
            "index": 18,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 19,
            "rawWord": "それを",
            "conceptId": "g1_それを"
          },
          {
            "index": 20,
            "rawWord": "良しと",
            "conceptId": "good"
          },
          {
            "index": 21,
            "rawWord": "見られた",
            "conceptId": "g1_見られた"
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
            "rawWord": "espèce,",
            "conceptId": "g1_espèce"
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
            "rawWord": "espèce.",
            "conceptId": "g1_espèce"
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
            "rawWord": "était",
            "conceptId": "g1_était"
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
    "passageId": "gen-1",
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
            "rawWord": "manhã,",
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
        "fullText": "And there was evening, and there was morning—the third day.",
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
            "rawWord": "morning—the",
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
        "versionName": "新改訳",
        "fullText": "夕があり、朝があった。第三日。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "夕があり",
            "conceptId": "evening"
          },
          {
            "index": 1,
            "rawWord": "朝があった",
            "conceptId": "morning"
          },
          {
            "index": 2,
            "rawWord": "第三日",
            "conceptId": "day"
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
            "rawWord": "troisième",
            "conceptId": "g1_troisième"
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
    "passageId": "gen-1",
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
            "rawWord": "expansão",
            "conceptId": "firmament"
          },
          {
            "index": 7,
            "rawWord": "dos",
            "conceptId": "g1_dos"
          },
          {
            "index": 8,
            "rawWord": "céus,",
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
            "rawWord": "separação",
            "conceptId": "g1_separação"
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
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「天の大空に光る物があって、昼と夜とを分けよ。季節、日、年のためのしるしとなれ。」",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "仰せられた",
            "conceptId": "g1_仰せられた"
          },
          {
            "index": 2,
            "rawWord": "「"
          },
          {
            "index": 3,
            "rawWord": "天の",
            "conceptId": "heavens"
          },
          {
            "index": 4,
            "rawWord": "大空に",
            "conceptId": "g1_大空に"
          },
          {
            "index": 5,
            "rawWord": "光る",
            "conceptId": "g1_光る"
          },
          {
            "index": 6,
            "rawWord": "物があって",
            "conceptId": "g1_物があって"
          },
          {
            "index": 7,
            "rawWord": "昼と",
            "conceptId": "day"
          },
          {
            "index": 8,
            "rawWord": "夜と",
            "conceptId": "night"
          },
          {
            "index": 9,
            "rawWord": "を",
            "conceptId": "g1_を"
          },
          {
            "index": 10,
            "rawWord": "分けよ",
            "conceptId": "g1_分けよ"
          },
          {
            "index": 11,
            "rawWord": "季節",
            "conceptId": "g1_季節"
          },
          {
            "index": 12,
            "rawWord": "日",
            "conceptId": "day"
          },
          {
            "index": 13,
            "rawWord": "年の",
            "conceptId": "g1_年の"
          },
          {
            "index": 14,
            "rawWord": "ためのしるしとなれ",
            "conceptId": "g1_ためのしるしとなれ"
          },
          {
            "index": 15,
            "rawWord": "」"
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
            "rawWord": "l'étendue",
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
            "rawWord": "séparer",
            "conceptId": "g1_séparer"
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
            "rawWord": "époques,",
            "conceptId": "g1_époques"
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
            "rawWord": "années;",
            "conceptId": "g1_années"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-15",
    "passageId": "gen-1",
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
            "rawWord": "expansão",
            "conceptId": "firmament"
          },
          {
            "index": 6,
            "rawWord": "dos",
            "conceptId": "g1_dos"
          },
          {
            "index": 7,
            "rawWord": "céus,",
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
        "versionName": "新改訳",
        "fullText": "「それらは天の大空で光る物となり、地の上を照らせ。」そのようになった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "「"
          },
          {
            "index": 1,
            "rawWord": "それらは",
            "conceptId": "g1_それらは"
          },
          {
            "index": 2,
            "rawWord": "天の",
            "conceptId": "heavens"
          },
          {
            "index": 3,
            "rawWord": "大空",
            "conceptId": "firmament"
          },
          {
            "index": 4,
            "rawWord": "で",
            "conceptId": "g1_で"
          },
          {
            "index": 5,
            "rawWord": "光る",
            "conceptId": "g1_光る"
          },
          {
            "index": 6,
            "rawWord": "物となり",
            "conceptId": "g1_物となり"
          },
          {
            "index": 7,
            "rawWord": "地の",
            "conceptId": "earth"
          },
          {
            "index": 8,
            "rawWord": "上を",
            "conceptId": "g1_上を"
          },
          {
            "index": 9,
            "rawWord": "照らせ",
            "conceptId": "g1_照らせ"
          },
          {
            "index": 10,
            "rawWord": "」"
          },
          {
            "index": 11,
            "rawWord": "そのようになった",
            "conceptId": "g1_そのようになった"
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
            "rawWord": "l'étendue",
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
            "rawWord": "éclairer",
            "conceptId": "g1_éclairer"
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
    "passageId": "gen-1",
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
        "fullText": "God made two great lights—the greater light to govern the day and the lesser light to govern the night. He also made the stars.",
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
            "rawWord": "lights—the",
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
        "versionName": "新改訳",
        "fullText": "神は二つの大きな光る物を造られた。大きいほうの光る物には昼を司らせ、小さいほうの光る物には夜を司らせられた。また星を造られた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "二つの",
            "conceptId": "g1_二つの"
          },
          {
            "index": 2,
            "rawWord": "大きな",
            "conceptId": "g1_大きな"
          },
          {
            "index": 3,
            "rawWord": "光る",
            "conceptId": "g1_光る"
          },
          {
            "index": 4,
            "rawWord": "物を",
            "conceptId": "g1_物を"
          },
          {
            "index": 5,
            "rawWord": "造られた",
            "conceptId": "g1_造られた"
          },
          {
            "index": 6,
            "rawWord": "大きいほうの",
            "conceptId": "g1_大きいほうの"
          },
          {
            "index": 7,
            "rawWord": "光る",
            "conceptId": "g1_光る"
          },
          {
            "index": 8,
            "rawWord": "物には",
            "conceptId": "g1_16_luminares"
          },
          {
            "index": 9,
            "rawWord": "昼を",
            "conceptId": "g1_昼を"
          },
          {
            "index": 10,
            "rawWord": "司らせ",
            "conceptId": "g1_司らせ"
          },
          {
            "index": 11,
            "rawWord": "小さい",
            "conceptId": "g1_小さい"
          },
          {
            "index": 12,
            "rawWord": "ほうの",
            "conceptId": "g1_ほうの"
          },
          {
            "index": 13,
            "rawWord": "光る",
            "conceptId": "g1_光る"
          },
          {
            "index": 14,
            "rawWord": "物には",
            "conceptId": "g1_16_luminares"
          },
          {
            "index": 15,
            "rawWord": "夜を",
            "conceptId": "g1_夜を"
          },
          {
            "index": 16,
            "rawWord": "司らせ",
            "conceptId": "g1_司らせ"
          },
          {
            "index": 17,
            "rawWord": "られた",
            "conceptId": "g1_られた"
          },
          {
            "index": 18,
            "rawWord": "また",
            "conceptId": "g1_また"
          },
          {
            "index": 19,
            "rawWord": "星を",
            "conceptId": "g1_星を"
          },
          {
            "index": 20,
            "rawWord": "造られた",
            "conceptId": "g1_造られた"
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
            "rawWord": "présider",
            "conceptId": "g1_présider"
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
            "rawWord": "présider",
            "conceptId": "g1_présider"
          },
          {
            "index": 21,
            "rawWord": "à",
            "conceptId": "g1_à"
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
            "rawWord": "étoiles.",
            "conceptId": "g1_étoiles"
          }
        ]
      }
    }
  },
  {
    "id": "gen-1-17",
    "passageId": "gen-1",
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
            "rawWord": "pôs",
            "conceptId": "g1_pôs"
          },
          {
            "index": 4,
            "rawWord": "na",
            "conceptId": "g1_na"
          },
          {
            "index": 5,
            "rawWord": "expansão",
            "conceptId": "firmament"
          },
          {
            "index": 6,
            "rawWord": "dos",
            "conceptId": "g1_dos"
          },
          {
            "index": 7,
            "rawWord": "céus",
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
        "versionName": "新改訳",
        "fullText": "神はそれらを天の大空に置き、地の上を照らさせ、",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "それらを",
            "conceptId": "g1_それらを"
          },
          {
            "index": 2,
            "rawWord": "天の",
            "conceptId": "heavens"
          },
          {
            "index": 3,
            "rawWord": "大空に",
            "conceptId": "g1_大空に"
          },
          {
            "index": 4,
            "rawWord": "置き",
            "conceptId": "g1_置き"
          },
          {
            "index": 5,
            "rawWord": "地の",
            "conceptId": "earth"
          },
          {
            "index": 6,
            "rawWord": "上を",
            "conceptId": "g1_上を"
          },
          {
            "index": 7,
            "rawWord": "照らさせ",
            "conceptId": "g1_照らさせ"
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
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 2,
            "rawWord": "plaça",
            "conceptId": "g1_plaça"
          },
          {
            "index": 3,
            "rawWord": "dans",
            "conceptId": "g1_dans"
          },
          {
            "index": 4,
            "rawWord": "l'étendue",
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
            "rawWord": "éclairer",
            "conceptId": "g1_éclairer"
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
    "passageId": "gen-1",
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
            "rawWord": "separação",
            "conceptId": "g1_separação"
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
        "versionName": "新改訳",
        "fullText": "昼と夜とを司らせ、光とやみとを分けさせられた。神はそれを良しと見られた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "昼と",
            "conceptId": "day"
          },
          {
            "index": 1,
            "rawWord": "夜と",
            "conceptId": "night"
          },
          {
            "index": 2,
            "rawWord": "を",
            "conceptId": "g1_を"
          },
          {
            "index": 3,
            "rawWord": "司らせ",
            "conceptId": "g1_司らせ"
          },
          {
            "index": 4,
            "rawWord": "光と",
            "conceptId": "g1_光と"
          },
          {
            "index": 5,
            "rawWord": "やみ",
            "conceptId": "darkness"
          },
          {
            "index": 6,
            "rawWord": "とを",
            "conceptId": "g1_とを"
          },
          {
            "index": 7,
            "rawWord": "分けさせられた",
            "conceptId": "g1_分けさせられた"
          },
          {
            "index": 8,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 9,
            "rawWord": "それを",
            "conceptId": "g1_それを"
          },
          {
            "index": 10,
            "rawWord": "良しと",
            "conceptId": "good"
          },
          {
            "index": 11,
            "rawWord": "見られた",
            "conceptId": "g1_見られた"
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
            "rawWord": "pour",
            "conceptId": "g1_pour"
          },
          {
            "index": 1,
            "rawWord": "présider",
            "conceptId": "g1_présider"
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
            "rawWord": "à",
            "conceptId": "g1_à"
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
            "rawWord": "séparer",
            "conceptId": "g1_séparer"
          },
          {
            "index": 11,
            "rawWord": "la",
            "conceptId": "g1_la"
          },
          {
            "index": 12,
            "rawWord": "lumière",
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
            "rawWord": "ténèbres.",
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
            "rawWord": "était",
            "conceptId": "g1_était"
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
    "passageId": "gen-1",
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
            "rawWord": "manhã,",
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
        "fullText": "And there was evening, and there was morning—the fourth day.",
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
            "rawWord": "morning—the",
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
        "versionName": "新改訳",
        "fullText": "夕があり、朝があった。第四日。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "夕があり",
            "conceptId": "evening"
          },
          {
            "index": 1,
            "rawWord": "朝があった",
            "conceptId": "morning"
          },
          {
            "index": 2,
            "rawWord": "第四日",
            "conceptId": "day"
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
            "rawWord": "quatrième",
            "conceptId": "g1_quatrième"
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
    "passageId": "gen-1",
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
            "rawWord": "águas",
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
            "rawWord": "expansão",
            "conceptId": "firmament"
          },
          {
            "index": 19,
            "rawWord": "dos",
            "conceptId": "g1_dos"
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
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「水は生き物の群れを群がり生じさせよ。鳥は地の上、天の大空を飛べ。」",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "仰せられた",
            "conceptId": "g1_仰せられた"
          },
          {
            "index": 2,
            "rawWord": "「"
          },
          {
            "index": 3,
            "rawWord": "水は",
            "conceptId": "water"
          },
          {
            "index": 4,
            "rawWord": "生き物の",
            "conceptId": "animals"
          },
          {
            "index": 5,
            "rawWord": "群れを",
            "conceptId": "g1_群れを"
          },
          {
            "index": 6,
            "rawWord": "群がり",
            "conceptId": "g1_群がり"
          },
          {
            "index": 7,
            "rawWord": "生じさせよ",
            "conceptId": "g1_生じさせよ"
          },
          {
            "index": 8,
            "rawWord": "鳥は",
            "conceptId": "birds"
          },
          {
            "index": 9,
            "rawWord": "地の",
            "conceptId": "earth"
          },
          {
            "index": 10,
            "rawWord": "上",
            "conceptId": "g1_上"
          },
          {
            "index": 11,
            "rawWord": "天の",
            "conceptId": "heavens"
          },
          {
            "index": 12,
            "rawWord": "大空を",
            "conceptId": "firmament"
          },
          {
            "index": 13,
            "rawWord": "飛べ",
            "conceptId": "g1_飛べ"
          },
          {
            "index": 14,
            "rawWord": "」"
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
            "rawWord": "l'étendue",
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
    "passageId": "gen-1",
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
            "rawWord": "águas",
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
            "rawWord": "espécies;",
            "conceptId": "g1_espécies"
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
            "rawWord": "espécie;",
            "conceptId": "g1_espécie"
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
        "versionName": "新改訳",
        "fullText": "神は大きな海の獣と、水に群がるすべての動く生き物とを、それぞれの種類にしたがって創造し、また翼のあるすべての鳥を、それぞれの種類にしたがって創造された。神はそれを良しと見られた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "大きな",
            "conceptId": "g1_大きな"
          },
          {
            "index": 2,
            "rawWord": "海の",
            "conceptId": "fish"
          },
          {
            "index": 3,
            "rawWord": "獣と",
            "conceptId": "g1_獣と"
          },
          {
            "index": 4,
            "rawWord": "水に",
            "conceptId": "g1_水に"
          },
          {
            "index": 5,
            "rawWord": "群がる",
            "conceptId": "g1_群がる"
          },
          {
            "index": 6,
            "rawWord": "すべて",
            "conceptId": "g1_すべて"
          },
          {
            "index": 7,
            "rawWord": "の",
            "conceptId": "g1_の"
          },
          {
            "index": 8,
            "rawWord": "動く",
            "conceptId": "g1_動く"
          },
          {
            "index": 9,
            "rawWord": "生き物",
            "conceptId": "animals"
          },
          {
            "index": 10,
            "rawWord": "とを",
            "conceptId": "g1_とを"
          },
          {
            "index": 11,
            "rawWord": "それぞれの",
            "conceptId": "g1_それぞれの"
          },
          {
            "index": 12,
            "rawWord": "種",
            "conceptId": "g1_種"
          },
          {
            "index": 13,
            "rawWord": "類にしたがって",
            "conceptId": "g1_類にしたがって"
          },
          {
            "index": 14,
            "rawWord": "創造し",
            "conceptId": "g1_創造し"
          },
          {
            "index": 15,
            "rawWord": "また",
            "conceptId": "g1_また"
          },
          {
            "index": 16,
            "rawWord": "翼のある",
            "conceptId": "g1_翼のある"
          },
          {
            "index": 17,
            "rawWord": "すべて",
            "conceptId": "g1_すべて"
          },
          {
            "index": 18,
            "rawWord": "の",
            "conceptId": "g1_の"
          },
          {
            "index": 19,
            "rawWord": "鳥",
            "conceptId": "birds"
          },
          {
            "index": 20,
            "rawWord": "を",
            "conceptId": "g1_を"
          },
          {
            "index": 21,
            "rawWord": "それぞれの",
            "conceptId": "g1_それぞれの"
          },
          {
            "index": 22,
            "rawWord": "種",
            "conceptId": "g1_種"
          },
          {
            "index": 23,
            "rawWord": "類にしたがって",
            "conceptId": "g1_類にしたがって"
          },
          {
            "index": 24,
            "rawWord": "創造された",
            "conceptId": "g1_創造された"
          },
          {
            "index": 25,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 26,
            "rawWord": "それを",
            "conceptId": "g1_それを"
          },
          {
            "index": 27,
            "rawWord": "良しと",
            "conceptId": "good"
          },
          {
            "index": 28,
            "rawWord": "見られた",
            "conceptId": "g1_見られた"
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
            "rawWord": "espèces;",
            "conceptId": "g1_espèces"
          },
          {
            "index": 23,
            "rawWord": "il",
            "conceptId": "g1_il"
          },
          {
            "index": 24,
            "rawWord": "créa",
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
            "rawWord": "ailé",
            "conceptId": "g1_ailé"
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
            "rawWord": "espèce.",
            "conceptId": "g1_espèce"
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
            "rawWord": "était",
            "conceptId": "g1_était"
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
    "passageId": "gen-1",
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
            "rawWord": "abençoou,",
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
            "rawWord": "águas",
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
        "versionName": "新改訳",
        "fullText": "神はそれらを祝福して仰せられた。「生めよ、増えよ、海の水に満ちよ。鳥は地に増えよ。」",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "それらを",
            "conceptId": "g1_それらを"
          },
          {
            "index": 2,
            "rawWord": "祝福して",
            "conceptId": "blessed"
          },
          {
            "index": 3,
            "rawWord": "仰せられた",
            "conceptId": "g1_仰せられた"
          },
          {
            "index": 4,
            "rawWord": "「"
          },
          {
            "index": 5,
            "rawWord": "生めよ",
            "conceptId": "g1_生めよ"
          },
          {
            "index": 6,
            "rawWord": "増えよ",
            "conceptId": "g1_増えよ"
          },
          {
            "index": 7,
            "rawWord": "海の",
            "conceptId": "fish"
          },
          {
            "index": 8,
            "rawWord": "水に",
            "conceptId": "g1_水に"
          },
          {
            "index": 9,
            "rawWord": "満ちよ",
            "conceptId": "g1_満ちよ"
          },
          {
            "index": 10,
            "rawWord": "鳥は",
            "conceptId": "birds"
          },
          {
            "index": 11,
            "rawWord": "地に",
            "conceptId": "earth"
          },
          {
            "index": 12,
            "rawWord": "増えよ",
            "conceptId": "g1_増えよ"
          },
          {
            "index": 13,
            "rawWord": "」"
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
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 2,
            "rawWord": "bénit,",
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
            "rawWord": "féconds,",
            "conceptId": "g1_féconds"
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
    "passageId": "gen-1",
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
            "rawWord": "manhã,",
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
        "fullText": "And there was evening, and there was morning—the fifth day.",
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
            "rawWord": "morning—the",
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
        "versionName": "新改訳",
        "fullText": "夕があり、朝があった。第五日。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "夕があり",
            "conceptId": "evening"
          },
          {
            "index": 1,
            "rawWord": "朝があった",
            "conceptId": "morning"
          },
          {
            "index": 2,
            "rawWord": "第五日",
            "conceptId": "day"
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
            "rawWord": "cinquième",
            "conceptId": "g1_cinquième"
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
    "passageId": "gen-1",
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
            "rawWord": "espécie;",
            "conceptId": "g1_espécie"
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
            "rawWord": "répteis",
            "conceptId": "g1_répteis"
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
            "rawWord": "espécie;",
            "conceptId": "g1_espécie"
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
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「地は生き物を、家畜や、はうもの、地の獣を、それぞれの種類にしたがって生ぜよ。」そのようになった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "仰せられた",
            "conceptId": "g1_仰せられた"
          },
          {
            "index": 2,
            "rawWord": "「"
          },
          {
            "index": 3,
            "rawWord": "地は",
            "conceptId": "earth"
          },
          {
            "index": 4,
            "rawWord": "生き物を",
            "conceptId": "g1_生き物を"
          },
          {
            "index": 5,
            "rawWord": "家畜や",
            "conceptId": "g1_家畜や"
          },
          {
            "index": 6,
            "rawWord": "はうもの",
            "conceptId": "g1_はうもの"
          },
          {
            "index": 7,
            "rawWord": "地の",
            "conceptId": "earth"
          },
          {
            "index": 8,
            "rawWord": "獣を",
            "conceptId": "g1_獣を"
          },
          {
            "index": 9,
            "rawWord": "それぞれの",
            "conceptId": "g1_それぞれの"
          },
          {
            "index": 10,
            "rawWord": "種",
            "conceptId": "g1_種"
          },
          {
            "index": 11,
            "rawWord": "類にしたがって",
            "conceptId": "g1_類にしたがって"
          },
          {
            "index": 12,
            "rawWord": "生ぜよ",
            "conceptId": "g1_生ぜよ"
          },
          {
            "index": 13,
            "rawWord": "」"
          },
          {
            "index": 14,
            "rawWord": "そのようになった",
            "conceptId": "g1_そのようになった"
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
            "rawWord": "espèce,",
            "conceptId": "g1_espèce"
          },
          {
            "index": 12,
            "rawWord": "du",
            "conceptId": "g1_du"
          },
          {
            "index": 13,
            "rawWord": "bétail,",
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
            "rawWord": "espèce.",
            "conceptId": "g1_espèce"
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
    "passageId": "gen-1",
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
            "rawWord": "espécie,",
            "conceptId": "g1_espécie"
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
            "rawWord": "espécie,",
            "conceptId": "g1_espécie"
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
            "rawWord": "réptil",
            "conceptId": "g1_réptil"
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
            "rawWord": "espécie;",
            "conceptId": "g1_espécie"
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
        "versionName": "新改訳",
        "fullText": "神は地の獣をそれぞれの種類にしたがって、家畜をそれぞれの種類にしたがって、また地をはうすべてのものをそれぞれの種類にしたがって造られた。神はそれを良しと見られた。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "地の",
            "conceptId": "earth"
          },
          {
            "index": 2,
            "rawWord": "獣を",
            "conceptId": "g1_獣を"
          },
          {
            "index": 3,
            "rawWord": "それぞれの",
            "conceptId": "g1_それぞれの"
          },
          {
            "index": 4,
            "rawWord": "種",
            "conceptId": "g1_種"
          },
          {
            "index": 5,
            "rawWord": "類にしたがって",
            "conceptId": "g1_類にしたがって"
          },
          {
            "index": 6,
            "rawWord": "家畜を",
            "conceptId": "g1_家畜を"
          },
          {
            "index": 7,
            "rawWord": "それぞれの",
            "conceptId": "g1_それぞれの"
          },
          {
            "index": 8,
            "rawWord": "種",
            "conceptId": "g1_種"
          },
          {
            "index": 9,
            "rawWord": "類にしたがって",
            "conceptId": "g1_類にしたがって"
          },
          {
            "index": 10,
            "rawWord": "また",
            "conceptId": "g1_また"
          },
          {
            "index": 11,
            "rawWord": "地を",
            "conceptId": "earth"
          },
          {
            "index": 12,
            "rawWord": "はうすべてのものをそれぞれの",
            "conceptId": "g1_はうすべてのものをそれぞれの"
          },
          {
            "index": 13,
            "rawWord": "種",
            "conceptId": "g1_種"
          },
          {
            "index": 14,
            "rawWord": "類にしたがって",
            "conceptId": "g1_類にしたがって"
          },
          {
            "index": 15,
            "rawWord": "造られた",
            "conceptId": "g1_造られた"
          },
          {
            "index": 16,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 17,
            "rawWord": "それを",
            "conceptId": "g1_それを"
          },
          {
            "index": 18,
            "rawWord": "良しと",
            "conceptId": "good"
          },
          {
            "index": 19,
            "rawWord": "見られた",
            "conceptId": "g1_見られた"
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
            "rawWord": "espèce,",
            "conceptId": "g1_espèce"
          },
          {
            "index": 10,
            "rawWord": "le",
            "conceptId": "g1_le"
          },
          {
            "index": 11,
            "rawWord": "bétail",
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
            "rawWord": "espèce,",
            "conceptId": "g1_espèce"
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
            "rawWord": "espèce.",
            "conceptId": "g1_espèce"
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
            "rawWord": "était",
            "conceptId": "g1_était"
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
    "passageId": "gen-1",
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
            "rawWord": "Façamos",
            "conceptId": "g1_façamos"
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
            "rawWord": "à",
            "conceptId": "g1_à"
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
            "rawWord": "semelhança;",
            "conceptId": "g1_semelhança"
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
            "rawWord": "céus,",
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
            "rawWord": "réptil",
            "conceptId": "g1_réptil"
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
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「さあ、人をわれわれののかたちとして、われわれのの likeness に造ろう。彼らに、海の魚、天の鳥、家畜、地全体、地の上をはうすべてのものを治めさせよう。」",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "仰せられた",
            "conceptId": "g1_仰せられた"
          },
          {
            "index": 2,
            "rawWord": "「"
          },
          {
            "index": 3,
            "rawWord": "さあ",
            "conceptId": "g1_さあ"
          },
          {
            "index": 4,
            "rawWord": "人",
            "conceptId": "man"
          },
          {
            "index": 5,
            "rawWord": "をわれわれののかたちとして",
            "conceptId": "g1_をわれわれののかたちとして"
          },
          {
            "index": 6,
            "rawWord": "われわれのの",
            "conceptId": "g1_われわれのの"
          },
          {
            "index": 7,
            "rawWord": "に",
            "conceptId": "g1_に"
          },
          {
            "index": 8,
            "rawWord": "造ろう",
            "conceptId": "g1_造ろう"
          },
          {
            "index": 9,
            "rawWord": "彼らに",
            "conceptId": "g1_彼らに"
          },
          {
            "index": 10,
            "rawWord": "海の",
            "conceptId": "fish"
          },
          {
            "index": 11,
            "rawWord": "魚",
            "conceptId": "fish"
          },
          {
            "index": 12,
            "rawWord": "天の",
            "conceptId": "heavens"
          },
          {
            "index": 13,
            "rawWord": "鳥",
            "conceptId": "birds"
          },
          {
            "index": 14,
            "rawWord": "家畜",
            "conceptId": "animals"
          },
          {
            "index": 15,
            "rawWord": "地",
            "conceptId": "earth"
          },
          {
            "index": 16,
            "rawWord": "全体",
            "conceptId": "g1_全体"
          },
          {
            "index": 17,
            "rawWord": "地の",
            "conceptId": "earth"
          },
          {
            "index": 18,
            "rawWord": "上を",
            "conceptId": "g1_上を"
          },
          {
            "index": 19,
            "rawWord": "はうすべてのものを",
            "conceptId": "g1_はうすべてのものを"
          },
          {
            "index": 20,
            "rawWord": "治めさせよう",
            "conceptId": "g1_治めさせよう"
          },
          {
            "index": 21,
            "rawWord": "」"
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
            "rawWord": "à",
            "conceptId": "g1_à"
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
            "rawWord": "bétail,",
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
    "passageId": "gen-1",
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
            "rawWord": "à",
            "conceptId": "g1_à"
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
            "rawWord": "à",
            "conceptId": "g1_à"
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
        "versionName": "新改訳",
        "fullText": "神は人をご自身のかたちとして創造された。神のかたちとして人を創造し、男と女に彼らを創造された。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "人",
            "conceptId": "man"
          },
          {
            "index": 2,
            "rawWord": "をご",
            "conceptId": "g1_をご"
          },
          {
            "index": 3,
            "rawWord": "自身のかたちとして",
            "conceptId": "g1_自身のかたちとして"
          },
          {
            "index": 4,
            "rawWord": "創造された",
            "conceptId": "g1_創造された"
          },
          {
            "index": 5,
            "rawWord": "神の",
            "conceptId": "god"
          },
          {
            "index": 6,
            "rawWord": "かたちとして",
            "conceptId": "g1_かたちとして"
          },
          {
            "index": 7,
            "rawWord": "人",
            "conceptId": "man"
          },
          {
            "index": 8,
            "rawWord": "を",
            "conceptId": "g1_を"
          },
          {
            "index": 9,
            "rawWord": "創造し",
            "conceptId": "g1_創造し"
          },
          {
            "index": 10,
            "rawWord": "男と女",
            "conceptId": "g1_男と女"
          },
          {
            "index": 11,
            "rawWord": "に",
            "conceptId": "g1_に"
          },
          {
            "index": 12,
            "rawWord": "彼らを",
            "conceptId": "g1_彼らを"
          },
          {
            "index": 13,
            "rawWord": "創造された",
            "conceptId": "g1_創造された"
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
            "rawWord": "l'homme",
            "conceptId": "man"
          },
          {
            "index": 3,
            "rawWord": "à",
            "conceptId": "g1_à"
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
            "rawWord": "créa",
            "conceptId": "created"
          },
          {
            "index": 9,
            "rawWord": "à",
            "conceptId": "g1_à"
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
            "rawWord": "créa",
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
    "passageId": "gen-1",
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
            "rawWord": "abençoou,",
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
            "rawWord": "céus,",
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
        "versionName": "新改訳",
        "fullText": "神は彼らを祝福された。神は彼らに仰せられた。「生めよ、増えよ、地に満ちよ。地を従えよ。海の魚、天の鳥、地の上をはうすべての生き物を治めよ。」",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "彼らを",
            "conceptId": "g1_彼らを"
          },
          {
            "index": 2,
            "rawWord": "祝福された",
            "conceptId": "blessed"
          },
          {
            "index": 3,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 4,
            "rawWord": "彼らに",
            "conceptId": "g1_彼らに"
          },
          {
            "index": 5,
            "rawWord": "仰せられた",
            "conceptId": "g1_仰せられた"
          },
          {
            "index": 6,
            "rawWord": "「"
          },
          {
            "index": 7,
            "rawWord": "生めよ",
            "conceptId": "g1_生めよ"
          },
          {
            "index": 8,
            "rawWord": "増えよ",
            "conceptId": "g1_増えよ"
          },
          {
            "index": 9,
            "rawWord": "地に",
            "conceptId": "earth"
          },
          {
            "index": 10,
            "rawWord": "満ちよ",
            "conceptId": "g1_満ちよ"
          },
          {
            "index": 11,
            "rawWord": "地を",
            "conceptId": "earth"
          },
          {
            "index": 12,
            "rawWord": "従えよ",
            "conceptId": "g1_従えよ"
          },
          {
            "index": 13,
            "rawWord": "海の",
            "conceptId": "fish"
          },
          {
            "index": 14,
            "rawWord": "魚",
            "conceptId": "fish"
          },
          {
            "index": 15,
            "rawWord": "天の",
            "conceptId": "heavens"
          },
          {
            "index": 16,
            "rawWord": "鳥",
            "conceptId": "birds"
          },
          {
            "index": 17,
            "rawWord": "地の",
            "conceptId": "earth"
          },
          {
            "index": 18,
            "rawWord": "上を",
            "conceptId": "g1_上を"
          },
          {
            "index": 19,
            "rawWord": "はうすべての",
            "conceptId": "g1_はうすべての"
          },
          {
            "index": 20,
            "rawWord": "生き物を",
            "conceptId": "g1_生き物を"
          },
          {
            "index": 21,
            "rawWord": "治めよ",
            "conceptId": "g1_治めよ"
          },
          {
            "index": 22,
            "rawWord": "」"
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
            "rawWord": "les",
            "conceptId": "g1_les"
          },
          {
            "index": 2,
            "rawWord": "bénit,",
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
            "rawWord": "féconds,",
            "conceptId": "g1_féconds"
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
    "passageId": "gen-1",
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
            "rawWord": "dê",
            "conceptId": "g1_dê"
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
            "rawWord": "está",
            "conceptId": "g1_está"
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
            "rawWord": "árvore,",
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
            "rawWord": "há",
            "conceptId": "g1_há"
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
            "rawWord": "dê",
            "conceptId": "g1_dê"
          },
          {
            "index": 33,
            "rawWord": "semente,",
            "conceptId": "g1_semente"
          },
          {
            "index": 34,
            "rawWord": "ser-vos-á",
            "conceptId": "g1_ser-vos-á"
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
        "versionName": "新改訳",
        "fullText": "神は仰せられた。「見よ、全地の上にある種を生じるすべての草と、種のある実を結ぶすべての木を、あなた方に与える。それがあなた方の食物となる。」",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "仰せられた",
            "conceptId": "g1_仰せられた"
          },
          {
            "index": 2,
            "rawWord": "「"
          },
          {
            "index": 3,
            "rawWord": "見よ",
            "conceptId": "g1_見よ"
          },
          {
            "index": 4,
            "rawWord": "全地の",
            "conceptId": "g1_全地の"
          },
          {
            "index": 5,
            "rawWord": "上に",
            "conceptId": "g1_上に"
          },
          {
            "index": 6,
            "rawWord": "ある",
            "conceptId": "g1_ある"
          },
          {
            "index": 7,
            "rawWord": "種を",
            "conceptId": "g1_種を"
          },
          {
            "index": 8,
            "rawWord": "生じる",
            "conceptId": "g1_生じる"
          },
          {
            "index": 9,
            "rawWord": "すべて",
            "conceptId": "g1_すべて"
          },
          {
            "index": 10,
            "rawWord": "の",
            "conceptId": "g1_の"
          },
          {
            "index": 11,
            "rawWord": "草",
            "conceptId": "vegetation"
          },
          {
            "index": 12,
            "rawWord": "と",
            "conceptId": "g1_と"
          },
          {
            "index": 13,
            "rawWord": "種のある",
            "conceptId": "g1_種のある"
          },
          {
            "index": 14,
            "rawWord": "実を結ぶ",
            "conceptId": "g1_実を結ぶ"
          },
          {
            "index": 15,
            "rawWord": "すべて",
            "conceptId": "g1_すべて"
          },
          {
            "index": 16,
            "rawWord": "の",
            "conceptId": "g1_の"
          },
          {
            "index": 17,
            "rawWord": "木を",
            "conceptId": "tree"
          },
          {
            "index": 18,
            "rawWord": "あなた",
            "conceptId": "g1_あなた"
          },
          {
            "index": 19,
            "rawWord": "方に",
            "conceptId": "g1_方に"
          },
          {
            "index": 20,
            "rawWord": "与える",
            "conceptId": "g1_与える"
          },
          {
            "index": 21,
            "rawWord": "それがあなた",
            "conceptId": "g1_それがあなた"
          },
          {
            "index": 22,
            "rawWord": "方",
            "conceptId": "g1_方"
          },
          {
            "index": 23,
            "rawWord": "の",
            "conceptId": "g1_の"
          },
          {
            "index": 24,
            "rawWord": "食物",
            "conceptId": "food"
          },
          {
            "index": 25,
            "rawWord": "となる。",
            "conceptId": "g1_となる"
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
            "rawWord": "à",
            "conceptId": "g1_à"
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
    "passageId": "gen-1",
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
            "rawWord": "céus,",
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
            "rawWord": "réptil",
            "conceptId": "g1_réptil"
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
            "rawWord": "há",
            "conceptId": "g1_há"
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
            "rawWord": "será",
            "conceptId": "g1_será"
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
        "fullText": "\"And to all the beasts of the earth and all the birds in the sky and all the creatures that move along the ground—everything that has the breath of life in it—I give every green plant for food.\" And it was so.",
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
            "rawWord": "ground—everything",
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
            "rawWord": "it—I",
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
        "versionName": "新改訳",
        "fullText": "「また、地のすべての獣、天のすべての鳥、地の上をはうすべての生き物、すなわちいのちのあるすべてのものに、すべての緑の草を食物として与える。」そのようになった。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "「"
          },
          {
            "index": 1,
            "rawWord": "また",
            "conceptId": "g1_また"
          },
          {
            "index": 2,
            "rawWord": "地の",
            "conceptId": "earth"
          },
          {
            "index": 3,
            "rawWord": "すべて",
            "conceptId": "g1_すべて"
          },
          {
            "index": 4,
            "rawWord": "の",
            "conceptId": "g1_の"
          },
          {
            "index": 5,
            "rawWord": "獣",
            "conceptId": "animals"
          },
          {
            "index": 6,
            "rawWord": "天の",
            "conceptId": "heavens"
          },
          {
            "index": 7,
            "rawWord": "すべて",
            "conceptId": "g1_すべて"
          },
          {
            "index": 8,
            "rawWord": "の",
            "conceptId": "g1_の"
          },
          {
            "index": 9,
            "rawWord": "鳥",
            "conceptId": "birds"
          },
          {
            "index": 10,
            "rawWord": "地の",
            "conceptId": "earth"
          },
          {
            "index": 11,
            "rawWord": "上を",
            "conceptId": "g1_上を"
          },
          {
            "index": 12,
            "rawWord": "はうすべての",
            "conceptId": "g1_はうすべての"
          },
          {
            "index": 13,
            "rawWord": "生き物",
            "conceptId": "animals"
          },
          {
            "index": 14,
            "rawWord": "すなわちいのちのあるすべてのものに",
            "conceptId": "g1_すなわちいのちのあるすべてのものに"
          },
          {
            "index": 15,
            "rawWord": "すべて",
            "conceptId": "g1_すべて"
          },
          {
            "index": 16,
            "rawWord": "の",
            "conceptId": "g1_の"
          },
          {
            "index": 17,
            "rawWord": "緑の",
            "conceptId": "g1_緑の"
          },
          {
            "index": 18,
            "rawWord": "草",
            "conceptId": "vegetation"
          },
          {
            "index": 19,
            "rawWord": "を",
            "conceptId": "g1_を"
          },
          {
            "index": 20,
            "rawWord": "食物",
            "conceptId": "food"
          },
          {
            "index": 21,
            "rawWord": "として",
            "conceptId": "g1_として"
          },
          {
            "index": 22,
            "rawWord": "与える",
            "conceptId": "g1_与える"
          },
          {
            "index": 23,
            "rawWord": "」"
          },
          {
            "index": 24,
            "rawWord": "そのようになった",
            "conceptId": "g1_そのようになった"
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
            "rawWord": "Et",
            "conceptId": "g1_et"
          },
          {
            "index": 1,
            "rawWord": "à",
            "conceptId": "g1_à"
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
            "rawWord": "à",
            "conceptId": "g1_à"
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
            "rawWord": "à",
            "conceptId": "g1_à"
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
    "passageId": "gen-1",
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
            "rawWord": "manhã,",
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
        "fullText": "God saw all that he had made, and it was very good. And there was evening, and there was morning—the sixth day.",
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
            "rawWord": "morning—the",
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
        "versionName": "新改訳",
        "fullText": "神は造られたすべてのものを見られた。見よ、それは非常に良かった。夕があり、朝があった。第六日。",
        "tokens": [
          {
            "index": 0,
            "rawWord": "神は",
            "conceptId": "god"
          },
          {
            "index": 1,
            "rawWord": "造られた",
            "conceptId": "g1_造られた"
          },
          {
            "index": 2,
            "rawWord": "すべて",
            "conceptId": "g1_すべて"
          },
          {
            "index": 3,
            "rawWord": "のものを",
            "conceptId": "g1_のものを"
          },
          {
            "index": 4,
            "rawWord": "見られた",
            "conceptId": "g1_見られた"
          },
          {
            "index": 5,
            "rawWord": "見よ",
            "conceptId": "g1_見よ"
          },
          {
            "index": 6,
            "rawWord": "それは",
            "conceptId": "g1_それは"
          },
          {
            "index": 7,
            "rawWord": "非常に",
            "conceptId": "g1_非常に"
          },
          {
            "index": 8,
            "rawWord": "良かった",
            "conceptId": "g1_良かった"
          },
          {
            "index": 9,
            "rawWord": "夕があり",
            "conceptId": "evening"
          },
          {
            "index": 10,
            "rawWord": "朝があった",
            "conceptId": "morning"
          },
          {
            "index": 11,
            "rawWord": "第六日",
            "conceptId": "day"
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
            "rawWord": "était",
            "conceptId": "g1_était"
          },
          {
            "index": 11,
            "rawWord": "très",
            "conceptId": "g1_très"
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
            "rawWord": "sixième",
            "conceptId": "g1_sixième"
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


export const GEN3_TEXTS: Record<number, { pt: string; en: string; ja: string; fr: string; en_phon: string; fr_phon: string }> = {
      1: {
        pt: "Ora, a serpente era o mais astuto de todos os animais selvagens que o Senhor Deus tinha feito. Ela perguntou à mulher: Foi isto mesmo que Deus disse: Não comam de nenhum fruto das árvores do jardim?",
        en: "Now the serpent was more crafty than any of the wild animals the Lord God had made. He said to the woman, Did God really say, You must not eat from any tree in the garden?",
        ja: "さて、蛇は主なる神が造られた野の生き物のうちで、最も賢かった。蛇は女に言った。「園のどの木からも食べてはならないと、場所に神が言われたのですか。」",
        fr: "Le serpent était le plus rusé de tous les animaux des champs, que lÉternel Dieu avait faits. Il dit à la femme: Dieu a-t-il réellement dit: Vous ne mangerez pas de tous les arbres du jardin?",
        en_phon: "(náu dâ sêrpênt uós mór cræfti dæn éni óv dâ uáiold ǽnimals dâ lórd gód hæd mêid. hí séd tu dâ uúman, did gód ríali sêi, yú mást nót ít fróm éni trí in dâ gárdên?)",
        fr_phon: "(lê sèrpã etê lê plü rüzê dâ tu lê zanimô dê shã, kê létèrnêl diê avê fê. il di â lâ fam: diê a-t-il rêêlmã di: vu nê mãjrê pâ dâ tu lê zarbrâ dü jardẽ?)"
      },
      2: {
        pt: "A mulher respondeu à serpente: Podemos comer do fruto das árvores do jardim,",
        en: "The woman said to the serpent, We may eat fruit from the trees in the garden,",
        ja: "女は蛇に言った。「私たちは園の木の実を食べてもよいのです。」",
        fr: "La femme répondit au serpent: Nous mangeons du fruit des arbres du jardin.",
        en_phon: "(dâ uúman séd tu dâ sêrpênt, uí mêi ít frút fróm dâ trís in dâ gárdên,)",
        fr_phon: "(lâ fam rêpõdi ô sèrpã: nu mãjõ dü früi dê zarbrâ dü jardẽ.)"
      },
      3: {
        pt: "mas Deus disse: Não comam do fruto da árvore que está no meio do jardim, nem toquem nele, para que não morram.",
        en: "but God did say, You must not eat fruit from the tree that is in the middle of the garden, and you must not touch it, or you will die.",
        ja: "「しかし、園の中央にある木の実については、『食べてはならない、触れてもならない、死ぬといけないからだ』と神はおっしゃいました。」",
        fr: "Mais quant au fruit de larbre qui est au milieu du jardin, Dieu a dit: Vous nen mangerez point et vous ny toucherez point, de peur que vous ne meuriez.",
        en_phon: "(bát gód did sêi, yú mást nót ít frút fróm dâ trí dæt iz in dâ mídle óv dâ gárdên, endi yú mást nót tátch it, ór yú uíl dái.)",
        fr_phon: "(mê kã tô früi dâ larbrâ ki ɛ tô mi.li.ø dü jardẽ, diê a di: vu nã mãjrê puẽ ê vu ni tushrê puẽ, dâ pœʁ kê vu nê mœʁje)"
      },
      4: {
        pt: "Disse a serpente à mulher: Certamente não morrerão!",
        en: "You will not certainly die, the serpent said to the woman.",
        ja: "そこで蛇は女に言った。「あなた方は決して死にません。」",
        fr: "Alors le serpent dit à la femme: Vous ne meurez point;",
        en_phon: "(yú uíl nót sêrtênli dái, dâ sêrpênt séd tu dâ uúman.)",
        fr_phon: "(alɔʁ lê sèrpã di â lâ fam: vu nê mœʁe puẽ;)"
      },
      5: {
        pt: "Deus sabe que, no dia em que dele comerem, seus olhos se abrirão, e vocês serão como Deus, conhecedores do bem e do mal.",
        en: "For God knows that when you eat from it your eyes will be opened, and you will be like God, knowing good and evil.",
        ja: "「それを食べるその日、あなたがたの目が開け、あなたがたが神のようになって善悪を知る者となることを、神は知っておられるのです。」",
        fr: "mais Dieu sait que, le jour où vous en mangerez, vos yeux souvriront, et que vous serez comme des dieux, connaissant le bien et le mal.",
        en_phon: "(fór gód nôus dæt uên yú ít fróm it yúr áis uíl bí ôpênd, endi yú uíl bí láik gód, nôuing gúd endi ívil.)",
        fr_phon: "(mê diê sɛ kê, lê jur u vu zã mãjrê, vo ziœ suvʁiʁõ, ê kê vu sêʁe kɔm dê djœ, kɔnɛsã lê bjɛ̃ ê lê mal.)"
      },
      6: {
        pt: "Quando a mulher viu que a árvore parecia agradável ao paladar, era atraente aos olhos e desejável para obter sabedoria, tomou do seu fruto, comeu-o e o deu também ao seu marido, que comeu.",
        en: "When the woman saw that the fruit of the tree was good for food and pleasing to the eye, and also desirable for gaining wisdom, she took some and ate it. She also gave some to her husband, who was with her, and he ate it.",
        ja: "そこで女がその木を見ると、それは食べるに良く、目にかない、賢くするのに好ましい木であった。女はその実を取って食べ、一緒にいた夫にも与えたので、夫も食べた。",
        fr: "La femme vit que larbre était bon à manger et agréable à la vue, et quil était précieux pour ouvrir lintelligence; elle prit de son fruit, et en mangea; elle en donna aussi à son mari, qui était auprès delle, et il en mangea.",
        en_phon: "(uên dâ uúman só dæt dâ frút óv dâ trí uós gúd fór fúd endi plízing tu dâ ái, endi ólsô dizáirabl fór gêining uísdom, shí túk sám endi êit it. shí ólsô gêiv sám tu hêr hászband, hú uós uith hêr, endi hí êit it.)",
        fr_phon: "(lâ fam vi kê larbrâ etê bõ â mãjê ê agʁeabl â lâ vy, ê kil etê pʁêsjœ pur uvʁiʁ lintɛliʒãs; ɛl pʁi dâ sõ früi, ê ã mãja; ɛl ã dɔna osi a sõ maʁi, ki etê opʁɛ dɛl, ê il ã mãja.)"
      },
      7: {
        pt: "Os olhos dos dois se abriram, e perceberam que estavam nus; então juntaram folhas de figueira e fizeram para si aventais.",
        en: "Then the eyes of both of them were opened, and they realized they were naked; so they sewed fig leaves together and made coverings for themselves.",
        ja: "こうしてふたりの目が開かれ、自分たちが裸であることを知った。そこで彼らは無花果の葉を綴り合わせて、自分たちのために腰覆いを作った。",
        fr: "Les yeux de lun et de lautre souvrirent, ils connurent quils étaient nus, et ayant cousu des feuilles de figuier, ils sen firent des ceintures.",
        en_phon: "(dên dâ áis óv bôuth óv dêm uêr ôpênd, endi dhêi ríalaizd dhêi uêr nêikid; sô dhêi sôud fig lívz tugédhêr endi mêid kávêrings fór dhêmselvz.)",
        fr_phon: "(lê ziœ dâ lœ̃ ê dâ lotʁâ suvʁiʁõ, il kɔnyʁ kils etɛ ny, ê ɛjã kuzu dê fœj dâ fiɡje, il sã fiʁ dê sɛ̃tyʁ.)"
      },
      8: {
        pt: "Ouvindo o homem e sua mulher o som do Senhor Deus que caminhava pelo jardim ao cair da tarde, esconderam-se da presença do Senhor Deus entre as árvores do jardim.",
        en: "Then the man and his wife heard the sound of the Lord God as he was walking in the garden in the cool of the day, and they hid from the Lord God among the trees of the garden.",
        ja: "夕方のそよ風が吹く頃、彼らは園を歩き回られる主なる神の声を聴いた。そこで人とその妻は、主なる神の御顔を避けて、園の木の間に身を隠した。",
        fr: "Alors ils entendirent la voix de lÉternel Dieu, qui parcourait le jardin vers le soir, et lhomme et sa femme se cachèrent loin de la face de lÉternel Dieu, au milieu des arbres du jardin.",
        en_phon: "(dên dâ mæn endi híz uáif hêrd dâ sáund óv dâ lórd gód æz hí uós uóking in dâ gárdên in dâ kúl óv dâ dêi, endi dhêi híd fróm dâ lórd gód amáng dâ trís óv dâ gárdên.)",
        fr_phon: "(alɔʁ zils ãtãdiʁ lâ vua dâ letɛʁnɛl djœ, ki paʁkuʁɛ lê jaʁdẽ vɛʁ lê suaʁ, ê lɔm ê sa fam sê kasɛʁ luɛ̃ dâ lâ fas dâ letɛʁnɛl djœ, o mi.li.ø dê zaʁbʁâ dü jaʁdẽ.)"
      },
      9: {
        pt: "Mas o Senhor Deus chamou o homem, perguntando: Onde está você?",
        en: "But the Lord God called to the man, Where are you?",
        ja: "主なる神は人に呼びかけ、「あなたはどこにいるのか」と言われた。",
        fr: "Mais lÉternel Dieu appela lhomme, et lui dit: Où es-tu?",
        en_phon: "(bát dâ lórd gód kóld tu dâ mæn, uèr ár yú?)",
        fr_phon: "(mê letɛʁnɛl djø apela lɔm, ê lɥi di: u ɛ-ty?)"
      },
      10: {
        pt: "Ele respondeu: Ouvi teu som no jardim, e tive medo porque estava nu; por isso me escondi.",
        en: "He answered, I heard you in the garden, and I was afraid because I was naked; so I hid.",
        ja: "彼は答えた。「園であなたの声を聴きました。私は裸だったので恐ろしくなり、身を隠しました。」",
        fr: "Il répondit: Jai entendu ta voix dans le jardin, et jai eu peur, parce que je suis nu, et je me suis caché.",
        en_phon: "(hí ǽnsêrd, ái hêrd yú in dâ gárdên, endi ái uós afrêid bikóz ái uós nêikid; sô ái híd.)",
        fr_phon: "(il ʁepõdi: ʒɛ ãtãdy ta vua dã lê jaʁdẽ, ê ʒɛ y pœʁ, paʁskê ʒê sɥi ny, ê ʒê mê sɥi kasê.)"
      }
    };

export const GEN2_TEXTS: Record<number, { pt: string; en: string; ja: string; fr: string; en_phon?: string; fr_phon?: string }> = {
      1: {
        pt: "Assim foram concluídos os céus e a terra, e todo o seu exército.",
        en: "Thus the heavens and the earth were completed in all their vast array.",
        ja: "こうして天と地と、その万象が完成された。",
        fr: "Ainsi furent achevés les cieux et la terre, et toute leur armée.",
        en_phon: "(dás dâ hévêns endi dâ êrth uêr komplítid in ól dèr vást arêi)",
        fr_phon: "(ẽsi füʁt ashvê lê siê ê lâ têr, ê tut lœʁ aʁmê)"
      },
      2: {
        pt: "No sétimo dia Deus já havia concluído a obra que realizara, e nesse dia descansou de toda a sua obra.",
        en: "By the seventh day God had finished the work he had been doing; so on the seventh day he rested from all his work.",
        ja: "神は第七日目に、その作業の完了を宣言し、その第七日目に、すべての作業を終えて休まれた。",
        fr: "Dieu acheva au septième jour son œuvre, qu'il avait faite; et il se reposa au septième jour de toute son œuvre.",
        en_phon: "(bái dâ séventh dêi gód hæd fínisht dâ uêrk hí hæd bín dúing; sô ón dâ séventh dêi hí réstid fróm ól híz uêrk)",
        fr_phon: "(diê ashvâ ô sêtjɛm jur sõ nœvʁâ, kil avê fɛt; ê il sê rêpôzâ ô sêtjɛm jur dâ tut sõ nœvʁâ)"
      },
      3: {
        pt: "Abençoou Deus o sétimo dia e o santificou, porque nele descansou de toda a obra da criação que realizara.",
        en: "Then God blessed the seventh day and made it holy, because on it he rested from all the work of creating that he had done.",
        ja: "神はその第七日目を祝福し、それを聖別された。その日に神が、創造のすべての作業を終えて休まれたからである。",
        fr: "Dieu bénit le septième jour, et il le sanctifia, parce qu'en ce jour il se reposa de toute son œuvre qu'il avait créée.",
        en_phon: "(dên gód blésid dâ séventh dêi endi mêid it hôli, bikóz ón it hí réstid fróm ól dâ uêrk óv criêiting dæt hí hæd dán)",
        fr_phon: "(diê bêni lê sêtjɛm jur, ê il lê sãktifiâ, paʁskã sê jur il sê rêpôzâ dâ tut sõ nœvʁâ kil avê kʁeê)"
      },
      4: {
        pt: "Esta é a história das origens dos céus e da terra, no tempo em que foram criados, quando o Senhor Deus fez a terra e os céus.",
        en: "This is the account of the heavens and the earth when they were created, when the Lord God made the earth and the heavens.",
        ja: "これが天と地の歴史である。それらが創造されたとき、主なる神が地と天を造られた。",
        fr: "Voici les origines des cieux et de la terre, quand ils furent créés, lorsque l'Éternel Dieu fit la terre et les cieux.",
        en_phon: "(dís iz dâ akáunt óv dâ hévêns endi dâ êrth uên dhêi uêr criêitid, uên dâ lórd gód mêid dâ êrth endi dâ hévêns)",
        fr_phon: "(vuasi lê zôʁiʒin dê siê ê dâ lâ têr, kã zils füʁt kʁeê, lɔʁskê lêtɛʁnɛl diê fi lâ têr ê lê siê)"
      },
      5: {
        pt: "Nenhuma erva do campo tinha ainda surgido na terra, e nenhuma planta do campo tinha ainda brotado, porque o Senhor Deus não tinha feito chover sobre a terra.",
        en: "Now no shrub had yet appeared on the earth and no plant had yet sprung up, for the Lord God had not sent rain on the earth.",
        ja: "地にはまだ一本の野の木もなく、一本の野の草も生えていなかった。主なる神が地の上に雨を降らせておられなかったからである。",
        fr: "aucun arbuste des champs nétait encore sur la terre, et aucune herbe des champs ne germait encore: car lÉternel Dieu navait pas fait pleuvoir sur la terre."
      },
      6: {
        pt: "Mas da terra subia uma neblina que regava toda a superfície do solo.",
        en: "but streams came up from the earth and watered the whole surface of the ground.",
        ja: "しかし、霧が地から立ち上り、地の全面を潤していた。",
        fr: "Mais une vapeur séleva de la terre, et arrosa toute la surface du sol."
      },
      7: {
        pt: "Então o Senhor Deus formou o homem do pó da terra e soprou em suas narinas o fôlego de vida, e o homem se tornou um ser vivente.",
        en: "Then the Lord God formed a man from the dust of the ground and breathed into his nostrils the breath of life, and the man became a living being.",
        ja: "主なる神は地のちりで人を形造り、その鼻に命の息を吹き込まれた。そこで人は生きものとなった。",
        fr: "LÉternel Dieu forma lhomme de la poussière de la terre, il souffla dans ses narines un souffle de vie et lhomme devint un être vivant."
      },
      8: {
        pt: "Ora, o Senhor Deus tinha plantado um jardim no Éden, para o lado do leste; e ali colocou o homem que formara.",
        en: "Now the Lord God had planted a garden in the east, in Eden; and there he put the man he had formed.",
        ja: "主なる神は東の方のエデンに園を設け、そこに造った人を置かれた。",
        fr: "Puis lÉternel Dieu planta un jardin en Éden, du côté de lorient, et il y mit lhomme quil avait formed."
      },
      9: {
        pt: "O Senhor Deus fez crescer do solo toda espécie de árvore agradável aos olhos e boa para alimento. No meio do jardim estavam a árvore da vida e a árvore do conhecimento do bem e do mal.",
        en: "The Lord God made all kinds of trees grow out of the ground—trees that were pleasing to the eye and good for food. In the middle of the garden were the tree of life and the tree of the knowledge of good and evil.",
        ja: "主なる神は、見るのに好ましく、食べるのに良いあらゆる木を地から生えさせ、園の中央には命の木、ならびに善悪の知識の木を生えさせられた。",
        fr: "LÉternel Dieu fit pousser du sol des arbres de toute espèce, agréables à la vue et bons à manger, et larbre de la vie au milieu du jardin, et larbre de la connaissance du bien et du mal."
      },
      10: {
        pt: "Um rio saía do Éden para regar o jardim e de lá se dividia em quatro braços.",
        en: "A river watering the garden flowed from Eden; from there it was separated into four headwaters.",
        ja: "川がエデンから流れ出て園を潤し、そこから分かれて四つの源流となっていた。",
        fr: "Un fleuve sortait dÉden pour arroser le jardin, et de là il se divisait en quatre bras."
      }
    };
