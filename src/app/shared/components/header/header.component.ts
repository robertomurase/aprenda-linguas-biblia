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
            <span class="version-badge">v128</span><span class="turso-badge" *ngIf="appState.isTursoConnected()">⚡ Turso On</span>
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
      box-shadow: 0 1px 3px rgba(0,0,0,0.02);
    }
    .header-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .header-left {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
    }
    .sub-title {
      font-size: 0.72rem;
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
    .title-row h1 {
      margin: 0;
      font-size: 1.45rem;
      font-weight: 800;
      color: #0f172a;
    }
    .version-badge {
      background: #3c5a6e;
      color: #ffffff;
      font-size: 0.7rem;
      font-weight: 800;
      padding: 0.15rem 0.5rem;
      border-radius: 6px;
    }
    .turso-badge {
      background: #00e699;
      color: #0f172a;
      font-size: 0.7rem;
      font-weight: 800;
      padding: 0.15rem 0.5rem;
      border-radius: 6px;
    }
    .completed-pill {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      background: #f0fdf4;
      border: 1px solid #bbf7d0;
      color: #166534;
      font-size: 0.82rem;
      font-weight: 700;
      padding: 0.4rem 0.85rem;
      border-radius: 20px;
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
