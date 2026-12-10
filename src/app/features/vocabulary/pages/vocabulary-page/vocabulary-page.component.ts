import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStateService } from '../../../../core/services/app-state.service';

@Component({
  selector: 'app-vocabulary-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-xl font-bold text-gray-900">Vocabulário Salvo</h2>
          <p class="text-xs text-gray-500 mt-0.5">Palavras que você marcou para estudo e memorização.</p>
        </div>
        <span class="bg-orange-100 text-orange-800 text-xs font-bold px-3 py-1 rounded-full">
          {{ appState.savedCount() }} palavras
        </span>
      </div>

      <div *ngIf="appState.savedVocab().length === 0" class="bg-white rounded-2xl p-12 text-center border border-gray-200">
        <div class="text-4xl mb-3">🔖</div>
        <h3 class="text-base font-bold text-gray-800">Nenhuma palavra salva ainda</h3>
        <p class="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
          Ao ler os versículos no leitor, clique nas palavras destacadas para salvá-las.
        </p>
      </div>

      <div *ngIf="appState.savedVocab().length > 0" class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div *ngFor="let item of appState.savedVocab()" class="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-3">
          <div class="flex items-start justify-between">
            <div>
              <h4 class="text-lg font-bold text-gray-900">{{ item.rawWord }}</h4>
              <div class="text-xs font-semibold text-orange-600">Idioma: {{ item.language.toUpperCase() }}</div>
            </div>
            <button (click)="appState.removeWord(item.id)" class="text-gray-400 hover:text-red-500 text-sm">
              ✕
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class VocabularyPageComponent {
  constructor(public appState: AppStateService) {}
}
