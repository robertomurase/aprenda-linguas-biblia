import { Injectable, signal, computed, inject } from '@angular/core';
import { SupportedLanguage, WordToken, SavedVocabItem, Passage, Verse, Concept } from '../models/bible.model';
import { VERSES, PASSAGES, CONCEPTS } from '../data/bible-data';
import { TursoBibleService } from './turso-bible.service';

@Injectable({
  providedIn: 'root'
})
export class AppStateService {
  private tursoService = inject(TursoBibleService);

  passages = signal<Passage[]>(PASSAGES);
  verses = signal<Verse[]>(VERSES);
  concepts = signal<Record<string, Concept>>(CONCEPTS);
  isTursoConnected = signal<boolean>(false);
  isLoading = signal<boolean>(false);

  selectedPassageId = signal<string>('gen-1-1-31');
  completedVerses = signal<string[]>([]);
  savedVocab = signal<SavedVocabItem[]>([]);
  
  studyLang = signal<SupportedLanguage>('pt');
  transLang = signal<SupportedLanguage>('en');
  viewMode = signal<'sideBySide' | 'stacked' | 'trilingual' | 'practice'>('sideBySide');

  showPt = signal<boolean>(true);
  showEn = signal<boolean>(true);
  showJa = signal<boolean>(true);
  showFr = signal<boolean>(true);
  
  showRomaji = signal<boolean>(true);
  showFurigana = signal<boolean>(true);
  highlightSaved = signal<boolean>(true);
  playbackSpeed = signal<number>(1.0);

  activeTab = signal<'reader' | 'vocabulary' | 'settings'>('reader');
  activeWordModal = signal<{ token: WordToken; lang: SupportedLanguage; verse?: Verse } | null>(null);
  activeVerseModal = signal<{ verse: Verse; lang: SupportedLanguage } | null>(null);

  // Computeds & Aliases
  totalVersesInDb = computed(() => this.verses().length || 19);
  completedCount = computed(() => this.completedVerses().length);
  completedPercentage = computed(() => Math.round((this.completedCount() / this.totalVersesInDb()) * 100));
  
  savedCount = computed(() => this.savedVocab().length);
  savedWordsCount = computed(() => this.savedCount());
  masteredCount = computed(() => this.savedVocab().filter(v => v.mastered).length);

  savedConcepts = computed(() => new Set(this.savedVocab().map(v => v.conceptId || v.rawWord)));
  completedVerseIds = computed(() => new Set(this.completedVerses()));

  constructor() {
    this.loadFromStorage();
    this.checkAndLoadTurso();
  }

  checkAndLoadTurso(): void {
    if (this.tursoService.isConfigured()) {
      this.loadDataFromTurso();
    }
  }

  loadDataFromTurso(): void {
    this.isLoading.set(true);
    this.tursoService.getPassages().subscribe({
      next: (tursoPassages) => {
        if (tursoPassages && tursoPassages.length > 0) {
          this.passages.set(tursoPassages);
          this.isTursoConnected.set(true);
        }
        let targetId = this.selectedPassageId();
        if (targetId === 'gen-1-1-5' || !this.passages().some(p => p.id === targetId)) {
          targetId = 'gen-1-1-31';
          this.selectedPassageId.set('gen-1-1-31');
        }
        this.loadPassageVersesFromTurso(targetId);
      },
      error: (err) => {
        console.warn('Usando dados offline (Fallback):', err);
        this.isTursoConnected.set(false);
        this.isLoading.set(false);
      }
    });

    this.tursoService.getConcepts().subscribe({
      next: (tursoConcepts) => {
        if (tursoConcepts && Object.keys(tursoConcepts).length > 0) {
          this.concepts.set({ ...CONCEPTS, ...tursoConcepts });
        }
      },
      error: () => {}
    });
  }

