import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStateService } from '../../../core/services/app-state.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="app-header">
      <div class="header-container">
        <div class="header-left">
          <span class="sub-title">Estudo bíblico multilíngue paralelo · PT · EN · JA · FR</span>
          <div class="title-row">
            <h1>Aprenda Línguas com a Bíblia</h1>
            <span class="version-badge">v109</span><span class="turso-badge" *ngIf="appState.isTursoConnected()">⚡ Turso On</span>
          </div>
        </div>
        <div class="header-right">
          <div class="completed-pill">
            <span class="pill-dot"></span>
            {{ appState.completedCount() }} versículos concluídos
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .app-header {
      background: #ffffff;
      border-bottom: 1px solid #e2e8f0;
      padding: 1rem 1.5rem;
    }
    .header-container {
      max-width: 1100px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .sub-title {
      font-size: 0.75rem;
      font-weight: 700;
      color: #64748b;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }
    .title-row {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    h1 {
      font-size: 1.5rem;
      font-weight: 800;
      color: #0f172a;
    }
    .turso-badge { background: #0284c7; color: #fff; font-size: 0.7rem; font-weight: 800; padding: 0.2rem 0.5rem; border-radius: 6px; text-transform: uppercase; margin-left: 0.5rem; }
    .version-badge {
      background: #f97316;
      color: #ffffff;
      font-size: 0.7rem;
      font-weight: 800;
      padding: 0.2rem 0.5rem;
      border-radius: 6px;
      text-transform: uppercase;
    }
    .completed-pill {
      background: #f0fdf4;
      border: 1px solid #bbf7d0;
      color: #166534;
      font-size: 0.85rem;
      font-weight: 700;
      padding: 0.4rem 0.85rem;
      border-radius: 20px;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .pill-dot {
      width: 8px;
      height: 8px;
      background: #22c55e;
      border-radius: 50%;
    }
  `]
})
export class HeaderComponent {
  constructor(public appState: AppStateService) {}
}
