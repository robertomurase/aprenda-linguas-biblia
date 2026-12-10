import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/components/header/header.component';
import { StatsGridComponent } from './shared/components/stats-grid/stats-grid.component';
import { BottomNavComponent } from './shared/components/bottom-nav/bottom-nav.component';
import { WordModalComponent } from './shared/components/word-modal/word-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, StatsGridComponent, BottomNavComponent, WordModalComponent],
  template: `
    <app-header></app-header>
    <app-stats-grid></app-stats-grid>
    <main class="app-main">
      <router-outlet></router-outlet>
    </main>
    <app-bottom-nav></app-bottom-nav>
    <app-word-modal></app-word-modal>
  `,
  styles: [`
    .app-main {
      max-width: 1100px;
      margin: 0 auto;
      padding: 1rem;
    }
  `]
})
export class AppComponent {}