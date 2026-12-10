import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-nav-tabs',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-30 sm:relative sm:border-t-0 sm:bg-transparent sm:mb-6">
      <div class="max-w-7xl mx-auto flex justify-around sm:justify-start sm:gap-2 px-2 py-2">
        <a routerLink="/reader" routerLinkActive="bg-emerald-600 text-white" [routerLinkActiveOptions]="{exact: true}"
           class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
          <span>📖</span>
          <span>Leitor</span>
        </a>
        <a routerLink="/vocabulary" routerLinkActive="bg-emerald-600 text-white"
           class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
          <span>🎴</span>
          <span>Vocabulário</span>
        </a>
        <a routerLink="/settings" routerLinkActive="bg-emerald-600 text-white"
           class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
          <span>⚙️</span>
          <span>Configurações</span>
        </a>
      </div>
    </div>
  `
})
export class NavTabsComponent {}
