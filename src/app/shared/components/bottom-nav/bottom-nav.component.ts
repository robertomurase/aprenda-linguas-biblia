import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppStateService } from '../../../core/services/app-state.service';

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="bottom-nav">
      <a routerLink="/reader" routerLinkActive="active" class="nav-item">
        <span class="nav-icon">📖</span>
        <span class="nav-label">Leitor</span>
      </a>

      <a routerLink="/vocab" routerLinkActive="active" class="nav-item">
        <span class="nav-icon">🔖</span>
        <span class="nav-label">Vocabulário</span>
        <span class="badge-count" *ngIf="appState.savedCount() > 0">{{ appState.savedCount() }}</span>
      </a>

      <a routerLink="/settings" routerLinkActive="active" class="nav-item">
        <span class="nav-icon">⚙️</span>
        <span class="nav-label">Configurações</span>
      </a>
    </nav>
  `,
  styles: [`
    .bottom-nav {
      position: fixed;
      bottom: 0; left: 0; right: 0;
      height: 64px;
      background: #ffffff;
      border-top: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: space-around;
      z-index: 100;
      box-shadow: 0 -4px 6px -1px rgba(0,0,0,0.05);
    }
    .nav-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-decoration: none;
      color: #64748b;
      font-size: 0.75rem;
      font-weight: 600;
      position: relative;
      padding: 0.35rem 1rem;
      border-radius: 8px;
    }
    .nav-item.active {
      color: #3c5a6e;
      font-weight: 800;
    }
    .nav-icon {
      font-size: 1.25rem;
      line-height: 1;
      margin-bottom: 0.15rem;
    }
    .badge-count {
      position: absolute;
      top: 2px; right: 12px;
      background: #ef4444;
      color: #ffffff;
      font-size: 0.6rem;
      font-weight: 800;
      padding: 0.1rem 0.35rem;
      border-radius: 10px;
    }
  `]
})
export class BottomNavComponent {
  constructor(public appState: AppStateService) {}
}