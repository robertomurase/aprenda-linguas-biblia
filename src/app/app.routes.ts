import { Routes } from '@angular/router';
import { ReaderPageComponent } from './features/reader/pages/reader-page/reader-page.component';
import { VocabPageComponent } from './features/vocab/pages/vocab-page/vocab-page.component';
import { SettingsPageComponent } from './features/settings/pages/settings-page/settings-page.component';

export const routes: Routes = [
  { path: '', redirectTo: 'reader', pathMatch: 'full' },
  { path: 'reader', component: ReaderPageComponent },
  { path: 'vocab', component: VocabPageComponent },
  { path: 'settings', component: SettingsPageComponent }
];