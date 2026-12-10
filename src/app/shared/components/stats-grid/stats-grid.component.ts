import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStateService } from '../../../core/services/app-state.service';

@Component({
  selector: 'app-stats-grid',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="stats-container">
      <div class="stats-grid">
        
        <div class="stat-card">
          <div class="stat-label">VERSÍCULOS LIDOS</div>
          <div class="stat-value">{{ appState.completedCount() }} de {{ appState.totalVersesInDb() }} ({{ appState.completedPercentage() }}%)</div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" [style.width.%]="appState.completedPercentage()"></div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-label">PALAVRAS SALVAS</div>
          <div class="stat-value-big">{{ appState.savedCount() }}</div>
          <div class="stat-sub">{{ appState.masteredCount() }} dominadas</div>
        </div>

        <div class="stat-card">
          <div class="stat-label">PALAVRAS EXPLORADAS</div>
          <div class="stat-value-big">19</div>
          <div class="stat-sub">análises abertas</div>
        </div>

        <div class="stat-card">
          <div class="stat-label">IDIOMAS PARALELOS</div>
          <div class="stat-value-big">4</div>
          <div class="stat-sub">de 4 versões</div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .stats-container {
      max-width: 1100px;
      margin: 1rem auto 0 auto;
      padding: 0 1rem;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1rem;
    }
    .stat-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 1rem 1.25rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    }
    .stat-label {
      font-size: 0.68rem;
      font-weight: 800;
      color: #64748b;
      letter-spacing: 0.05em;
    }
    .stat-value {
      font-size: 0.95rem;
      font-weight: 700;
      color: #0f172a;
      margin-top: 0.25rem;
    }
    .stat-value-big {
      font-size: 1.6rem;
      font-weight: 800;
      color: #0f172a;
      line-height: 1.1;
      margin-top: 0.25rem;
    }
    .stat-sub {
      font-size: 0.75rem;
      color: #64748b;
      margin-top: 0.15rem;
    }
    .progress-bar-bg {
      width: 100%;
      height: 6px;
      background: #e2e8f0;
      border-radius: 3px;
      margin-top: 0.6rem;
      overflow: hidden;
    }
    .progress-bar-fill {
      height: 100%;
      background: #22c55e;
      transition: width 0.3s ease;
    }
  `]
})
export class StatsGridComponent {
  constructor(public appState: AppStateService) {}
}