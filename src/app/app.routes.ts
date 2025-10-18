import { Routes } from '@angular/router';
import { Webcam } from './pages/webcam/webcam';
import { LogAtividades } from './pages/log-atividades/log-atividades';
import { CadastroCachorro } from './pages/cadastro-cachorro/cadastro-cachorro';
import { Relatorio } from './pages/relatorio/relatorio';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', redirectTo: 'webcam', pathMatch: 'full' },
  { path: 'webcam', component: Webcam },
  { path: 'log', component: LogAtividades },
  { path: 'cadastro', component: CadastroCachorro },
  { path: 'relatorio', component: Relatorio },
  { path: 'home', component: Home },
  { path: '**', redirectTo: 'home' }
];
