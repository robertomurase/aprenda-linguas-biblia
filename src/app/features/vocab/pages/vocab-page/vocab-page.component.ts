import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStateService } from '../../../../core/services/app-state.service';
import { SpeechService } from '../../../../core/services/speech.service';
import { SupportedLanguage } from '../../../../core/models/bible.model';

@Component({
  selector: 'app-vocab-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="vocab-container">
      <div class="vocab-header">
        <h2>Seu Vocabulário Bíblico ({{ appState.savedCount() }})</h2>
        <button class="btn-export" (click)="exportCsv()">📥 Exportar CSV</button>
      </div>

      <div class="vocab-grid" *ngIf="appState.savedCount() > 0; else emptyState">
        <div *ngFor="let item of appState.savedVocab()" class="vocab-card" [class.mastered]="item.mastered">
          <div class="card-top">
            <span class="badge-lang" [ngClass]="'lang-' + item.language">{{ item.language.toUpperCase() }}</span>
            <button class="btn-delete" (click)="appState.removeWord(item.id)">✕</button>
          </div>
          <div class="word-text">{{ item.rawWord }}</div>
          <div class="card-actions">
            <button class="btn-sm" (click)="speak(item.rawWord, item.language)">🔊 Pronúncia</button>
            <button class="btn-sm btn-master" (click)="appState.toggleMastered(item.id)">
              {{ item.mastered ? '★ Dominada' : '☆ Marcar Dominada' }}
            </button>
          </div>
        </div>
      </div>

      <ng-template #emptyState>
        <div class="empty-box">
          <p>Nenhuma palavra salva ainda.</p>
          <p class="sub">Clique sobre qualquer palavra no leitor para salvá-la aqui e praticar!</p>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .vocab-container { max-width: 900px; margin: 0 auto; }
    .vocab-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .btn-export { background: #3c5a6e; color: #ffffff; border: none; padding: 0.5rem 1rem; border-radius: 8px; font-weight: 700; cursor: pointer; }
    .vocab-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; }
    .vocab-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1rem; display: flex; flex-direction: column; gap: 0.75rem; }
    .vocab-card.mastered { border-color: #22c55e; background: #f0fdf4; }
    .card-top { display: flex; justify-content: space-between; align-items: center; }
    .word-text { font-size: 1.2rem; font-weight: 800; color: #0f172a; }
    .card-actions { display: flex; gap: 0.5rem; }
    .btn-sm { flex: 1; padding: 0.35rem; font-size: 0.75rem; border-radius: 6px; border: 1px solid #cbd5e1; background: #ffffff; cursor: pointer; }
    .btn-delete { background: none; border: none; color: #94a3b8; cursor: pointer; }
    .empty-box { text-align: center; padding: 3rem 1rem; background: #ffffff; border-radius: 12px; border: 1px dashed #cbd5e1; }
    .empty-box .sub { color: #64748b; font-size: 0.9rem; margin-top: 0.5rem; }
    .badge-lang { font-size: 0.65rem; font-weight: 800; padding: 0.15rem 0.4rem; border-radius: 4px; }
    .lang-pt { background: #dcfce7; color: #166534; }
    .lang-en { background: #dbeafe; color: #1e40af; }
    .lang-ja { background: #fef3c7; color: #92400e; }
    .lang-fr { background: #fce7f3; color: #9d174d; }
  `]
})
export class VocabPageComponent {
  constructor(public appState: AppStateService, private speech: SpeechService) {}

  speak(text: string, lang: SupportedLanguage): void {
    this.speech.speak(text, lang);
  }

  exportCsv(): void {
    const list = this.appState.savedVocab();
    if (!list.length) return;
    let csv = 'Palavra,Idioma,Dominada,Data\n';
    list.forEach(i => {
      csv += `"${i.rawWord}","${i.language}",${i.mastered},"${i.dateAdded}"\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'vocabulario_biblico.csv';
    link.click();
  }
}