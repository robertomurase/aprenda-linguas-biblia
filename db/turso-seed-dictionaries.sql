-- ============================================================================
-- SCRIPT DE MIGRACAO DOS DICIONARIOS POR LINGUA (TURSO SQLite)
-- ============================================================================

CREATE TABLE IF NOT EXISTS dict_pt (word TEXT PRIMARY KEY, part_of_speech TEXT, meaning TEXT, ipa TEXT, root_note TEXT, linguistic_note TEXT);
CREATE TABLE IF NOT EXISTS dict_en (word TEXT PRIMARY KEY, part_of_speech TEXT, meaning TEXT, ipa TEXT, root_note TEXT, linguistic_note TEXT);
CREATE TABLE IF NOT EXISTS dict_fr (word TEXT PRIMARY KEY, part_of_speech TEXT, meaning TEXT, ipa TEXT, root_note TEXT, linguistic_note TEXT);
CREATE TABLE IF NOT EXISTS dict_ja (word TEXT PRIMARY KEY, reading_kana TEXT, romaji TEXT, part_of_speech TEXT, meaning TEXT, root_note TEXT, linguistic_note TEXT);

INSERT OR REPLACE INTO dict_ja (word, reading_kana, romaji, part_of_speech, meaning, root_note, linguistic_note) VALUES ('仰せられた', 'おおせられた', 'Ōserareta', 'Verbo Reverencial (Passado)', 'Declarou e ordenou soberanamente pela sua palavra.', 'Heb: Vayomer. Grk: eipen.', 'Verbo reverencial para fala divina.');
INSERT OR REPLACE INTO dict_fr (word, part_of_speech, meaning, ipa) VALUES ('dit', 'Verbe (Passé simple)', 'A déclaré et ordonné souverainement par sa parole.', '/di/');
INSERT OR REPLACE INTO dict_pt (word, part_of_speech, meaning, ipa) VALUES ('disse', 'Verbo (Passado)', 'Declarou e ordenou soberanamente pela sua palavra.', '/ˈdʒi.si/');
INSERT OR REPLACE INTO dict_en (word, part_of_speech, meaning, ipa) VALUES ('said', 'Verb (Past)', 'Sovereignly declared and commanded by His word.', '/sɛd/');
