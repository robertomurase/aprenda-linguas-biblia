import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map, forkJoin, of } from 'rxjs';
import { Passage, Verse, Concept, WordToken, SupportedLanguage, VerseTranslation } from '../models/bible.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TursoBibleService {
  // Configuração das Credenciais do Turso via Environment
  private get tursoUrl(): string {
    let url = (environment.tursoUrl || '').trim();
    if (!url) return '';
    if (url.startsWith('libsql://')) {
      url = 'https://' + url.substring(9);
    } else if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    url = url.replace(/\/+$/, '');
    if (!url.endsWith('/v2/pipeline')) {
      url += '/v2/pipeline';
    }
    return url;
  }

  private get authToken(): string {
    return environment.tursoAuthToken;
  }

  isConfigured(): boolean {
    const token: string = String(this.authToken || '');
    return !!token && token !== 'SEU_AUTH_TOKEN_AQUI' && !token.includes('SEU_');
  }

  constructor(private http: HttpClient) {}

  private get headers(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': 'Bearer ' + this.authToken,
      'Content-Type': 'application/json'
    });
  }

  /**
   * Executa uma consulta SQL na API REST de Pipeline do Turso (libsql over HTTP)
   */
  private executeQuery<T = any>(sql: string, args: any[] = []): Observable<T[]> {
    const body = {
      requests: [
        {
          type: 'execute',
          stmt: {
            sql,
            args: args.map(a => ({
              type: typeof a === 'number' ? 'integer' : 'text',
              value: String(a)
            }))
          }
        },
        { type: 'close' }
      ]
    };

    return this.http.post<any>(this.tursoUrl, body, { headers: this.headers }).pipe(
      map(res => {
        const responseResult = res.results?.[0]?.response?.result;
        if (!responseResult || !responseResult.rows) return [];
        
        const cols: string[] = responseResult.cols.map((c: any) => c.name);
        return responseResult.rows.map((row: any[]) => {
          const obj: any = {};
          row.forEach((cell: any, idx: number) => {
            obj[cols[idx]] = cell.value;
          });
          return obj;
        });
      })
    );
  }

  /**
   * Obtém todas as passagens bíblicas cadastradas no Turso
   */
  getPassages(): Observable<Passage[]> {
    const sql = 'SELECT id, reference, title, description, total_verses as totalVerses FROM passages ORDER BY id';
    return this.executeQuery<Passage>(sql);
  }

  /**
   * Obtém os versículos completos de uma passagem com todas as traduções e tokens palavra por palavra
   */
  getVersesByPassage(passageId: string): Observable<Verse[]> {
    const sqlVerses = 'SELECT v.id, v.passage_id as passageId, v.chapter, v.verse_number as verseNumber, vt.language, vt.version_name as versionName, vt.full_text as fullText FROM verses v JOIN verse_translations vt ON v.id = vt.verse_id WHERE v.passage_id = ? ORDER BY v.verse_number, vt.language';

    const sqlTokens = 'SELECT wt.verse_id as verseId, wt.language, wt.token_index as tokenIndex, wt.raw_word as rawWord, wt.romaji_reading as romajiReading, wt.furigana_reading as furiganaReading, wt.concept_id as conceptId FROM word_tokens wt JOIN verses v ON wt.verse_id = v.id WHERE v.passage_id = ? ORDER BY wt.verse_id, wt.language, wt.token_index';

    return forkJoin({
      versesData: this.executeQuery(sqlVerses, [passageId]),
      tokensData: this.executeQuery(sqlTokens, [passageId])
    }).pipe(
      map(({ versesData, tokensData }) => {
        return this.assembleVerses(versesData, tokensData);
      })
    );
  }

  /**
   * Obtém todos os conceitos morfológicos com traduções, raízes bíblicas e notas linguísticas
   */
  getConcepts(): Observable<Record<string, Concept>> {
    const sqlConcepts = 'SELECT id, root_note as rootNote, linguistic_note as linguisticNote FROM concepts';
    const sqlTrans = 'SELECT concept_id as conceptId, language, word, ipa, pronunciation, part_of_speech as partOfSpeech, meaning FROM concept_translations';

    return forkJoin({
      conceptsRows: this.executeQuery(sqlConcepts),
      transRows: this.executeQuery(sqlTrans)
    }).pipe(
      map(({ conceptsRows, transRows }) => {
        const conceptMap: Record<string, Concept> = {};

        for (const c of conceptsRows) {
          conceptMap[c.id] = {
            id: c.id,
            rootNote: c.rootNote,
            linguisticNote: c.linguisticNote,
            translations: {} as any
          };
        }

        for (const t of transRows) {
          const cId = t.conceptId;
          if (cId && conceptMap[cId]) {
            const targetConcept = conceptMap[cId];
            if (!targetConcept.translations) {
              targetConcept.translations = {} as any;
            }
            (targetConcept.translations as any)[t.language as SupportedLanguage] = {
              word: t.word,
              ipa: t.ipa,
              pronunciation: t.pronunciation,
              partOfSpeech: t.partOfSpeech,
              meaning: t.meaning
            };
          }
        }

        return conceptMap;
      })
    );
  }

  /**
   * Agrupa as linhas de versículos e tokens no modelo de dados do Angular
   */
  private assembleVerses(versesRows: any[], tokensRows: any[]): Verse[] {
    const verseMap = new Map<string, Verse>();

    // Indexar Tokens por [verseId_language]
    const tokenGroupMap = new Map<string, WordToken[]>();
    for (const tok of tokensRows) {
      const vId = tok.verseId || tok.verse_id;
      const key = vId + '_' + tok.language;
      if (!tokenGroupMap.has(key)) {
        tokenGroupMap.set(key, []);
      }
      tokenGroupMap.get(key)!.push({
        index: Number(tok.tokenIndex ?? tok.token_index ?? 0),
        rawWord: tok.rawWord || tok.raw_word || '',
        romajiReading: tok.romajiReading || tok.romaji_reading || undefined,
        furiganaReading: tok.furiganaReading || tok.furigana_reading || undefined,
        conceptId: tok.conceptId || tok.concept_id || undefined
      });
    }

    // Montar estrutura de Versículos
    for (const vRow of versesRows) {
      const vId = vRow.id;
      if (!verseMap.has(vId)) {
        verseMap.set(vId, {
          id: vId,
          passageId: vRow.passageId || vRow.passage_id || 'gen-1-1-31',
          chapter: Number(vRow.chapter || 1),
          verseNumber: Number(vRow.verseNumber ?? vRow.verse_number ?? 1),
          translations: {} as any
        });
      }

      const verse = verseMap.get(vId)!;
      const langKey = vRow.language as SupportedLanguage;
      const tokKey = vId + '_' + langKey;

      verse.translations[langKey] = {
        language: langKey,
        versionName: vRow.versionName || vRow.version_name || '',
        fullText: vRow.fullText || vRow.full_text || '',
        tokens: tokenGroupMap.get(tokKey) || []
      };
    }

    return Array.from(verseMap.values());
  }
}
