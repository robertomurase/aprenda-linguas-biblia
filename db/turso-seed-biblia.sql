-- ========================================================
-- TURSO SQL SCHEMA & SEED DATA - APRENDA LÍNGUAS COM A BÍBLIA
-- ========================================================


CREATE TABLE IF NOT EXISTS passages (
  id TEXT PRIMARY KEY,
  reference TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  total_verses INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS verses (
  id TEXT PRIMARY KEY,
  passage_id TEXT NOT NULL,
  chapter INTEGER NOT NULL,
  verse_number INTEGER NOT NULL,
  FOREIGN KEY (passage_id) REFERENCES passages(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS verse_translations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  verse_id TEXT NOT NULL,
  language TEXT NOT NULL,
  version_name TEXT NOT NULL,
  full_text TEXT NOT NULL,
  FOREIGN KEY (verse_id) REFERENCES verses(id) ON DELETE CASCADE,
  UNIQUE(verse_id, language)
);

CREATE TABLE IF NOT EXISTS concepts (
  id TEXT PRIMARY KEY,
  root_note TEXT,
  linguistic_note TEXT
);

CREATE TABLE IF NOT EXISTS concept_translations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  concept_id TEXT NOT NULL,
  language TEXT NOT NULL,
  word TEXT NOT NULL,
  ipa TEXT,
  pronunciation TEXT,
  part_of_speech TEXT NOT NULL,
  meaning TEXT NOT NULL,
  FOREIGN KEY (concept_id) REFERENCES concepts(id) ON DELETE CASCADE,
  UNIQUE(concept_id, language)
);

CREATE TABLE IF NOT EXISTS word_tokens (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  verse_id TEXT NOT NULL,
  language TEXT NOT NULL,
  token_index INTEGER NOT NULL,
  raw_word TEXT NOT NULL,
  romaji_reading TEXT,
  furigana_reading TEXT,
  concept_id TEXT,
  FOREIGN KEY (verse_id) REFERENCES verses(id) ON DELETE CASCADE,
  FOREIGN KEY (concept_id) REFERENCES concepts(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_verses_passage ON verses(passage_id);
CREATE INDEX IF NOT EXISTS idx_tokens_verse_lang ON word_tokens(verse_id, language);
CREATE INDEX IF NOT EXISTS idx_tokens_concept ON word_tokens(concept_id);


-- ========================================================
-- POPULATING PASSAGES
-- ========================================================
INSERT OR REPLACE INTO passages (id, reference, title, description, total_verses) VALUES ('gen-1-1-5', 'Gênesis 1:1–5', 'A Criação do Mundo', 'Narrativa da criação — vocabulário essencial de origem, luz, tempo e contraste.', 5);
INSERT OR REPLACE INTO passages (id, reference, title, description, total_verses) VALUES ('ps-23-1-4', 'Salmos 23:1–4', 'O Senhor é o Meu Pastor', 'Poesia devocional — imagens de pastoreio, descanso, restauração e proteção.', 4);
INSERT OR REPLACE INTO passages (id, reference, title, description, total_verses) VALUES ('jn-1-1-5', 'João 1:1–5', 'O Verbo Encarnado', 'Prólogo teológico — o Verbo eterno, a vida e a luz que vence as trevas.', 5);
INSERT OR REPLACE INTO passages (id, reference, title, description, total_verses) VALUES ('jn-3-16-17', 'João 3:16–17', 'O Amor de Deus', 'Declaração central do evangelho — amor sacrificial, salvação e vida eterna.', 2);
INSERT OR REPLACE INTO passages (id, reference, title, description, total_verses) VALUES ('1cor-13-4-7', '1 Coríntios 13:4–7', 'A Excelência do Amor', 'Hino ao amor — paciência, bondade e virtudes relacionais transformadoras.', 4);
INSERT OR REPLACE INTO passages (id, reference, title, description, total_verses) VALUES ('phil-4-6-8', 'Filipenses 4:6–8', 'A Paz de Deus', 'Exortação prática — oração, gratidão, paz guardiã e pensamentos elevados.', 3);

-- ========================================================
-- POPULATING CONCEPTS & CONCEPT TRANSLATIONS
-- ========================================================
INSERT OR REPLACE INTO concepts (id, root_note, linguistic_note) VALUES ('beginning', 'Heb: בְּרֵאשִׁית (Bereshit) - ''no princípio'', derivado de rosh (cabeça/início). Grk: ἐν ἀρχῇ (en archē).', '初めに (hajime ni) = Substantivo 初め (início) + Partícula に (em/no).');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('beginning', 'pt', 'princípio', '/pɾĩ.ˈsi.pju/', NULL, 'Substantivo Masculino', 'Origem primordial de todas as coisas.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('beginning', 'en', 'beginning', '/bɪˈɡɪn.ɪŋ/', NULL, 'Noun', 'The absolute start of time and creation.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('beginning', 'ja', '初めに', 'hajime ni', 'Hajime ni', 'Substantivo + Partícula', 'No começo supremo antes do tempo.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('beginning', 'fr', 'au commencement', '/o kɔ.mɑ̃s.mɑ̃/', NULL, 'Locution nominale', 'Origine première du cosmos.');
INSERT OR REPLACE INTO concepts (id, root_note, linguistic_note) VALUES ('god', 'Heb: אֱלֹהִים (Elohim) - Deus em majestade (plural de pluralidade majestática). Grk: Θεός (Theos).', '神 (Kami) = Ideograma supremo para a Divindade Criadora.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('god', 'pt', 'Deus', '/ˈdewʃ/', NULL, 'Substantivo Próprio', 'O Ser Supremo, Criador e Sustentador.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('god', 'en', 'God', '/ɡɒd/', NULL, 'Proper Noun', 'The Supreme Creator and Sovereign.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('god', 'ja', '神', 'kami', 'Kami', 'Substantivo Próprio', 'O Criador Divino e Supremo.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('god', 'fr', 'Dieu', '/djø/', NULL, 'Nom propre', 'L''Être Suprême et Créateur.');
INSERT OR REPLACE INTO concepts (id, root_note, linguistic_note) VALUES ('created', 'Heb: בָּרָא (bara) - criar do nada (ex nihilo), ato exclusivo de Deus. Grk: ἐποίησεν (epoiēsen).', '創造 (sōzō = criação: 創 iniciar + 造 fabricar) + した (passado de する).');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('created', 'pt', 'criou', '/kɾi.ˈow/', NULL, 'Verbo (Passado)', 'Fez existir do nada por poder supremo.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('created', 'en', 'created', '/kɹi.ˈeɪ.tɪd/', NULL, 'Verb (Past)', 'Brought into existence from nothing.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('created', 'ja', '創造した', 'sōzō shita', 'Sōzō shita', 'Verbo Composto', 'Fez surgir ex nihilo.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('created', 'fr', 'créa', '/kʁe.a/', NULL, 'Verbe (Passé simple)', 'A donné l''existence à la matière.');
INSERT OR REPLACE INTO concepts (id, root_note, linguistic_note) VALUES ('heavens', 'Heb: שָׁמַיִם (Shamayim) - a expansão celestial e firmamento. Grk: οὐρανός (ouranos).', '天 (Ten) = Ideograma de céu, firmamento e morada celestial.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('heavens', 'pt', 'os céus', '/uʃ ˈsɛ.uʃ/', NULL, 'Substantivo Plural', 'A amplidão celestial e o cosmos.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('heavens', 'en', 'the heavens', '/ðə ˈhɛv.ənz/', NULL, 'Plural Noun', 'The sky and celestial realm.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('heavens', 'ja', '天', 'ten', 'Ten', 'Substantivo', 'O firmamento e os céus.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('heavens', 'fr', 'les cieux', '/le sjø/', NULL, 'Nom masculin pluriel', 'L''espace céleste.');
INSERT OR REPLACE INTO concepts (id, root_note, linguistic_note) VALUES ('earth', 'Heb: אֶרֶץ (Eretz) - o mundo terrestre e a terra habitável. Grk: γῆ (gē).', '地 (Chi) = Solo, terra e mundo físico.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('earth', 'pt', 'a terra', '/a ˈtɛ.ʁɐ/', NULL, 'Substantivo Feminino', 'O mundo físico e habitação terrestre.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('earth', 'en', 'the earth', '/ðə ɜːθ/', NULL, 'Noun', 'The physical planet and dry land.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('earth', 'ja', '地', 'chi', 'Chi', 'Substantivo', 'O solo e a terra habitável.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('earth', 'fr', 'la terre', '/la tɛʁ/', NULL, 'Nom féminin', 'Le globe terrestre.');
INSERT OR REPLACE INTO concepts (id, root_note, linguistic_note) VALUES ('light', 'Heb: אוֹר (Or) - iluminação primordial, vida física e espiritual. Grk: φῶς (phōs).', '光 (Hikari) = Luz radiante que dissipa a escuridão.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('light', 'pt', 'luz', '/luʃ/', NULL, 'Substantivo Feminino', 'Iluminação que vence as trevas.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('light', 'en', 'light', '/laɪt/', NULL, 'Noun', 'Radiance that dispels darkness.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('light', 'ja', '光', 'hikari', 'Hikari', 'Substantivo', 'A luz que brilha.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('light', 'fr', 'la lumière', '/la ly.mjɛʁ/', NULL, 'Nom féminin', 'La clarté première.');
INSERT OR REPLACE INTO concepts (id, root_note, linguistic_note) VALUES ('lord', 'Heb: יְהוָה (YHWH) - Nome Sagrado da Aliança (''Eu Sou''). Grk: Κύριος (Kyrios).', '主 (Shu) = Senhor soberano e mestre.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('lord', 'pt', 'Senhor', '/se.ˈɲɔɾ/', NULL, 'Substantivo Próprio', 'O Deus Supremo da Aliança.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('lord', 'en', 'LORD', '/lɔːd/', NULL, 'Proper Noun', 'Covenant Sovereign God.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('lord', 'ja', '主', 'shu', 'Shu', 'Substantivo Próprio', 'O Senhor Deus Supremo.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('lord', 'fr', 'Éternel', '/e.tɛʁ.nɛl/', NULL, 'Nom propre', 'Nom d''alliance souverain.');
INSERT OR REPLACE INTO concepts (id, root_note, linguistic_note) VALUES ('shepherd', 'Heb: רֹעִי (Roi) - aquele que guia, protege e alimenta as ovelhas. Grk: ποιμήν (poimēn).', '羊飼い (Hitsujikai = 羊 ovelha + 飼い criador/pastor).');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('shepherd', 'pt', 'meu pastor', '/mew pɐʃˈtoɾ/', NULL, 'Substantivo + Possessivo', 'Aquele que guia e protege.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('shepherd', 'en', 'my shepherd', '/maɪ ˈʃɛp.əd/', NULL, 'Noun Phrase', 'One who guards and leads.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('shepherd', 'ja', '羊飼い', 'hitsujikai', 'Hitsujikai', 'Substantivo', 'O pastor das ovelhas.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('shepherd', 'fr', 'mon berger', '/mɔ̃ bɛʁ.ʒe/', NULL, 'Nom masculin', 'Celui qui veille sur le troupeau.');
INSERT OR REPLACE INTO concepts (id, root_note, linguistic_note) VALUES ('word', 'Grk: Λόγος (Logos) - a Razão e Palavra divina encarnada. Heb: דָּבָר (Davar).', 'ことば (Kotoba = Palavra, linguagem, expressão).');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('word', 'pt', 'o Verbo', '/u ˈvɛɾ.bu/', NULL, 'Substantivo Próprio', 'A Palavra encarnada de Deus.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('word', 'en', 'the Word', '/ðə wɜːd/', NULL, 'Proper Noun', 'The Eternal Logos of God.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('word', 'ja', 'ことば', 'kotoba', 'Kotoba', 'Substantivo', 'A Palavra/Verbo divino.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('word', 'fr', 'la Parole', '/la pa.ʁɔl/', NULL, 'Nom propre', 'Le Logos divin.');
INSERT OR REPLACE INTO concepts (id, root_note, linguistic_note) VALUES ('love', 'Grk: Ἀγάπη (Agape) - amor incondicional, voluntário e sacrificial. Heb: אַהֲבָה (Ahavah).', '愛 (Ai) = Amor verdadeiro e profundo.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('love', 'pt', 'amor', '/a.ˈmoɾ/', NULL, 'Substantivo Masculino', 'Amor sacrificial incondicional.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('love', 'en', 'love', '/lʌv/', NULL, 'Noun', 'Unconditional sacrificial love.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('love', 'ja', '愛', 'ai', 'Ai', 'Substantivo', 'O amor divino incondicional.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('love', 'fr', 'l''amour', '/la.muʁ/', NULL, 'Nom masculin', 'Amour pur et inconditionnel.');
INSERT OR REPLACE INTO concepts (id, root_note, linguistic_note) VALUES ('peace', 'Heb: שָׁלוֹם (Shalom) - plenitude, bem-estar total e harmonia com Deus. Grk: εἰρήνη (eirēnē).', '平安 (Heian = 平 plano/paz + 安 calmo/tranquilo).');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('peace', 'pt', 'paz', '/paʃ/', NULL, 'Substantivo Feminino', 'Tranquilidade e plenitude interior.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('peace', 'en', 'peace', '/piːs/', NULL, 'Noun', 'Tranquility and fullness of soul.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('peace', 'ja', '平安', 'heian', 'Heian', 'Substantivo', 'Paz e tranquilidade profunda.');
INSERT OR REPLACE INTO concept_translations (concept_id, language, word, ipa, pronunciation, part_of_speech, meaning) VALUES ('peace', 'fr', 'la paix', '/la pɛ/', NULL, 'Nom féminin', 'Sérénité et paix intérieure.');

-- ========================================================
-- POPULATING VERSES, TRANSLATIONS & TOKENS
-- ========================================================
INSERT OR REPLACE INTO verses (id, passage_id, chapter, verse_number) VALUES ('gen-1-1', 'gen-1-1-5', 1, 1);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('gen-1-1', 'pt', 'NVI', 'No princípio criou Deus os céus e a terra.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'pt', 0, 'No princípio,', NULL, NULL, 'beginning');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'pt', 1, 'criou', NULL, NULL, 'created');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'pt', 2, 'Deus', NULL, NULL, 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'pt', 3, 'os céus', NULL, NULL, 'heavens');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'pt', 4, 'e', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'pt', 5, 'a terra.', NULL, NULL, 'earth');
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('gen-1-1', 'en', 'NIV', 'In the beginning God created the heavens and the earth.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'en', 0, 'In the beginning', NULL, NULL, 'beginning');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'en', 1, 'God', NULL, NULL, 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'en', 2, 'created', NULL, NULL, 'created');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'en', 3, 'the heavens', NULL, NULL, 'heavens');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'en', 4, 'and', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'en', 5, 'the earth.', NULL, NULL, 'earth');
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('gen-1-1', 'ja', '新改訳', '初めに神は天と地を創造した。');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'ja', 0, '初めに', 'Hajime ni', 'はじめに', 'beginning');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'ja', 1, '神は', 'Kami wa', 'かみは', 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'ja', 2, '天と', 'Ten to', 'てんと', 'heavens');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'ja', 3, '地を', 'Chi wo', 'ちを', 'earth');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'ja', 4, '創造した。', 'Sōzō shita.', 'そうぞうした。', 'created');
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('gen-1-1', 'fr', 'LSG', 'Au commencement, Dieu créa les cieux et la terre.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'fr', 0, 'Au commencement,', NULL, NULL, 'beginning');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'fr', 1, 'Dieu', NULL, NULL, 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'fr', 2, 'créa', NULL, NULL, 'created');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'fr', 3, 'les cieux', NULL, NULL, 'heavens');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'fr', 4, 'et', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-1', 'fr', 5, 'la terre.', NULL, NULL, 'earth');
INSERT OR REPLACE INTO verses (id, passage_id, chapter, verse_number) VALUES ('gen-1-2', 'gen-1-1-5', 1, 2);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('gen-1-2', 'pt', 'NVI', 'Era a terra sem forma e vazia; havia trevas sobre a face do abismo.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'pt', 0, 'Era', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'pt', 1, 'a terra', NULL, NULL, 'earth');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'pt', 2, 'sem forma', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'pt', 3, 'e vazia;', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'pt', 4, 'havia trevas', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'pt', 5, 'sobre a face do abismo.', NULL, NULL, NULL);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('gen-1-2', 'en', 'NIV', 'Now the earth was formless and empty, darkness was over the surface of the deep.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'en', 0, 'Now the earth', NULL, NULL, 'earth');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'en', 1, 'was formless', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'en', 2, 'and empty,', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'en', 3, 'darkness', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'en', 4, 'was over the deep.', NULL, NULL, NULL);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('gen-1-2', 'ja', '新改訳', '地は形がなく、何もなかった。やみが大水の上にあり...');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'ja', 0, '地は', 'Chi wa', 'ちは', 'earth');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'ja', 1, '形がなく、', 'Katachi ga naku,', 'かたちがなく、', NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'ja', 2, '何もなかった。', 'Nani mo nakatta.', 'なにものかった。', NULL);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('gen-1-2', 'fr', 'LSG', 'La terre était informe et vide; il y avait des ténèbres à la surface de l''abîme.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'fr', 0, 'La terre', NULL, NULL, 'earth');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'fr', 1, 'était informe', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'fr', 2, 'et vide;', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-2', 'fr', 3, 'des ténèbres', NULL, NULL, NULL);
INSERT OR REPLACE INTO verses (id, passage_id, chapter, verse_number) VALUES ('gen-1-3', 'gen-1-1-5', 1, 3);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('gen-1-3', 'pt', 'NVI', 'Disse Deus: Haja luz; e houve luz.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'pt', 0, 'Disse', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'pt', 1, 'Deus:', NULL, NULL, 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'pt', 2, 'Haja', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'pt', 3, 'luz;', NULL, NULL, 'light');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'pt', 4, 'e houve', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'pt', 5, 'luz.', NULL, NULL, 'light');
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('gen-1-3', 'en', 'NIV', 'And God said, "Let there be light," and there was light.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'en', 0, 'And God', NULL, NULL, 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'en', 1, 'said,', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'en', 2, 'Let there be', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'en', 3, 'light,', NULL, NULL, 'light');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'en', 4, 'and there was', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'en', 5, 'light.', NULL, NULL, 'light');
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('gen-1-3', 'ja', '新改訳', '神は仰せられた。「光があれ。」すると光があった。');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'ja', 0, '神は', 'Kami wa', 'かみは', 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'ja', 1, '仰せられた。', 'Ōserareta.', 'おおせられた。', NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'ja', 2, '光があれ。', 'Hikari ga are.', 'ひかりがあれ。', 'light');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'ja', 3, 'すると', 'Suruto', 'すると', NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'ja', 4, '光があった。', 'Hikari ga atta.', 'ひかりがあった。', 'light');
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('gen-1-3', 'fr', 'LSG', 'Dieu dit: Que la lumière soit! Et la lumière fut.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'fr', 0, 'Dieu', NULL, NULL, 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'fr', 1, 'dit:', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'fr', 2, 'Que la lumière', NULL, NULL, 'light');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'fr', 3, 'soit!', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'fr', 4, 'Et la lumière', NULL, NULL, 'light');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('gen-1-3', 'fr', 5, 'fut.', NULL, NULL, NULL);
INSERT OR REPLACE INTO verses (id, passage_id, chapter, verse_number) VALUES ('ps-23-1', 'ps-23-1-4', 23, 1);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('ps-23-1', 'pt', 'NVI', 'O Senhor é o meu pastor; nada me faltará.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'pt', 0, 'O Senhor', NULL, NULL, 'lord');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'pt', 1, 'é o', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'pt', 2, 'meu pastor;', NULL, NULL, 'shepherd');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'pt', 3, 'nada', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'pt', 4, 'me faltará.', NULL, NULL, NULL);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('ps-23-1', 'en', 'NIV', 'The LORD is my shepherd, I lack nothing.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'en', 0, 'The LORD', NULL, NULL, 'lord');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'en', 1, 'is', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'en', 2, 'my shepherd,', NULL, NULL, 'shepherd');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'en', 3, 'I lack', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'en', 4, 'nothing.', NULL, NULL, NULL);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('ps-23-1', 'ja', '新改訳', '主は私の羊飼い。私は、乏しいことがありません。');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'ja', 0, '主は', 'Shu wa', 'しゅは', 'lord');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'ja', 1, '私の', 'Watashi no', 'わたしの', NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'ja', 2, '羊飼い。', 'Hitsujikai.', 'ひつじかい。', 'shepherd');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'ja', 3, '私は、', 'Watashi wa,', 'わたしは、', NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'ja', 4, '乏しいことがありません。', 'Arimasen.', 'ありません。', NULL);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('ps-23-1', 'fr', 'LSG', 'L''Éternel est mon berger: je ne manquerai de rien.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'fr', 0, 'L''Éternel', NULL, NULL, 'lord');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'fr', 1, 'est', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'fr', 2, 'mon berger:', NULL, NULL, 'shepherd');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('ps-23-1', 'fr', 3, 'je ne manquerai de rien.', NULL, NULL, NULL);
INSERT OR REPLACE INTO verses (id, passage_id, chapter, verse_number) VALUES ('jn-1-1', 'jn-1-1-5', 1, 1);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('jn-1-1', 'pt', 'NVI', 'No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'pt', 0, 'No princípio', NULL, NULL, 'beginning');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'pt', 1, 'era', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'pt', 2, 'o Verbo,', NULL, NULL, 'word');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'pt', 3, 'e o Verbo', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'pt', 4, 'estava com', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'pt', 5, 'Deus,', NULL, NULL, 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'pt', 6, 'e o Verbo era', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'pt', 7, 'Deus.', NULL, NULL, 'god');
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('jn-1-1', 'en', 'NIV', 'In the beginning was the Word, and the Word was with God, and the Word was God.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'en', 0, 'In the beginning', NULL, NULL, 'beginning');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'en', 1, 'was', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'en', 2, 'the Word,', NULL, NULL, 'word');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'en', 3, 'and the Word was with', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'en', 4, 'God,', NULL, NULL, 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'en', 5, 'and the Word was', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'en', 6, 'God.', NULL, NULL, 'god');
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('jn-1-1', 'ja', '新改訳', '初めにことばがあった。ことばは神とともにあった。');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'ja', 0, '初めに', 'Hajime ni', 'はじめに', 'beginning');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'ja', 1, 'ことばが', 'Kotoba ga', 'ことばが', 'word');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'ja', 2, 'あった。', 'Atta.', 'あった。', NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'ja', 3, 'ことばは', 'Kotoba wa', 'ことばは', 'word');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'ja', 4, '神と', 'Kami to', 'かみと', 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'ja', 5, 'ともにあった。', 'Tomoni atta.', 'ともにあった。', NULL);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('jn-1-1', 'fr', 'LSG', 'Au commencement était la Parole, et la Parole était avec Dieu, et la Parole était Dieu.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'fr', 0, 'Au commencement', NULL, NULL, 'beginning');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'fr', 1, 'était', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'fr', 2, 'la Parole,', NULL, NULL, 'word');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'fr', 3, 'et la Parole était avec', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'fr', 4, 'Dieu,', NULL, NULL, 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-1-1', 'fr', 5, 'et la Parole était Dieu.', NULL, NULL, NULL);
INSERT OR REPLACE INTO verses (id, passage_id, chapter, verse_number) VALUES ('jn-3-16', 'jn-3-16-17', 3, 16);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('jn-3-16', 'pt', 'NVI', 'Porque Deus tanto amou o mundo que deu o seu Filho unigênito...');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-3-16', 'pt', 0, 'Porque', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-3-16', 'pt', 1, 'Deus', NULL, NULL, 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-3-16', 'pt', 2, 'tanto amou', NULL, NULL, 'love');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-3-16', 'pt', 3, 'o mundo que deu o seu Filho unigênito...', NULL, NULL, NULL);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('jn-3-16', 'en', 'NIV', 'For God so loved the world that he gave his one and only Son...');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-3-16', 'en', 0, 'For God', NULL, NULL, 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-3-16', 'en', 1, 'so loved', NULL, NULL, 'love');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-3-16', 'en', 2, 'the world that he gave his Son...', NULL, NULL, NULL);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('jn-3-16', 'ja', '新改訳', '神は、世を愛された。ひとり子をお与えになったほどに...');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-3-16', 'ja', 0, '神は、', 'Kami wa,', 'かみは、', 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-3-16', 'ja', 1, '世を', 'Yo wo', 'よを', NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-3-16', 'ja', 2, '愛された。', 'Aisareta.', 'あいされた。', 'love');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-3-16', 'ja', 3, 'ひとり子を...', 'Hitorigo wo...', 'ひとりごを...', NULL);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('jn-3-16', 'fr', 'LSG', 'Car Dieu a tant aimé le monde qu''il a donné son Fils unique...');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-3-16', 'fr', 0, 'Car Dieu', NULL, NULL, 'god');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-3-16', 'fr', 1, 'a tant aimé', NULL, NULL, 'love');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('jn-3-16', 'fr', 2, 'le monde qu''il a donné son Fils...', NULL, NULL, NULL);
INSERT OR REPLACE INTO verses (id, passage_id, chapter, verse_number) VALUES ('1cor-13-4', '1cor-13-4-7', 13, 4);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('1cor-13-4', 'pt', 'NVI', 'O amor é paciente, o amor é bondoso. Não inveja, não se vangloria...');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('1cor-13-4', 'pt', 0, 'O amor', NULL, NULL, 'love');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('1cor-13-4', 'pt', 1, 'é paciente,', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('1cor-13-4', 'pt', 2, 'o amor', NULL, NULL, 'love');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('1cor-13-4', 'pt', 3, 'é bondoso.', NULL, NULL, NULL);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('1cor-13-4', 'en', 'NIV', 'Love is patient, love is kind. It does not envy, it does not boast...');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('1cor-13-4', 'en', 0, 'Love', NULL, NULL, 'love');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('1cor-13-4', 'en', 1, 'is patient,', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('1cor-13-4', 'en', 2, 'love', NULL, NULL, 'love');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('1cor-13-4', 'en', 3, 'is kind.', NULL, NULL, NULL);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('1cor-13-4', 'ja', '新改訳', '愛は寛容であり、愛は親切です。ねたみません...');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('1cor-13-4', 'ja', 0, '愛は', 'Ai wa', 'あいは', 'love');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('1cor-13-4', 'ja', 1, '寛容であり、', 'Kan''yō de ari,', 'かんようであり、', NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('1cor-13-4', 'ja', 2, '愛は親切です。', 'Ai wa shinsetsu desu.', 'あいはしんせつです。', 'love');
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('1cor-13-4', 'fr', 'LSG', 'L''amour est patient, il est plein de bonté; l''amour n''est point envieux...');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('1cor-13-4', 'fr', 0, 'L''amour', NULL, NULL, 'love');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('1cor-13-4', 'fr', 1, 'est patient,', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('1cor-13-4', 'fr', 2, 'plein de bonté.', NULL, NULL, NULL);
INSERT OR REPLACE INTO verses (id, passage_id, chapter, verse_number) VALUES ('phil-4-6', 'phil-4-6-8', 4, 6);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('phil-4-6', 'pt', 'NVI', 'Não andeis ansiosos de coisa alguma; antes, a paz de Deus guardará os vossos corações.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('phil-4-6', 'pt', 0, 'Não andeis ansiosos', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('phil-4-6', 'pt', 1, 'de coisa alguma;', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('phil-4-6', 'pt', 2, 'a paz de Deus', NULL, NULL, 'peace');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('phil-4-6', 'pt', 3, 'guardará os vossos corações.', NULL, NULL, NULL);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('phil-4-6', 'en', 'NIV', 'Do not be anxious about anything, but in every situation, the peace of God will guard your hearts.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('phil-4-6', 'en', 0, 'Do not be anxious', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('phil-4-6', 'en', 1, 'about anything,', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('phil-4-6', 'en', 2, 'the peace of God', NULL, NULL, 'peace');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('phil-4-6', 'en', 3, 'will guard your hearts.', NULL, NULL, NULL);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('phil-4-6', 'ja', '新改訳', '何も思い騒ぐな。神の平安が、あなたがたの心を守ります。');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('phil-4-6', 'ja', 0, '何も思い騒ぐな。', 'Nani mo omoisawagu na.', 'なにもおもいさわぐな。', NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('phil-4-6', 'ja', 1, '神の平安が、', 'Kami no heian ga,', 'かみのへいあんが、', 'peace');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('phil-4-6', 'ja', 2, '心を守ります。', 'Kokoro wo mamorimasu.', 'こころをまもります。', NULL);
INSERT OR REPLACE INTO verse_translations (verse_id, language, version_name, full_text) VALUES ('phil-4-6', 'fr', 'LSG', 'Ne vous inquiétez de rien; La paix de Dieu gardera vos cœurs.');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('phil-4-6', 'fr', 0, 'Ne vous inquiétez de rien;', NULL, NULL, NULL);
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('phil-4-6', 'fr', 1, 'La paix de Dieu', NULL, NULL, 'peace');
INSERT INTO word_tokens (verse_id, language, token_index, raw_word, romaji_reading, furigana_reading, concept_id) VALUES ('phil-4-6', 'fr', 2, 'gardera vos cœurs.', NULL, NULL, NULL);