import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AppStateService } from '../../../core/services/app-state.service';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="bg-white border-t border-gray-200 sticky bottom-0 z-20">
      <div class="max-w-md mx-auto flex items-center justify-around py-2">
        <a routerLink="/reader" routerLinkActive="text-orange-600 font-bold"
           (click)="appState.activeTab.set('reader')"
           class="flex flex-col items-center text-xs text-gray-600 hover:text-orange-600 px-4 py-1">
          <span class="text-base mb-0.5">📖</span>
          Leitor
        </a>
        <a routerLink="/vocab" routerLinkActive="text-orange-600 font-bold"
           (click)="appState.activeTab.set('vocabulary')"
           class="flex flex-col items-center text-xs text-gray-600 hover:text-orange-600 px-4 py-1 relative">
          <span class="text-base mb-0.5">🔖</span>
          Vocabulário
          <span *ngIf="appState.savedCount() > 0" class="absolute -top-1 right-2 bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
            {{ appState.savedCount() }}
          </span>
        </a>
        <a routerLink="/settings" routerLinkActive="text-orange-600 font-bold"
           (click)="appState.activeTab.set('settings')"
           class="flex flex-col items-center text-xs text-gray-600 hover:text-orange-600 px-4 py-1">
          <span class="text-base mb-0.5">⚙️</span>
          Configurações
        </a>
      </div>
    </nav>
  `
})
export class NavBarComponent {
  constructor(public appState: AppStateService) {}
}
