import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStateService } from '../../../../core/services/app-state.service';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="settings-container">
      <h2>Configurações do Leitor</h2>
      
      <div class="settings-card">
        <h3>Idiomas Exibidos no Leitor Paralelo</h3>
        <div class="toggle-list">
          <label class="toggle-item">
            <span>Português (PT)</span>
            <input type="checkbox" [checked]="appState.showPt()" (change)="appState.showPt.set(!appState.showPt())">
          </label>
          <label class="toggle-item">
            <span>Inglês (EN)</span>
            <input type="checkbox" [checked]="appState.showEn()" (change)="appState.showEn.set(!appState.showEn())">
          </label>
          <label class="toggle-item">
            <span>Japonês (JA)</span>
            <input type="checkbox" [checked]="appState.showJa()" (change)="appState.showJa.set(!appState.showJa())">
          </label>
          <label class="toggle-item">
            <span>Francês (FR)</span>
            <input type="checkbox" [checked]="appState.showFr()" (change)="appState.showFr.set(!appState.showFr())">
          </label>
        </div>
      </div>

      <div class="settings-card">
        <h3>Apoio Fonético (Japonês)</h3>
        <div class="toggle-list">
          <label class="toggle-item">
            <span>Exibir Romaji (Transcrição Latina)</span>
            <input type="checkbox" [checked]="appState.showRomaji()" (change)="appState.showRomaji.set(!appState.showRomaji())">
          </label>
          <label class="toggle-item">
            <span>Exibir Furigana (Hiragana sobre Kanji)</span>
            <input type="checkbox" [checked]="appState.showFurigana()" (change)="appState.showFurigana.set(!appState.showFurigana())">
          </label>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .settings-container { max-width: 700px; margin: 0 auto; display: flex; flex-direction: column; gap: 1.5rem; }
    .settings-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem; }
    .settings-card h3 { font-size: 1rem; font-weight: 700; color: #0f172a; margin-bottom: 1rem; }
    .toggle-list { display: flex; flex-direction: column; gap: 0.85rem; }
    .toggle-item { display: flex; justify-content: space-between; align-items: center; cursor: pointer; font-size: 0.95rem; }
  `]
})
export class SettingsPageComponent {
  constructor(public appState: AppStateService) {}
}