  loadPassageVersesFromTurso(passageId: string): void {
    if (!this.tursoService.isConfigured()) return;
    this.isLoading.set(true);
    this.tursoService.getVersesByPassage(passageId).subscribe({
      next: (tursoVerses) => {
        if (tursoVerses && tursoVerses.length > 0) {
          const otherVerses = this.verses().filter(v => v.passageId !== passageId);
          this.verses.set([...otherVerses, ...tursoVerses]);
        }
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }

  
  setPlaybackSpeed(speed: number | string): void {
    this.playbackSpeed.set(Number(speed));
    this.saveToStorage();
  }

  setSelectedPassage(passageId: string): void {
    this.selectedPassageId.set(passageId);
    if (this.isTursoConnected()) {
      this.loadPassageVersesFromTurso(passageId);
    }
  }

  setStudyLang(lang: SupportedLanguage): void {
    this.studyLang.set(lang);
    this.saveToStorage();
  }

  setTransLang(lang: SupportedLanguage): void {
    this.transLang.set(lang);
    this.saveToStorage();
  }

  setViewMode(mode: 'sideBySide' | 'stacked' | 'trilingual' | 'practice'): void {
    this.viewMode.set(mode);
    this.saveToStorage();
  }

  setActiveVerse(verseId: string): void {
    const v = this.verses().find(item => item.id === verseId);
    if (v && v.passageId) {
      this.setSelectedPassage(v.passageId);
    } else {
      this.setSelectedPassage(verseId);
    }
  }

  swapLanguages(): void {
    const s = this.studyLang();
    const t = this.transLang();
    this.studyLang.set(t);
    this.transLang.set(s);
    this.saveToStorage();
  }

  toggleRomaji(): void {
    this.showRomaji.set(!this.showRomaji());
    this.saveToStorage();
  }

  toggleFurigana(): void {
    this.showFurigana.set(!this.showFurigana());
    this.saveToStorage();
  }

  toggleVerseCompleted(verseId: string): void {
    const list = this.completedVerses();
    if (list.includes(verseId)) {
      this.completedVerses.set(list.filter(id => id !== verseId));
    } else {
      this.completedVerses.set([...list, verseId]);
    }
    this.saveToStorage();
  }

  isVerseCompleted(verseId: string): boolean {
    return this.completedVerses().includes(verseId);
  }

  openWordModal(token: WordToken, lang: SupportedLanguage, verse?: Verse): void {
    this.activeWordModal.set({ token, lang, verse });
  }

  openVerseModal(verse: Verse, lang: SupportedLanguage): void {
    this.activeVerseModal.set({ verse, lang });
    const dummyToken: WordToken = { index: 0, rawWord: 'Gênesis 1:' + verse.verseNumber, conceptId: verse.id };
    this.activeWordModal.set({ token: dummyToken, lang, verse });
  }

  openConceptModal(conceptIdOrItem: any): void {
    const cId = typeof conceptIdOrItem === 'string' ? conceptIdOrItem : (conceptIdOrItem?.id || conceptIdOrItem?.conceptId || '');
    const dummyToken: WordToken = { index: 0, rawWord: cId, conceptId: cId };
    this.activeWordModal.set({ token: dummyToken, lang: this.studyLang() });
  }

  closeWordModal(): void {
    this.activeWordModal.set(null);
    this.activeVerseModal.set(null);
  }

  closeConceptModal(): void {
    this.closeWordModal();
  }

  saveWord(token: WordToken, lang: SupportedLanguage): void {
    const list = this.savedVocab();
    if (!list.some(item => item.rawWord === token.rawWord && item.language === lang)) {
      const newItem: SavedVocabItem = {
        id: Date.now().toString(),
        rawWord: token.rawWord,
        language: lang,
        conceptId: token.conceptId,
        mastered: false,
        dateAdded: new Date().toISOString()
      };
      this.savedVocab.set([newItem, ...list]);
      this.saveToStorage();
    }
  }

  toggleMastered(id: string): void {
    this.savedVocab.set(
      this.savedVocab().map(item => item.id === id ? { ...item, mastered: !item.mastered } : item)
    );
    this.saveToStorage();
  }

  toggleMasteredWord(id: string): void {
    this.toggleMastered(id);
  }

  removeWord(id: string): void {
    this.savedVocab.set(this.savedVocab().filter(item => item.id !== id));
    this.saveToStorage();
  }

  private saveToStorage(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem('biblia_completed', JSON.stringify(this.completedVerses()));
      localStorage.setItem('biblia_vocab', JSON.stringify(this.savedVocab()));
      localStorage.setItem('biblia_studyLang', this.studyLang());
      localStorage.setItem('biblia_transLang', this.transLang());
      localStorage.setItem('biblia_viewMode', this.viewMode());
      localStorage.setItem('biblia_showRomaji', JSON.stringify(this.showRomaji()));
      localStorage.setItem('biblia_showFurigana', JSON.stringify(this.showFurigana()));
      localStorage.setItem('biblia_playbackSpeed', JSON.stringify(this.playbackSpeed()));
    } catch (e) {}
  }

  private loadFromStorage(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const c = localStorage.getItem('biblia_completed');
      if (c) this.completedVerses.set(JSON.parse(c));
      const v = localStorage.getItem('biblia_vocab');
      if (v) this.savedVocab.set(JSON.parse(v));
      const sl = localStorage.getItem('biblia_studyLang') as SupportedLanguage;
      if (sl) this.studyLang.set(sl);
      const tl = localStorage.getItem('biblia_transLang') as SupportedLanguage;
      if (tl) this.transLang.set(tl);
      const vm = localStorage.getItem('biblia_viewMode') as any;
      if (vm) this.viewMode.set(vm);
      const sr = localStorage.getItem('biblia_showRomaji');
      if (sr !== null) this.showRomaji.set(JSON.parse(sr));
      const sf = localStorage.getItem('biblia_showFurigana');
      if (sf !== null) this.showFurigana.set(JSON.parse(sf));
      const ps = localStorage.getItem('biblia_playbackSpeed');
      if (ps !== null) this.playbackSpeed.set(JSON.parse(ps));
    } catch (e) {}
  }
}
